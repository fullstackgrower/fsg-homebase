# Homebase

A self-hosted browser dashboard that replaces your new tab page with organized bookmarks, live weather, scrolling RSS headlines, and quick access to multiple search engines. Runs entirely local with optional cloud sync—no accounts or external services required.

![Homebase Dashboard](images/homebase-dashboard.png)

## Features

| Feature | Description |
|---------|-------------|
| **Bookmark Categories** | Organize links into collapsible categories with 1-3 column layouts |
| **Quick Access Bar** | 5 favicon shortcuts in the nav bar for your most-used sites |
| **Multi-Engine Search** | DuckDuckGo, Google, Bing, Perplexity, ChatGPT, Gemini, Claude |
| **Weather Widget** | Current conditions + forecast via Open-Meteo (no API key needed) |
| **RSS Ticker** | Scrolling news headlines from configurable feeds |
| **15 Color Themes** | Light and dark variants for each theme |
| **Edit Mode** | Drag-and-drop reordering, inline editing |
| **Import/Export** | Backup and restore all bookmarks and settings |
| **Zero Dependencies** | Pure HTML/CSS/JS - works offline, no build step |

<details>
<summary>Screenshots</summary>

**Edit Mode**
![Edit Mode](images/homebase-edit.png)


**Settings Panel**
![Settings](images/homebase-settings.png)

</details>

---

## Quick Start

Choose your setup based on how you'll use Homebase:

### Option 1: Single Browser User
> *"I just want a nice start page for one browser"*

1. Download or clone this repo
2. Open `dashboard.html` in your browser
3. Bookmark it or [set as your new tab page](#setting-as-new-tab-page)

That's it! Your bookmarks save automatically to browser localStorage.

**Your URL will be:** `file:///path/to/fsg-homebase/dashboard.html`

---

### Option 2: Multi-Browser / Developer Setup
> *"I use multiple browsers and want my bookmarks synced"*

Run the local server to get a consistent URL across browsers and enable cloud sync:

**Node.js:**
```bash
node sync/server.js
```

**Python:**
```bash
python3 sync/server.py
```

Then open **http://localhost:12345** in any browser.

The server automatically syncs `bookmarks.json` and `settings.json` to detected cloud folders (Dropbox, Google Drive, OneDrive, iCloud).

See [Running as Startup Service](#running-as-a-startup-service) to auto-start the server on boot.

**Your URL will be:** `http://localhost:12345`

---

## Setting as New Tab Page

Most browsers don't allow custom new tab URLs natively and require extensions. Additionally, browser security policies increasingly restrict extension access to local `file://` URLs.

| Browser | Local File Access | Extension Required | Notes |
|---------|-------------------|-------------------|-------|
| Safari | ✅ Works natively | No | Easiest option |
| Chrome | ⚠️ Requires permission | Yes | Must enable "Allow access to file URLs" per extension |
| Firefox | ❌ Blocked | Yes | Extensions cannot access `file://` URLs; requires local server |
| Arc | ✅ Works natively | No | Built-in custom new tab support |

<details>
<summary><b>Option 1: Local File</b> (Safari, Chrome, Arc)</summary>

### Safari (macOS)
Native support - no extension needed:
1. **Safari → Preferences → General**
2. Set **Homepage** to `file:///path/to/fsg-homebase/dashboard.html`
3. Set **New tabs open with** → **Homepage**

### Chrome / Brave / Edge
1. Install **[Custom New Tab URL](https://chrome.google.com/webstore/detail/custom-new-tab-url/)** or similar
2. Go to `chrome://extensions` and find the extension
3. Click **Details** → Enable **Allow access to file URLs**
4. Set the extension URL to `file:///path/to/fsg-homebase/dashboard.html`

### Arc
1. Open **Settings → Links**
2. Under **New Tab**, select **Other**
3. Set the URL to `file:///path/to/fsg-homebase/dashboard.html`

</details>

<details>
<summary><b>Option 2: Local Server</b> (All browsers, required for Firefox)</summary>

Run the local server first (see [Multi-Browser Setup](#option-2-multi-browser--developer-setup)), then configure:

### Firefox
1. Install **[New Tab Override](https://addons.mozilla.org/en-US/firefox/addon/new-tab-override/)**
2. Set the URL to `http://localhost:12345`

### Safari (macOS)
1. **Safari → Preferences → General**
2. Set **Homepage** to `http://localhost:12345`
3. Set **New tabs open with** → **Homepage**

### Chrome / Brave / Edge
1. Install **[Custom New Tab URL](https://chrome.google.com/webstore/detail/custom-new-tab-url/)** or similar
2. Set the URL to `http://localhost:12345`

### Arc
1. Open **Settings → Links**
2. Under **New Tab**, select **Other**
3. Set the URL to `http://localhost:12345`

</details>

---

## Configuration

Click the **gear icon** (⚙️) to access settings:

| Section | Options |
|---------|---------|
| **Color Schemes** | 15 themes (Cloud White, Warm Beige, Soft Sky, Mint Fresh, Rose Blush, etc.) |
| **Layout** | Grid columns, spacing, content width |
| **Spacing & Density** | Compact / Comfortable / Spacious presets + fine-tuning |
| **Search Engines** | Enable/disable engines, set default |
| **Weather** | Set location by city or zip code |
| **RSS Ticker** | Feed URLs, scroll speed, refresh interval |
| **Data Management** | Export/Import backups, reset to defaults |

---

## File Structure

```
fsg-homebase/
├── dashboard.html    # Main dashboard
├── admin.html        # Settings page
├── shared/
│   ├── common.css    # Shared styles
│   └── common.js     # Shared logic, themes, default bookmarks & settings
├── images/           # Screenshots for README
└── sync/
    ├── server.js     # Node.js server + cloud sync
    ├── server.py     # Python server + cloud sync
    └── sync.ps1      # Windows-only sync script
```

When using the sync server, these files are auto-generated:
- `bookmarks.json` - Bookmark data (synced to cloud)
- `settings.json` - User preferences (synced to cloud)

---

## Running as a Startup Service

### macOS (launchd)

```bash
cat > ~/Library/LaunchAgents/com.fsg-homebase.server.plist << 'EOF'
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
    <key>Label</key>
    <string>com.fsg-homebase.server</string>
    <key>ProgramArguments</key>
    <array>
        <string>/opt/homebrew/bin/node</string>
        <string>/path/to/fsg-homebase/sync/server.js</string>
    </array>
    <key>WorkingDirectory</key>
    <string>/path/to/fsg-homebase</string>
    <key>RunAtLoad</key>
    <true/>
    <key>KeepAlive</key>
    <true/>
    <key>StandardOutPath</key>
    <string>/tmp/fsg-homebase.log</string>
    <key>StandardErrorPath</key>
    <string>/tmp/fsg-homebase.err</string>
</dict>
</plist>
EOF

launchctl load ~/Library/LaunchAgents/com.fsg-homebase.server.plist
```

> **Note:** If your project is in `~/Documents`, `~/Desktop`, or another protected folder, you must grant **Full Disk Access** to node: **System Settings → Privacy & Security → Full Disk Access → add `/opt/homebrew/bin/node`** (or `/usr/local/bin/node` on Intel Macs).

### Linux (systemd)

```bash
mkdir -p ~/.config/systemd/user

cat > ~/.config/systemd/user/fsg-homebase.service << 'EOF'
[Unit]
Description=Homebase Dashboard Server
After=network.target

[Service]
ExecStart=/usr/bin/node /path/to/fsg-homebase/sync/server.js
Restart=always

[Install]
WantedBy=default.target
EOF

systemctl --user enable --now fsg-homebase
```

### Windows (Task Scheduler)

1. Open **Task Scheduler** → Create Basic Task
2. Trigger: **When I log on**
3. Action: **Start a program**
   - Program: `node`
   - Arguments: `C:\path\to\fsg-homebase\sync\server.js`

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Bookmarks not saving | Some browsers block localStorage for `file://` URLs. Use the local server instead. |
| Weather not loading | Check Settings → Weather. Enter city as "City, State" format. |
| Theme not applying | Open browser console, run `localStorage.clear()`, then refresh. |
| Sync not working | Verify cloud folder paths exist. Check terminal for error messages. |

---

## Data Storage

**Single Browser (file:// mode):**
All data persists in browser localStorage only.

**With Local Server (http://localhost):**
Data is stored in both localStorage AND JSON files:
- `bookmarks.json` - Bookmark categories and links
- `settings.json` - Theme, layout, weather, RSS, search engines, quick access

The JSON files are the source of truth when using the server, and are automatically synced to detected cloud folders.

**Back up regularly** via Settings → Data Management → Export.

### When Your Data Could Be Lost

If using **file:// mode** (no server), your customizations are stored in browser localStorage and will be lost if you:

- Clear browser cache, cookies, or site data
- Use "Clear browsing data" in browser settings
- Uninstall/reinstall the browser
- Use private/incognito mode (data never persists)
- Switch to a different browser (each browser has its own localStorage)
- Use a different computer

If using the **local server**, your data is saved to JSON files and will persist through all of the above - but you could still lose data if you delete the `bookmarks.json` or `settings.json` files.

**Recommendation:** Export a backup after making significant changes. The export file contains all bookmarks, categories, settings, quick access shortcuts, and search engine preferences.

---

## Privacy

- **Weather**: Location queries (city or zip) are sent to [wttr.in](https://wttr.in), a free public API
- **RSS**: Feed URLs are processed via [rss2json.com](https://rss2json.com) to convert RSS to JSON (required for CORS)
- **Search**: Queries go to whichever search engine you select (Google, DuckDuckGo, etc.)
- **All other data** stays local — browser localStorage or local JSON files only

No analytics, no tracking, no accounts.

---

## License

MIT License - free for personal or commercial use.


---

| 🪴 **Planted by [FullStackGrower](https://github.com/fullstackgrower/)** | 🤖 **Grown via AI Collective** |
| :--- | :--- |
| Conceived, architected, and curated by a human developer. | Nurtured through the orchestrated intelligence of Claude, Gemini, and GPT. |

---