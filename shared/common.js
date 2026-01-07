/* ==========================================================================
   HOMEBASE - Shared JavaScript
   Common code used by both dashboard.html and admin.html
   ========================================================================== */

/* ----------------------------------------------------------------------
   THEME TEMPLATES
   Color schemes for light and dark modes. Each theme defines CSS
   custom properties that are applied to :root when selected.
   ---------------------------------------------------------------------- */
const themeTemplates = {
    'cloud-white': {
        name: 'Cloud White',
        light: {
            '--bg-gradient-start': '#f5f7fa',
            '--bg-gradient-end': '#e8ecf1',
            '--card-bg': '#ffffff',
            '--text-primary': '#2d3748',
            '--text-secondary': '#4a5568',
            '--text-muted': '#a0aec0',
            '--text-header': '#1a202c',
            '--border-color': '#e2e8f0',
            '--hover-bg': '#f7fafc',
            '--accent-color': '#4a5568',
            '--modal-bg': 'white',
            '--input-border': '#cbd5e0'
        },
        dark: {
            '--bg-gradient-start': '#1a202c',
            '--bg-gradient-end': '#171923',
            '--card-bg': '#2d3748',
            '--text-primary': '#e2e8f0',
            '--text-secondary': '#a0aec0',
            '--text-muted': '#718096',
            '--text-header': '#f7fafc',
            '--border-color': '#4a5568',
            '--hover-bg': '#4a5568',
            '--accent-color': '#a0aec0',
            '--modal-bg': '#2d3748',
            '--input-border': '#4a5568'
        }
    },
    'warm-beige': {
        name: 'Warm Beige',
        light: {
            '--bg-gradient-start': '#f5f0eb',
            '--bg-gradient-end': '#e8e0d8',
            '--card-bg': '#ffffff',
            '--text-primary': '#4a4039',
            '--text-secondary': '#6b5d52',
            '--text-muted': '#a89f95',
            '--text-header': '#3d342d',
            '--border-color': '#e0d6cc',
            '--hover-bg': '#faf7f4',
            '--accent-color': '#8b7355',
            '--modal-bg': 'white',
            '--input-border': '#d4c8bc'
        },
        dark: {
            '--bg-gradient-start': '#2c2620',
            '--bg-gradient-end': '#1f1a16',
            '--card-bg': '#3d352d',
            '--text-primary': '#e8e0d8',
            '--text-secondary': '#c4b8aa',
            '--text-muted': '#8a7e72',
            '--text-header': '#f5f0eb',
            '--border-color': '#4d443a',
            '--hover-bg': '#4d443a',
            '--accent-color': '#c4a77d',
            '--modal-bg': '#3d352d',
            '--input-border': '#4d443a'
        }
    },
    'soft-lemon': {
        name: 'Soft Lemon',
        light: {
            '--bg-gradient-start': '#fefcf3',
            '--bg-gradient-end': '#f9f3e3',
            '--card-bg': '#ffffff',
            '--text-primary': '#5c5240',
            '--text-secondary': '#736850',
            '--text-muted': '#a89f8a',
            '--text-header': '#4a4233',
            '--border-color': '#efe6d0',
            '--hover-bg': '#fcf9f0',
            '--accent-color': '#9a8a5c',
            '--modal-bg': 'white',
            '--input-border': '#e5dbc2'
        },
        dark: {
            '--bg-gradient-start': '#2a2820',
            '--bg-gradient-end': '#1e1c16',
            '--card-bg': '#3a3730',
            '--text-primary': '#f5f0e0',
            '--text-secondary': '#d4cbb5',
            '--text-muted': '#8a846f',
            '--text-header': '#faf7ed',
            '--border-color': '#4a4638',
            '--hover-bg': '#4a4638',
            '--accent-color': '#d4c48a',
            '--modal-bg': '#3a3730',
            '--input-border': '#4a4638'
        }
    },
    'soft-sky': {
        name: 'Soft Sky',
        light: {
            '--bg-gradient-start': '#e3f2fd',
            '--bg-gradient-end': '#bbdefb',
            '--card-bg': '#ffffff',
            '--text-primary': '#1565c0',
            '--text-secondary': '#1976d2',
            '--text-muted': '#64b5f6',
            '--text-header': '#0d47a1',
            '--border-color': '#90caf9',
            '--hover-bg': '#e3f2fd',
            '--accent-color': '#1976d2',
            '--modal-bg': 'white',
            '--input-border': '#90caf9'
        },
        dark: {
            '--bg-gradient-start': '#0d47a1',
            '--bg-gradient-end': '#0a3d91',
            '--card-bg': '#1565c0',
            '--text-primary': '#e3f2fd',
            '--text-secondary': '#bbdefb',
            '--text-muted': '#64b5f6',
            '--text-header': '#e3f2fd',
            '--border-color': '#1976d2',
            '--hover-bg': '#1976d2',
            '--accent-color': '#64b5f6',
            '--modal-bg': '#1565c0',
            '--input-border': '#1976d2'
        }
    },
    'mint-fresh': {
        name: 'Mint Fresh',
        light: {
            '--bg-gradient-start': '#e8f5e9',
            '--bg-gradient-end': '#c8e6c9',
            '--card-bg': '#ffffff',
            '--text-primary': '#2e7d32',
            '--text-secondary': '#388e3c',
            '--text-muted': '#81c784',
            '--text-header': '#1b5e20',
            '--border-color': '#a5d6a7',
            '--hover-bg': '#e8f5e9',
            '--accent-color': '#43a047',
            '--modal-bg': 'white',
            '--input-border': '#a5d6a7'
        },
        dark: {
            '--bg-gradient-start': '#1b5e20',
            '--bg-gradient-end': '#154d1a',
            '--card-bg': '#2e7d32',
            '--text-primary': '#e8f5e9',
            '--text-secondary': '#c8e6c9',
            '--text-muted': '#81c784',
            '--text-header': '#e8f5e9',
            '--border-color': '#388e3c',
            '--hover-bg': '#388e3c',
            '--accent-color': '#81c784',
            '--modal-bg': '#2e7d32',
            '--input-border': '#388e3c'
        }
    },
    'rose-blush': {
        name: 'Rose Blush',
        light: {
            '--bg-gradient-start': '#fce4ec',
            '--bg-gradient-end': '#f8bbd9',
            '--card-bg': '#ffffff',
            '--text-primary': '#c2185b',
            '--text-secondary': '#d81b60',
            '--text-muted': '#f06292',
            '--text-header': '#880e4f',
            '--border-color': '#f48fb1',
            '--hover-bg': '#fce4ec',
            '--accent-color': '#e91e63',
            '--modal-bg': 'white',
            '--input-border': '#f48fb1'
        },
        dark: {
            '--bg-gradient-start': '#880e4f',
            '--bg-gradient-end': '#6a0a3d',
            '--card-bg': '#ad1457',
            '--text-primary': '#fce4ec',
            '--text-secondary': '#f8bbd9',
            '--text-muted': '#f06292',
            '--text-header': '#fce4ec',
            '--border-color': '#c2185b',
            '--hover-bg': '#c2185b',
            '--accent-color': '#f48fb1',
            '--modal-bg': '#ad1457',
            '--input-border': '#c2185b'
        }
    },
    'vanilla-cream': {
        name: 'Vanilla Cream',
        light: {
            '--bg-gradient-start': '#fffde7',
            '--bg-gradient-end': '#fff9c4',
            '--card-bg': '#ffffff',
            '--text-primary': '#f57f17',
            '--text-secondary': '#f9a825',
            '--text-muted': '#ffcc80',
            '--text-header': '#e65100',
            '--border-color': '#ffe082',
            '--hover-bg': '#fffde7',
            '--accent-color': '#ff8f00',
            '--modal-bg': 'white',
            '--input-border': '#ffe082'
        },
        dark: {
            '--bg-gradient-start': '#3e2723',
            '--bg-gradient-end': '#1b0f0a',
            '--card-bg': '#4e342e',
            '--text-primary': '#fffde7',
            '--text-secondary': '#fff9c4',
            '--text-muted': '#8d6e63',
            '--text-header': '#fffde7',
            '--border-color': '#5d4037',
            '--hover-bg': '#5d4037',
            '--accent-color': '#ffb74d',
            '--modal-bg': '#4e342e',
            '--input-border': '#5d4037'
        }
    },
    'lavender-mist': {
        name: 'Lavender Mist',
        light: {
            '--bg-gradient-start': '#ede7f6',
            '--bg-gradient-end': '#d1c4e9',
            '--card-bg': '#ffffff',
            '--text-primary': '#5e35b1',
            '--text-secondary': '#673ab7',
            '--text-muted': '#b39ddb',
            '--text-header': '#4527a0',
            '--border-color': '#b39ddb',
            '--hover-bg': '#ede7f6',
            '--accent-color': '#7e57c2',
            '--modal-bg': 'white',
            '--input-border': '#b39ddb'
        },
        dark: {
            '--bg-gradient-start': '#4527a0',
            '--bg-gradient-end': '#311b92',
            '--card-bg': '#5e35b1',
            '--text-primary': '#ede7f6',
            '--text-secondary': '#d1c4e9',
            '--text-muted': '#b39ddb',
            '--text-header': '#ede7f6',
            '--border-color': '#673ab7',
            '--hover-bg': '#673ab7',
            '--accent-color': '#b39ddb',
            '--modal-bg': '#5e35b1',
            '--input-border': '#673ab7'
        }
    },
    'peach-glow': {
        name: 'Peach Glow',
        light: {
            '--bg-gradient-start': '#fff3e0',
            '--bg-gradient-end': '#ffe0b2',
            '--card-bg': '#ffffff',
            '--text-primary': '#e65100',
            '--text-secondary': '#ef6c00',
            '--text-muted': '#ffb74d',
            '--text-header': '#bf360c',
            '--border-color': '#ffcc80',
            '--hover-bg': '#fff3e0',
            '--accent-color': '#fb8c00',
            '--modal-bg': 'white',
            '--input-border': '#ffcc80'
        },
        dark: {
            '--bg-gradient-start': '#4a2c2a',
            '--bg-gradient-end': '#2d1a18',
            '--card-bg': '#5d3a38',
            '--text-primary': '#fff3e0',
            '--text-secondary': '#ffe0b2',
            '--text-muted': '#a1887f',
            '--text-header': '#fff3e0',
            '--border-color': '#6d4c4a',
            '--hover-bg': '#6d4c4a',
            '--accent-color': '#ffab91',
            '--modal-bg': '#5d3a38',
            '--input-border': '#6d4c4a'
        }
    },
    'earth-tones': {
        name: 'Earth Tones',
        light: {
            '--bg-gradient-start': '#6a827e',
            '--bg-gradient-end': '#5b6b71',
            '--card-bg': 'rgb(224, 224, 224)',
            '--text-primary': '#333',
            '--text-secondary': '#555',
            '--text-muted': '#999',
            '--text-header': 'white',
            '--border-color': '#f0f0f0',
            '--hover-bg': '#f8f9fa',
            '--accent-color': '#A0522D',
            '--modal-bg': 'white',
            '--input-border': '#e0e0e0'
        },
        dark: {
            '--bg-gradient-start': '#373636',
            '--bg-gradient-end': '#2d1a1a',
            '--card-bg': '#2a2a2a',
            '--text-primary': '#e0e0e0',
            '--text-secondary': '#b0b0b0',
            '--text-muted': '#666',
            '--text-header': '#f0f0f0',
            '--border-color': '#404040',
            '--hover-bg': '#333',
            '--accent-color': '#C19A6B',
            '--modal-bg': '#2a2a2a',
            '--input-border': '#404040'
        }
    },
    'ocean-blue': {
        name: 'Ocean Blue',
        light: {
            '--bg-gradient-start': '#4a90a4',
            '--bg-gradient-end': '#2c5f7c',
            '--card-bg': '#e8f4f8',
            '--text-primary': '#1a3a4a',
            '--text-secondary': '#3a5a6a',
            '--text-muted': '#7a9aaa',
            '--text-header': 'white',
            '--border-color': '#c8e4f0',
            '--hover-bg': '#d8eaf4',
            '--accent-color': '#1e6b8a',
            '--modal-bg': 'white',
            '--input-border': '#b8d4e0'
        },
        dark: {
            '--bg-gradient-start': '#1a3a4a',
            '--bg-gradient-end': '#0d1f2a',
            '--card-bg': '#1e3a4a',
            '--text-primary': '#c8e4f0',
            '--text-secondary': '#98c4d0',
            '--text-muted': '#5a7a8a',
            '--text-header': '#e8f4f8',
            '--border-color': '#2a4a5a',
            '--hover-bg': '#2a4a5a',
            '--accent-color': '#4ab0d0',
            '--modal-bg': '#1e3a4a',
            '--input-border': '#3a5a6a'
        }
    },
    'forest-green': {
        name: 'Forest Green',
        light: {
            '--bg-gradient-start': '#4a7c59',
            '--bg-gradient-end': '#2d5a3f',
            '--card-bg': '#e8f5e9',
            '--text-primary': '#1b3d1f',
            '--text-secondary': '#3a5f3f',
            '--text-muted': '#7a9a7f',
            '--text-header': 'white',
            '--border-color': '#c8e6c9',
            '--hover-bg': '#d8ead9',
            '--accent-color': '#2e7d32',
            '--modal-bg': 'white',
            '--input-border': '#a5d6a7'
        },
        dark: {
            '--bg-gradient-start': '#1b3d1f',
            '--bg-gradient-end': '#0d1f10',
            '--card-bg': '#1e3d22',
            '--text-primary': '#c8e6c9',
            '--text-secondary': '#98c69b',
            '--text-muted': '#5a7a5d',
            '--text-header': '#e8f5e9',
            '--border-color': '#2a4a2d',
            '--hover-bg': '#2a4a2d',
            '--accent-color': '#66bb6a',
            '--modal-bg': '#1e3d22',
            '--input-border': '#3a5a3d'
        }
    },
    'sunset-orange': {
        name: 'Sunset Orange',
        light: {
            '--bg-gradient-start': '#ffccbc',
            '--bg-gradient-end': '#ffab91',
            '--card-bg': '#ffffff',
            '--text-primary': '#bf360c',
            '--text-secondary': '#d84315',
            '--text-muted': '#ff8a65',
            '--text-header': '#bf360c',
            '--border-color': '#ffccbc',
            '--hover-bg': '#fff3e0',
            '--accent-color': '#e64a19',
            '--modal-bg': 'white',
            '--input-border': '#ffab91'
        },
        dark: {
            '--bg-gradient-start': '#4a2520',
            '--bg-gradient-end': '#2d1510',
            '--card-bg': '#3d2520',
            '--text-primary': '#ffe0d0',
            '--text-secondary': '#ddb0a0',
            '--text-muted': '#8a6560',
            '--text-header': '#fff5f0',
            '--border-color': '#5a3530',
            '--hover-bg': '#5a3530',
            '--accent-color': '#ff8a65',
            '--modal-bg': '#3d2520',
            '--input-border': '#6a4540'
        }
    },
    'purple-haze': {
        name: 'Purple Haze',
        light: {
            '--bg-gradient-start': '#7c4dff',
            '--bg-gradient-end': '#5c3dbf',
            '--card-bg': '#f3e5f5',
            '--text-primary': '#311b3d',
            '--text-secondary': '#513b5d',
            '--text-muted': '#917b9d',
            '--text-header': 'white',
            '--border-color': '#e1bee7',
            '--hover-bg': '#edd5f0',
            '--accent-color': '#7b1fa2',
            '--modal-bg': 'white',
            '--input-border': '#ce93d8'
        },
        dark: {
            '--bg-gradient-start': '#311b3d',
            '--bg-gradient-end': '#1a0d20',
            '--card-bg': '#2d1b35',
            '--text-primary': '#e1bee7',
            '--text-secondary': '#c19bc7',
            '--text-muted': '#715b77',
            '--text-header': '#f3e5f5',
            '--border-color': '#3d2b45',
            '--hover-bg': '#3d2b45',
            '--accent-color': '#ba68c8',
            '--modal-bg': '#2d1b35',
            '--input-border': '#4d3b55'
        }
    },
    'midnight': {
        name: 'Midnight',
        light: {
            '--bg-gradient-start': '#37474f',
            '--bg-gradient-end': '#263238',
            '--card-bg': '#eceff1',
            '--text-primary': '#263238',
            '--text-secondary': '#455a64',
            '--text-muted': '#78909c',
            '--text-header': 'white',
            '--border-color': '#cfd8dc',
            '--hover-bg': '#e0e4e6',
            '--accent-color': '#546e7a',
            '--modal-bg': 'white',
            '--input-border': '#b0bec5'
        },
        dark: {
            '--bg-gradient-start': '#1a1a2e',
            '--bg-gradient-end': '#0f0f1a',
            '--card-bg': '#16213e',
            '--text-primary': '#e0e0e0',
            '--text-secondary': '#b0b0b0',
            '--text-muted': '#606080',
            '--text-header': '#f0f0f0',
            '--border-color': '#2a2a4a',
            '--hover-bg': '#2a2a4a',
            '--accent-color': '#0f4c75',
            '--modal-bg': '#16213e',
            '--input-border': '#3a3a5a'
        }
    }
};

/* ----------------------------------------------------------------------
   DEFAULT DATA
   Initial bookmarks shown on first load or after reset.
   ---------------------------------------------------------------------- */
const defaultData = {
    'Dev Corner': [
        { name: 'Google Cloud', url: 'https://console.cloud.google.com' },
        { name: 'AWS Console', url: 'https://console.aws.amazon.com' },
        { name: 'Github', url: 'https://www.github.com' },
        { name: 'Supabase', url: 'https://supabase.com' },
        { name: 'Vercel', url: 'https://vercel.com' },
        { name: 'Stripe Dashboard', url: 'https://dashboard.stripe.com' }
    ],
    'AI Tools': [
        { name: 'Claude', url: 'https://claude.ai' },
        { name: 'Gemini', url: 'https://gemini.google.com' },
        { name: 'ChatGPT', url: 'https://chat.openai.com' },
        { name: 'OpenAI', url: 'https://openai.com' },
        { name: 'Perplexity', url: 'https://perplexity.ai' },
        { name: 'Hugging Face', url: 'https://huggingface.co' },
        { name: 'Replicate', url: 'https://replicate.com' },
        { name: 'Midjourney', url: 'https://midjourney.com' }
    ],
    'Cybersecurity & Tech News': [
        { name: 'Krebs on Security', url: 'https://krebsonsecurity.com' },
        { name: 'Schneier on Security', url: 'https://schneier.com' },
        { name: 'Hacker News', url: 'https://news.ycombinator.com' },
        { name: 'Dark Reading', url: 'https://darkreading.com' },
        { type: 'separator' },
        { name: 'Ars Technica', url: 'https://arstechnica.com' },
        { name: 'The Verge', url: 'https://theverge.com' },
        { name: 'Wired', url: 'https://wired.com' },
        { name: 'TechCrunch', url: 'https://techcrunch.com' },
        { name: 'MIT Tech Review', url: 'https://technologyreview.com' },
        { name: 'Bleeping Computer', url: 'https://bleepingcomputer.com' },
        { type: 'separator' },
        { name: 'GCP Blog', url: 'https://cloud.google.com/blog' },
        { name: 'AWS Blog', url: 'https://aws.amazon.com/blogs/' },
        { name: 'OCI Blog', url: 'https://blogs.oracle.com/cloud-infrastructure/' },
        { name: 'Azure Blog', url: 'https://azure.microsoft.com/en-us/blog/' }
    ],
    'Finance & Banking': [
        { name: 'Fidelity', url: 'https://fidelity.com' },
        { name: 'Vanguard', url: 'https://vanguard.com' },
        { name: 'Charles Schwab', url: 'https://schwab.com' },
        { name: 'Chase', url: 'https://chase.com' },
        { name: 'Bank of America', url: 'https://bankofamerica.com' },
        { name: 'Capital One', url: 'https://capitalone.com' },
        { name: 'Mint', url: 'https://mint.intuit.com' },
        { name: 'Credit Karma', url: 'https://creditkarma.com' },
        { name: 'Yahoo Finance', url: 'https://finance.yahoo.com' },
        { name: 'Morningstar', url: 'https://morningstar.com' }
    ],
    'News | Media | Social': [
        { name: 'AP News', url: 'https://apnews.com' },
        { name: 'Reuters', url: 'https://reuters.com' },
        { name: 'NPR', url: 'https://npr.org' },
        { name: 'BBC News', url: 'https://bbc.com/news' },
        { name: 'PBS NewsHour', url: 'https://pbs.org/newshour' },
        { name: 'The Guardian', url: 'https://theguardian.com/us' },
        { name: 'ProPublica', url: 'https://propublica.org' },
        { name: 'Deutsche Welle', url: 'https://www.dw.com/en/' },
        { name: 'LinkedIn', url: 'https://linkedin.com' },
        { name: 'Reddit', url: 'https://reddit.com/' }
    ],
    'Chill Zone': [
        { name: 'STH Kennedy', url: 'https://youtu.be/2cZ_EFAmj08?si=fBKSQzc_MPQXKuGP&t=7' },
        { name: 'STH Live', url: 'https://youtu.be/Ly6ZhQVnVow?si=rvJYjuqhzB8qaSWu' },
        { name: 'Canon in D', url: 'https://www.youtube.com/watch?v=7051Y4WVFJA' },
        { name: 'Enjoy Peace', url: 'https://www.youtube.com/watch?v=imLQUXjxGuk' },
        { name: 'The People Of New York', url: 'https://youtu.be/emLI_8t_pUo?si=SF6ds6xn35CXVNB3&t=83' },
        { name: 'Fire In The Booth', url: 'https://youtu.be/lulPiTqSq4k?si=_TjRlmUQ4dmP8Ija&t=894' },
        { name: 'Deranged', url: 'https://www.youtube.com/watch?v=5sIwb2SgXnQ' },
        { name: 'Rap Meditation', url: 'https://youtu.be/-y8aKyi6-OQ?si=9nXu5YrVzTPolrmi&t=91' },
        { name: 'Bonsai', url: 'https://youtu.be/aWQwivBMyMs?si=HnYqvZTo42pkIL0r&t=45' },
        { name: 'Citizenship', url: 'https://youtu.be/Wvjsgb2nB4o?si=BFWm0rdGs7-WxJm6&t=57' },
        { name: 'PBB', url: 'https://www.youtube.com/@PerkinsBuilderBrothers/videos' },
        { name: 'No dig', url: 'https://www.youtube.com/@CharlesDowding1nodig/videos' }
    ]
};

/* ----------------------------------------------------------------------
   DENSITY PRESETS
   Predefined spacing configurations for compact, comfortable, spacious layouts
   ---------------------------------------------------------------------- */
const densityPresets = {
    compact: {
        bookmarkPadding: 8,
        bookmarkMargin: 4,
        categoryPadding: 16
    },
    comfortable: {
        bookmarkPadding: 12,
        bookmarkMargin: 8,
        categoryPadding: 24
    },
    spacious: {
        bookmarkPadding: 16,
        bookmarkMargin: 12,
        categoryPadding: 32
    }
};

/* ----------------------------------------------------------------------
   DEFAULT SETTINGS
   Initial configuration for theme, layout, spacing, weather, RSS, etc.
   ---------------------------------------------------------------------- */
const defaultSettings = {
    selectedTheme: 'cloud-white',
    layout: {
        type: 'auto-grid',
        columns: 3,
        gap: '1.00rem'
    },
    spacing: {
        density: 'custom',
        bookmarkPadding: '9px',
        bookmarkMargin: '5px',
        categoryPadding: '18px',
        contentWidth: '1800px'
    },
    categories: {
        'Dev Corner': { bookmarkColumns: 2 },
        'AI Tools': { bookmarkColumns: 2 },
        'Cybersecurity & Tech News': { bookmarkColumns: 2 },
        'Finance & Banking': { bookmarkColumns: 2 },
        'News | Media | Social': { bookmarkColumns: 2 },
        'Chill Zone': { bookmarkColumns: 2 }
    },
    weather: {
        zipCode: '11001',
        city: 'New York, NY'
    },
    rss: {
        enabled: true,
        feeds: [
            'https://feeds.arstechnica.com/arstechnica/index',
            'https://hnrss.org/frontpage',
            'https://www.wired.com/feed/rss',
            'https://krebsonsecurity.com/feed/',
            'https://www.schneier.com/feed/',
            'https://feeds.feedburner.com/TheHackersNews'
        ],
        scrollSpeed: 2
    },
    categoryOrder: [
        'AI Tools',
        'Dev Corner',
        'Cybersecurity & Tech News',
        'News | Media | Social',
        'Finance & Banking',
        'Chill Zone'
    ],
    search: {
        default: 'duckduckgo',
        enabled: {
            duckduckgo: true,
            google: true,
            bing: false,
            perplexity: false,
            chatgpt: true,
            gemini: true,
            claude: true
        }
    },
    quickAccess: [
        { name: 'Reddit', url: 'https://reddit.com' },
        { name: 'YouTube', url: 'https://youtube.com' },
        { name: 'LinkedIn', url: 'https://linkedin.com' }
    ]
};

/* ----------------------------------------------------------------------
   SEARCH ENGINES CONFIGURATION
   ---------------------------------------------------------------------- */
const searchEngines = {
    duckduckgo: { name: 'DuckDuckGo', class: 'ddg', url: 'https://duckduckgo.com/?q=' },
    google: { name: 'Google', class: 'google', url: 'https://www.google.com/search?q=' },
    bing: { name: 'Bing', class: 'bing', url: 'https://www.bing.com/search?q=' },
    perplexity: { name: 'Perplexity', class: 'perplexity', url: 'https://www.perplexity.ai/search?q=' },
    chatgpt: { name: 'ChatGPT', class: 'chatgpt', url: 'https://chatgpt.com/?q=' },
    gemini: { name: 'Gemini', class: 'gemini', url: 'https://gemini.google.com/app', noQuery: true },
    claude: { name: 'Claude', class: 'claude', url: 'https://claude.ai/new?q=' }
};

/* ----------------------------------------------------------------------
   SHARED STATE
   ---------------------------------------------------------------------- */
let cachedSettings = null;
let cachedData = null;
let useServerAPI = false;

/* ----------------------------------------------------------------------
   UTILITY FUNCTIONS
   ---------------------------------------------------------------------- */

// Detect if running on server (vs local file://)
function isRunningOnServer() {
    return window.location.protocol === 'http:' || window.location.protocol === 'https:';
}

// Escape HTML for safe text content
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Escape for use in HTML attributes (handles quotes)
function escapeAttr(text) {
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

/* ----------------------------------------------------------------------
   SETTINGS MANAGEMENT
   ---------------------------------------------------------------------- */
async function loadSettingsFromServer() {
    try {
        const response = await fetch('/api/settings');
        if (response.ok) {
            const data = await response.json();
            if (data && Object.keys(data).length > 0) {
                cachedSettings = data;
                return data;
            }
        }
    } catch (e) {
        console.log('Server settings API not available');
    }
    return null;
}

async function saveSettingsToServer(settings) {
    try {
        const response = await fetch('/api/settings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(settings)
        });
        return response.ok;
    } catch (e) {
        console.log('Failed to save settings to server');
        return false;
    }
}

function getSettings() {
    if (cachedSettings) {
        return cachedSettings;
    }
    const stored = localStorage.getItem('dashboardSettings');
    return stored ? JSON.parse(stored) : defaultSettings;
}

function saveSettings(settings) {
    cachedSettings = settings;
    localStorage.setItem('dashboardSettings', JSON.stringify(settings));

    // Also save to server if available
    if (useServerAPI) {
        saveSettingsToServer(settings);
    }
}

/* ----------------------------------------------------------------------
   DATA MANAGEMENT (BOOKMARKS)
   ---------------------------------------------------------------------- */
async function loadDataFromServer() {
    try {
        const response = await fetch('/api/bookmarks');
        if (response.ok) {
            const data = await response.json();
            if (data && Object.keys(data).length > 0) {
                cachedData = data;
                return data;
            }
        }
    } catch (e) {
        console.log('Server API not available, using localStorage');
    }
    return null;
}

async function saveDataToServer(data) {
    try {
        const response = await fetch('/api/bookmarks', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.ok;
    } catch (e) {
        console.log('Failed to save to server');
        return false;
    }
}

function getData() {
    if (cachedData) {
        return cachedData;
    }
    const stored = localStorage.getItem('dashboardData');
    return stored ? JSON.parse(stored) : defaultData;
}

function saveData(data) {
    cachedData = data;
    localStorage.setItem('dashboardData', JSON.stringify(data));

    // Also save to server if available
    if (useServerAPI) {
        saveDataToServer(data);
    }
}

/* ----------------------------------------------------------------------
   THEME MANAGEMENT
   ---------------------------------------------------------------------- */
function getTheme() {
    return localStorage.getItem('theme') || 'light';
}

function setTheme(theme) {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
    const toggle = document.getElementById('themeToggle');
    if (toggle) {
        toggle.textContent = theme === 'dark' ? '☀' : '☾';
    }
    applyThemeColors();
}

function toggleTheme() {
    const currentTheme = getTheme();
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
}

function applyThemeColors() {
    const settings = getSettings();
    const themeName = settings.selectedTheme || 'earth-tones';
    const mode = getTheme();
    const theme = themeTemplates[themeName];

    if (theme && theme[mode]) {
        const root = document.documentElement;
        Object.entries(theme[mode]).forEach(([property, value]) => {
            root.style.setProperty(property, value);
        });
    }
}

function applySpacingSettings() {
    const settings = getSettings();
    const root = document.documentElement;

    if (settings.spacing) {
        root.style.setProperty('--bookmark-padding', settings.spacing.bookmarkPadding);
        root.style.setProperty('--bookmark-margin', settings.spacing.bookmarkMargin);
        root.style.setProperty('--category-padding', settings.spacing.categoryPadding);
        if (settings.spacing.contentWidth) {
            root.style.setProperty('--content-width', settings.spacing.contentWidth);
        }
    }

    if (settings.layout) {
        root.style.setProperty('--grid-gap', settings.layout.gap);
        root.style.setProperty('--column-count', settings.layout.columns);
    }
}
