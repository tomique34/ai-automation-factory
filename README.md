# AI Automation Factory - Lead Generation App

A standalone multilingual lead generation web application built with React + Vite for collecting business automation inquiries.

## Author & Contact

**Author:** Tomas Vince
**Version:** 1.0.0
**LinkedIn:** [https://linkedin.com/in/tomasvince](https://linkedin.com/in/tomasvince)

## What This Application Does

This is a standalone lead capture form application that:
- Collects potential client information (name, email, business challenge)
- Sends form submissions to an n8n webhook for processing
- Shows a beautiful confirmation page after submission
- Supports 4 languages with Slovak as the primary language
- Built with React, Vite, Tailwind CSS, and Framer Motion

## Files Structure

```
├── src/
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx                 # Entry point
│   └── index.css                # Global styles with Tailwind
├── Pages/
│   ├── home.jsx                 # Main landing page with lead capture form
│   └── confirmation.jsx         # Success confirmation page
├── components/
│   └── ui/                      # UI component library
│       ├── button.jsx
│       ├── input.jsx
│       ├── textarea.jsx
│       ├── label.jsx
│       └── card.jsx
├── Lead/
│   └── Lead.json                # JSON schema reference
├── translations.js              # All language translations (SK, EN, CS, DE)
├── LanguageContext.jsx         # React Context for language management
├── LanguageSwitcher.jsx        # Language selector component
├── index.html                  # HTML entry point
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind CSS configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies and scripts
├── .env                        # Environment variables (not committed)
├── .env.example                # Template for environment variables
├── .gitignore                  # Git ignore file
└── README.md                   # This file
```

## Features

### Multilingual Support
The application supports 4 languages:
- **Slovak (SK)** - Primary language (default)
- **English (EN)**
- **Czech (CS)**
- **German (DE)**

Users can switch languages using the language selector in the top-right corner. Language preference is saved to localStorage.

### Components

1. **home.jsx** - Landing page featuring:
   - Animated gradient background
   - Hero section with compelling value proposition
   - Lead capture form with validation
   - Trust indicators (Proven Results, Custom Solutions, Fast Implementation)
   - Language switcher
   - Footer with "© 2025 Wiseworx"

2. **confirmation.jsx** - Success page featuring:
   - Animated success icon with pulsing effect
   - Success message
   - Timeline information (3-5 minutes for email delivery)
   - Instructions to check inbox
   - Support contact information

3. **LanguageContext.jsx** - Context provider that:
   - Manages current language state
   - Persists language preference to localStorage
   - Provides translation function `t(key)`

4. **LanguageSwitcher.jsx** - Dropdown component:
   - Shows current language
   - Allows switching between all 4 supported languages
   - Animated dropdown menu

## Setup

### Prerequisites

- Node.js 18+ and npm installed

### Installation

1. **Clone or download the project**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**

   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your webhook URL:
   ```
   VITE_WEBHOOK_URL=https://your-actual-webhook-url.com
   ```

   Note: Vite uses `VITE_` prefix for environment variables (not `REACT_APP_`)

4. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

5. **Build for production:**
   ```bash
   npm run build
   ```

   The production files will be in the `dist/` folder

6. **Preview production build:**
   ```bash
   npm run preview
   ```

## Usage

### Adding New Translations

To add a new translation key:

1. Open `translations.js`
2. Add the key to all language objects (sk, en, cs, de)
3. Use the key in your component with `t('yourKey')`

Example:
```javascript
// In translations.js
export const translations = {
  sk: {
    newKey: "Slovenský text"
  },
  en: {
    newKey: "English text"
  },
  // ... add to cs and de as well
};

// In your component
const { t } = useLanguage();
<span>{t('newKey')}</span>
```

## Technology Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **PostCSS & Autoprefixer** - CSS processing

## Integration

The form integrates with:
- **n8n webhook** - For automation workflows (configured via `VITE_WEBHOOK_URL`)

### Security

- Webhook URL is stored in `.env` file (not committed to git)
- `.env` file is listed in `.gitignore` to prevent accidental commits
- Use `.env.example` as a template for new environments
- All sensitive configuration is environment-based

## Footer

All pages display: **© 2025 Wiseworx**

## Support

For questions or issues, contact: support@wiseworx.com
