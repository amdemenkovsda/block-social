# Block Social — iOS UI Prototype

A high-fidelity clickable web prototype for an iOS app that helps users earn social media access by completing physical activities.

## 🎯 Purpose

This is a **designer-ready UI prototype** — not a functional app. Use it to:
- Review user flows and interactions
- Discuss design decisions with stakeholders  
- Hand off to designers for pixel-perfect implementation
- Test information hierarchy and navigation

## 🚀 Quick Start

Simply open `index.html` in any modern browser:

```bash
# macOS
open index.html

# Or just double-click the file
```

No build step, no dependencies, no server needed.

## 📱 App Concept

Users earn social media access minutes by completing activities:
- **Push-ups** (camera-verified) — 1 rep = 30 sec
- **Squats** (camera-verified) — 1 rep = 30 sec  
- **Steps** (synced from Health) — 100 steps = 1 min
- **Reading** (manual timer) — Up to 20 min/day

Earned minutes unlock blocked social apps (TikTok, Instagram, YouTube, etc.) via iOS Screen Time.

## 🎨 Design Principles

| Principle | Implementation |
|-----------|----------------|
| **Minimal** | White backgrounds, no gradients |
| **Disciplined** | One primary action per screen |
| **Apple-like** | SF Pro font, iOS spacing |
| **Adult** | No gamification clutter |
| **Clear** | Every screen answers: "Am I allowed to scroll?" |

### Color Palette

```css
--bg: #FFFFFF           /* Background */
--surface: #F8F8F8      /* Cards, surfaces */
--text-primary: #1A1A1A /* Main text */
--text-secondary: #6B6B6B
--accent: #00D26A       /* Electric Green — earned minutes, active states */
--blocked: #E53935      /* Blocked/error states */
```

## 📂 Screens

### Onboarding (4 steps)
1. **Value** — "Scroll less. Earn it instead."
2. **Choose Apps** — Select apps to block
3. **Permission** — Screen Time authorization (mock)
4. **Rules** — Activity conversion rates

### Main App (Tab Bar)
1. **Home** — Available minutes, blocked apps status
2. **Earn** — Activity cards (push-ups, squats, steps, reading)
3. **Access** — Unlock apps, manage sessions
4. **Stats** — Today/weekly analytics, streak

### Modals & Overlays
- **Camera Activity** — Full-screen exercise tracking mock
- **Unlock Modal** — Minute slider to unlock an app
- **Active Session** — Timer countdown view

## 🖱️ Interactivity

- **Click any button** to navigate between screens
- **Use the sidebar** for quick screen jumping
- **Click inside camera screen** to simulate reps
- **Drag the unlock slider** to select minutes
- **Click app rows** to toggle selection

## 📐 Design Tokens

### Typography
| Style | Size | Weight |
|-------|------|--------|
| Display | 72px | Bold |
| H1 | 34px | Bold |
| H2 | 28px | Bold |
| H3 | 22px | Semibold |
| Body | 15px | Regular |
| Caption | 12px | Regular |

### Spacing
- xs: 8px
- sm: 12px
- md: 16px
- lg: 24px
- xl: 32px

### Border Radius
- sm: 8px
- md: 12px
- lg: 16px
- xl: 20px
- xxl: 24px

## 📁 File Structure

```
block social/
├── index.html    # All screens in one file
├── styles.css    # Design system + all styles
├── script.js     # Screen navigation + interactions
└── README.md     # This file
```

## 🔧 Customization

### Change the accent color
Edit `--accent` in `styles.css`:
```css
:root {
    --accent: #00D26A; /* Electric Green */
}
```

### Add new screens
1. Add a new `<div class="screen" id="new-screen">` in `index.html`
2. Add a button to the sidebar
3. Style as needed

### Modify mock data
Edit the HTML directly — all text and numbers are hardcoded for easy iteration.

---

**Note:** This prototype uses mock data and simulated interactions. No backend, no real Screen Time integration, no data persistence.
