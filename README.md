# React Portfolio Pro

## Run locally
    npm install
    npm run dev

## Customize
- Your details, skills, experience: src/data/profile.js
- Your projects (cards + case study pages): src/data/projects.js
- Colors: variables at the top of src/styles.css

## Contact form
Create a free form at formspree.io, copy .env.example to .env and set VITE_FORMSPREE_ID.
Without it, the form opens the visitor's email app.

## Deploy (automatic with GitHub Actions)
1. Push to a GitHub repo named "portfolio-pro" (or change base in vite.config.js to your repo name).
2. Settings > Pages > Source: GitHub Actions.
3. Optional: Settings > Secrets > add VITE_FORMSPREE_ID.
4. Every push to main publishes https://<your-username>.github.io/portfolio-pro/
