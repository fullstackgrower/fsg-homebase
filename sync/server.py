#!/usr/bin/env python3

"""
Homebase Dashboard - Local Server & Sync

This script:
1. Serves your dashboard at http://localhost:12345
2. Provides API endpoints to read/write bookmarks.json
3. Watches bookmarks.json for changes
4. Auto-syncs to detected cloud folders (Dropbox, Google Drive, OneDrive, iCloud)

Usage:
    python3 sync/server.py

Then open http://localhost:12345 in your browser
"""

import os
import sys
import json
import time
import shutil
import platform
import threading
from pathlib import Path
from datetime import datetime
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse

# Configuration
CONFIG = {
    'port': 12345,
    'host': 'localhost',
    'bookmarks_file': 'bookmarks.json',
    'settings_file': 'settings.json',
    'poll_interval': 5,
    'debounce_delay': 1
}

# Get project root directory (parent of sync folder)
PROJECT_ROOT = Path(__file__).parent.parent.resolve()

# MIME types
MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
}


def read_json_file(filename):
    """Read and parse a JSON file"""
    file_path = PROJECT_ROOT / filename
    if file_path.exists():
        try:
            return json.loads(file_path.read_text())
        except:
            return None
    return None


def write_json_file(filename, data):
    """Write data to a JSON file"""
    file_path = PROJECT_ROOT / filename
    file_path.write_text(json.dumps(data, indent=2))


class DashboardHandler(BaseHTTPRequestHandler):
    """Custom HTTP handler for serving the dashboard and API"""

    def log_message(self, format, *args):
        # Suppress default logging
        pass

    def send_cors_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_cors_headers()
        self.end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        path = parsed.path

        # API: Get bookmarks
        if path == '/api/bookmarks':
            data = read_json_file(CONFIG['bookmarks_file'])
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(json.dumps(data or {}).encode())
            return

        # API: Get settings
        if path == '/api/settings':
            data = read_json_file(CONFIG['settings_file'])
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(json.dumps(data or {}).encode())
            return

        # Serve static files
        if path == '/':
            path = '/dashboard.html'

        # Security: prevent directory traversal
        safe_path = os.path.normpath(path.lstrip('/'))
        file_path = PROJECT_ROOT / safe_path

        # Check file is within project root
        try:
            file_path.resolve().relative_to(PROJECT_ROOT)
        except ValueError:
            self.send_error(403, 'Forbidden')
            return

        if not file_path.exists() or not file_path.is_file():
            self.send_error(404, 'Not Found')
            return

        # Determine content type
        ext = file_path.suffix.lower()
        content_type = MIME_TYPES.get(ext, 'application/octet-stream')

        # Send file
        self.send_response(200)
        self.send_header('Content-Type', content_type)
        self.send_header('Cache-Control', 'no-cache')
        self.send_cors_headers()
        self.end_headers()
        self.wfile.write(file_path.read_bytes())

    def do_POST(self):
        parsed = urlparse(self.path)
        path = parsed.path

        # Read request body
        content_length = int(self.headers.get('Content-Length', 0))
        body = self.rfile.read(content_length).decode('utf-8')

        try:
            data = json.loads(body) if body else {}
        except json.JSONDecodeError:
            self.send_error(400, 'Invalid JSON')
            return

        # API: Save bookmarks
        if path == '/api/bookmarks':
            write_json_file(CONFIG['bookmarks_file'], data)
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(json.dumps({'success': True}).encode())
            return

        # API: Save settings
        if path == '/api/settings':
            write_json_file(CONFIG['settings_file'], data)
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_cors_headers()
            self.end_headers()
            self.wfile.write(json.dumps({'success': True}).encode())
            return

        self.send_error(404, 'Not Found')


class CloudSync:
    """Handles cloud folder detection and sync"""

    def __init__(self):
        self.destinations = []
        self.last_mtime = 0
        self.running = False

    def detect_cloud_folders(self):
        """Detect available cloud sync folders"""
        home = Path.home()
        system = platform.system()

        cloud_paths = {
            'Dropbox': [
                home / 'Dropbox',
                home / 'Dropbox (Personal)'
            ],
            'Google Drive': [
                home / 'Google Drive',
                home / 'My Drive',
                home / 'GoogleDrive'
            ],
            'OneDrive': [
                home / 'OneDrive',
                home / 'OneDrive - Personal'
            ]
        }

        # macOS iCloud
        if system == 'Darwin':
            cloud_paths['iCloud'] = [
                home / 'Library' / 'Mobile Documents' / 'com~apple~CloudDocs'
            ]

        found = []
        for service, paths in cloud_paths.items():
            for p in paths:
                if p.exists():
                    found.append({'service': service, 'path': p})
                    break

        self.destinations = found
        return found

    def sync_to_cloud(self):
        """Copy bookmarks to all cloud destinations"""
        bookmark_path = PROJECT_ROOT / CONFIG['bookmarks_file']

        if not bookmark_path.exists():
            return

        content = bookmark_path.read_text()
        timestamp = datetime.now().strftime('%H:%M:%S')

        for dest in self.destinations:
            try:
                dest_dir = dest['path'] / 'homebase'
                dest_file = dest_dir / 'bookmarks.json'

                dest_dir.mkdir(parents=True, exist_ok=True)
                dest_file.write_text(content)

                print(f"[{timestamp}] Synced to {dest['service']}")
            except Exception as e:
                print(f"[{timestamp}] Error syncing to {dest['service']}: {e}")

    def pull_from_cloud(self):
        """Pull latest changes from cloud if newer"""
        local_path = PROJECT_ROOT / CONFIG['bookmarks_file']
        local_mtime = local_path.stat().st_mtime if local_path.exists() else 0

        for dest in self.destinations:
            cloud_file = dest['path'] / 'homebase' / 'bookmarks.json'

            if cloud_file.exists():
                cloud_mtime = cloud_file.stat().st_mtime

                if cloud_mtime > local_mtime:
                    content = cloud_file.read_text()
                    local_path.write_text(content)
                    print(f"Pulled latest bookmarks from {dest['service']}")
                    return True

        return False

    def watch_loop(self):
        """Watch for file changes and sync"""
        bookmark_path = PROJECT_ROOT / CONFIG['bookmarks_file']

        if bookmark_path.exists():
            self.last_mtime = bookmark_path.stat().st_mtime

        while self.running:
            try:
                if bookmark_path.exists():
                    current_mtime = bookmark_path.stat().st_mtime

                    if current_mtime > self.last_mtime:
                        self.last_mtime = current_mtime
                        time.sleep(CONFIG['debounce_delay'])
                        self.sync_to_cloud()

                time.sleep(CONFIG['poll_interval'])
            except Exception as e:
                print(f"Watch error: {e}")
                time.sleep(CONFIG['poll_interval'])

    def start_watching(self):
        """Start the file watcher in a background thread"""
        if not self.destinations:
            return

        self.running = True
        thread = threading.Thread(target=self.watch_loop, daemon=True)
        thread.start()
        print(f"Watching {CONFIG['bookmarks_file']} for changes...")

    def stop_watching(self):
        """Stop the file watcher"""
        self.running = False


def print_banner():
    """Print startup banner"""
    print('')
    print('╔══════════════════════════════════════════════════════╗')
    print('║            Homebase Dashboard Server                 ║')
    print('╚══════════════════════════════════════════════════════╝')
    print('')


def main():
    print_banner()

    # Initialize cloud sync
    sync = CloudSync()
    destinations = sync.detect_cloud_folders()

    if not destinations:
        print('Cloud sync: No cloud folders detected')
        print('           Supported: Dropbox, Google Drive, OneDrive, iCloud')
    else:
        services = ', '.join(d['service'] for d in destinations)
        print(f'Cloud sync: {services}')

        # Pull latest from cloud
        sync.pull_from_cloud()

        # Start watching for changes
        sync.start_watching()

    print('')
    print('API Endpoints:')
    print('  GET  /api/bookmarks  - Read bookmarks')
    print('  POST /api/bookmarks  - Save bookmarks')
    print('  GET  /api/settings   - Read settings')
    print('  POST /api/settings   - Save settings')
    print('')

    # Create and start server
    server_address = (CONFIG['host'], CONFIG['port'])
    httpd = HTTPServer(server_address, DashboardHandler)

    print(f"Server running at http://{CONFIG['host']}:{CONFIG['port']}")
    print('')
    print('Set this as your browser homepage for quick access!')
    print('')
    print('Press Ctrl+C to stop the server')
    print('')

    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print('\nShutting down server...')
        sync.stop_watching()
        httpd.shutdown()
        print('Server stopped. Goodbye!')
        sys.exit(0)


if __name__ == '__main__':
    main()
