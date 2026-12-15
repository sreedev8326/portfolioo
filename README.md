# Sreedev Hrushikesh – One Piece Grand Line Interactive Portfolio

A static, responsive, One Piece anime-themed interactive personal portfolio for **Sreedev Hrushikesh**, an undergraduate **B.Tech Information Technology** student at **Viswajyothi College of Engineering and Technology** (2024–2028) focused on **Cybersecurity** and **Ethical Hacking**.

Suggested GitHub repository name: `sreedev-hrushikesh-portfolio`

## Technology Stack

- **HTML5** (semantic sections, Open Graph metadata, accessible ARIA attributes)
- **CSS3** (custom properties, Pirate Night Mode & Treasure Day Mode, CSS Grid & Flexbox, keyframe animations, `prefers-reduced-motion` support)
- **Vanilla JavaScript (ES6+)** (Cyber Cyber no Mi Devil Fruit reveal system, Haki skills explorer, Grand Line map navigation, CampusKart architecture inspector & modals, treasure chest certifications, Web Audio API opt-in SFX, `localStorage` theme persistence, clipboard copy)

Zero frameworks, build tools, backend servers, databases, or external API keys are required.

## Folder Structure

```text
sreedev-hrushikesh-portfolio/
├── index.html
├── README.md
├── assets/
│   ├── images/
│   │   ├── hero/
│   │   │   └── grand-line-hero.svg
│   │   ├── devil-fruit/
│   │   │   └── cyber-cyber-no-mi.svg
│   │   ├── backgrounds/
│   │   ├── projects/
│   │   └── profile.jpeg
│   ├── icons/
│   └── resume.pdf
├── css/
│   ├── themes.css
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
└── js/
    ├── theme.js
    ├── navigation.js
    ├── devil-fruit.js
    ├── skills.js
    ├── projects.js
    ├── interactions.js
    └── main.js
```

## Key Interactive Features

1. **CYBER CYBER NO MI (Devil Fruit)**: Click the floating Devil Fruit in the Hero section to trigger a shake, bite, particle burst, optional Web Audio chime (muted by default), and a Haki-styled modal revealing verified portfolio details (`Observation Haki`, `Armament Haki`, `Future Sight`, `Treasure Hunter`, `Grand Line Explorer`), complete with an activation counter and `Try Again` button.
2. **Grand Line Map Navigation**: Island-by-island navigation bar with a live route progression track, compass emblem, and mobile menu.
3. **Wanted Poster Origin Story**: Pirate Wanted Poster card paired with parchment-style origin panels.
4. **Haki & Ability System**: Filter verified technical skills by Haki discipline or domain category without inflated skill percentages.
5. **Pirate Missions (Projects)**: Features **CampusKart – A Student Marketplace** with an interactive 3-layer architecture inspector and mission report modal.
6. **Treasure Chest Certifications**: Click any certification card to animate open the treasure chest and reveal credential details.
7. **Pirate Night Mode / Treasure Day Mode**: Theme switcher persisted in `localStorage`.

## How to Run Locally

1. Clone or download this folder.
2. Open `index.html` directly in any modern browser, **or** open the folder in VS Code and click **Go Live** using the **Live Server** extension.

## Deploying to GitHub Pages

1. Create a repository on GitHub named `sreedev-hrushikesh-portfolio`.
2. Push all project files to the `main` branch:
   ```bash
   git init
   git add .
   git commit -m "One Piece Grand Line interactive portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/sreedev-hrushikesh-portfolio.git
   git push -u origin main
   ```
3. In your GitHub repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **main** and **/ (root)**, and click **Save**.
5. Your live portfolio will be published at `https://<your-username>.github.io/sreedev-hrushikesh-portfolio/`.
