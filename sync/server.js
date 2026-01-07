#!/usr/bin/env node

/**
 * Homebase Dashboard - Local Server & Sync
 *
 * This script:
 * 1. Serves your dashboard at http://localhost:12345
 * 2. Provides API endpoints to read/write bookmarks.json
 * 3. Watches bookmarks.json for changes
 * 4. Auto-syncs to detected cloud folders (Dropbox, Google Drive, OneDrive, iCloud)
 *
 * Usage:
 *   node sync/server.js
 *
 * Then open http://localhost:12345 in your browser
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

// Configuration
const CONFIG = {
    port: 12345,
    host: 'localhost',
    bookmarksFile: 'bookmarks.json',
    settingsFile: 'settings.json',
    pollInterval: 5000,
    debounceDelay: 1000
};

// Get the project root directory (parent of sync folder)
const PROJECT_ROOT = path.resolve(__dirname, '..');

// MIME types for serving files
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
};

// Cloud folder detection
function detectCloudFolders() {
    const home = os.homedir();
    const platform = os.platform();

    const cloudPaths = {
        'Dropbox': [
            path.join(home, 'Dropbox'),
            path.join(home, 'Dropbox (Personal)')
        ],
        'Google Drive': [
            path.join(home, 'Google Drive'),
            path.join(home, 'My Drive'),
            path.join(home, 'GoogleDrive')
        ],
        'OneDrive': [
            path.join(home, 'OneDrive'),
            path.join(home, 'OneDrive - Personal')
        ]
    };

    // macOS iCloud
    if (platform === 'darwin') {
        cloudPaths['iCloud'] = [
            path.join(home, 'Library', 'Mobile Documents', 'com~apple~CloudDocs')
        ];
    }

    const found = [];
    for (const [service, paths] of Object.entries(cloudPaths)) {
        for (const p of paths) {
            if (fs.existsSync(p)) {
                found.push({ service, path: p });
                break;
            }
        }
    }

    return found;
}

// Sync bookmarks to cloud destinations
function syncToCloud(destinations) {
    const bookmarkPath = path.join(PROJECT_ROOT, CONFIG.bookmarksFile);

    if (!fs.existsSync(bookmarkPath)) {
        return;
    }

    const content = fs.readFileSync(bookmarkPath, 'utf8');
    const timestamp = new Date().toLocaleTimeString();

    for (const dest of destinations) {
        try {
            const destDir = path.join(dest.path, 'homebase');
            const destFile = path.join(destDir, 'bookmarks.json');

            if (!fs.existsSync(destDir)) {
                fs.mkdirSync(destDir, { recursive: true });
            }

            fs.writeFileSync(destFile, content);
            console.log(`[${timestamp}] Synced to ${dest.service}`);
        } catch (error) {
            console.error(`[${timestamp}] Error syncing to ${dest.service}:`, error.message);
        }
    }
}

// Pull latest from cloud (on startup)
function pullFromCloud(destinations) {
    const localPath = path.join(PROJECT_ROOT, CONFIG.bookmarksFile);
    const localMtime = fs.existsSync(localPath) ? fs.statSync(localPath).mtime : new Date(0);

    for (const dest of destinations) {
        const cloudFile = path.join(dest.path, 'homebase', 'bookmarks.json');

        if (fs.existsSync(cloudFile)) {
            const cloudMtime = fs.statSync(cloudFile).mtime;

            if (cloudMtime > localMtime) {
                const content = fs.readFileSync(cloudFile, 'utf8');
                fs.writeFileSync(localPath, content);
                console.log(`Pulled latest bookmarks from ${dest.service}`);
                return true;
            }
        }
    }

    return false;
}

// Watch for file changes
function watchBookmarks(destinations) {
    const bookmarkPath = path.join(PROJECT_ROOT, CONFIG.bookmarksFile);
    let debounceTimer = null;
    let lastMtime = fs.existsSync(bookmarkPath) ? fs.statSync(bookmarkPath).mtime.getTime() : 0;

    console.log(`Watching ${CONFIG.bookmarksFile} for changes...`);

    setInterval(() => {
        if (fs.existsSync(bookmarkPath)) {
            const currentMtime = fs.statSync(bookmarkPath).mtime.getTime();

            if (currentMtime > lastMtime) {
                lastMtime = currentMtime;

                clearTimeout(debounceTimer);
                debounceTimer = setTimeout(() => {
                    syncToCloud(destinations);
                }, CONFIG.debounceDelay);
            }
        }
    }, CONFIG.pollInterval);
}

// Read JSON file helper
function readJsonFile(filename) {
    const filePath = path.join(PROJECT_ROOT, filename);
    if (fs.existsSync(filePath)) {
        try {
            return JSON.parse(fs.readFileSync(filePath, 'utf8'));
        } catch (e) {
            return null;
        }
    }
    return null;
}

// Write JSON file helper
function writeJsonFile(filename, data) {
    const filePath = path.join(PROJECT_ROOT, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// Parse request body
function parseBody(req) {
    return new Promise((resolve, reject) => {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch (e) {
                reject(e);
            }
        });
        req.on('error', reject);
    });
}

// HTTP Server
function createServer() {
    return http.createServer(async (req, res) => {
        const url = new URL(req.url, `http://${req.headers.host}`);
        const pathname = url.pathname;

        // CORS headers for API
        res.setHeader('Access-Control-Allow-Origin', '*');
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

        if (req.method === 'OPTIONS') {
            res.writeHead(204);
            res.end();
            return;
        }

        // API Endpoints
        if (pathname === '/api/bookmarks') {
            if (req.method === 'GET') {
                // Get bookmarks
                const data = readJsonFile(CONFIG.bookmarksFile);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(data || {}));
                return;
            } else if (req.method === 'POST') {
                // Save bookmarks
                try {
                    const data = await parseBody(req);
                    writeJsonFile(CONFIG.bookmarksFile, data);
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: true }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: e.message }));
                }
                return;
            }
        }

        if (pathname === '/api/settings') {
            if (req.method === 'GET') {
                // Get settings
                const data = readJsonFile(CONFIG.settingsFile);
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify(data || {}));
                return;
            } else if (req.method === 'POST') {
                // Save settings
                try {
                    const data = await parseBody(req);
                    writeJsonFile(CONFIG.settingsFile, data);
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ success: true }));
                } catch (e) {
                    res.writeHead(400, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ error: e.message }));
                }
                return;
            }
        }

        // Serve static files
        let urlPath = pathname;
        if (urlPath === '/') {
            urlPath = '/dashboard.html';
        }

        // Security: prevent directory traversal
        const safePath = path.normalize(urlPath).replace(/^(\.\.[\/\\])+/, '');
        const filePath = path.join(PROJECT_ROOT, safePath);

        // Check if file exists and is within project root
        if (!filePath.startsWith(PROJECT_ROOT)) {
            res.writeHead(403);
            res.end('Forbidden');
            return;
        }

        fs.readFile(filePath, (err, data) => {
            if (err) {
                if (err.code === 'ENOENT') {
                    res.writeHead(404);
                    res.end('Not Found');
                } else {
                    res.writeHead(500);
                    res.end('Server Error');
                }
                return;
            }

            const ext = path.extname(filePath);
            const contentType = MIME_TYPES[ext] || 'application/octet-stream';

            res.writeHead(200, {
                'Content-Type': contentType,
                'Cache-Control': 'no-cache'
            });
            res.end(data);
        });
    });
}

// Main function
function main() {
    console.log('');
    console.log('╔══════════════════════════════════════════════════════╗');
    console.log('║            Homebase Dashboard Server                 ║');
    console.log('╚══════════════════════════════════════════════════════╝');
    console.log('');

    // Detect cloud folders
    const cloudDestinations = detectCloudFolders();

    if (cloudDestinations.length === 0) {
        console.log('Cloud sync: No cloud folders detected');
        console.log('           Supported: Dropbox, Google Drive, OneDrive, iCloud');
    } else {
        const services = cloudDestinations.map(d => d.service).join(', ');
        console.log(`Cloud sync: ${services}`);

        // Pull latest from cloud
        pullFromCloud(cloudDestinations);

        // Start watching for changes
        watchBookmarks(cloudDestinations);
    }

    console.log('');
    console.log('API Endpoints:');
    console.log('  GET  /api/bookmarks  - Read bookmarks');
    console.log('  POST /api/bookmarks  - Save bookmarks');
    console.log('  GET  /api/settings   - Read settings');
    console.log('  POST /api/settings   - Save settings');
    console.log('');

    // Create and start server
    const server = createServer();

    server.listen(CONFIG.port, CONFIG.host, () => {
        console.log(`Server running at http://${CONFIG.host}:${CONFIG.port}`);
        console.log('');
        console.log('Set this as your browser homepage for quick access!');
        console.log('');
        console.log('Press Ctrl+C to stop the server');
        console.log('');
    });

    // Handle graceful shutdown
    process.on('SIGINT', () => {
        console.log('\nShutting down server...');
        server.close(() => {
            console.log('Server stopped. Goodbye!');
            process.exit(0);
        });
    });
}

main();
