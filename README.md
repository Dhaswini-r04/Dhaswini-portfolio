# Dhaswini R — Full-Stack Developer Portfolio

A responsive, dark-themed personal portfolio built with HTML, CSS and vanilla JavaScript.

## Run locally
1. Extract this ZIP file.
2. Open the `Dhaswini_FullStack_Portfolio` folder in VS Code.
3. Open `index.html` in your browser, or use the VS Code Live Server extension.

No npm install or build step is required.

## Personal links already included
- GitHub profile: https://github.com/Dhaswini-r04
- LinkedIn: https://www.linkedin.com/in/dhaswini-r-8409293b5/
- Email: dhaswinidhaswini3@gmail.com

## Add project repository and live-demo URLs
Open `project-links.js`. Replace the empty strings with your own published URLs:

```js
const projectLinks = {
  skillsync: { github: "https://github.com/YOUR-USERNAME/YOUR-REPO", live: "https://your-live-site.example" },
  "guvi-shop": { github: "https://github.com/YOUR-USERNAME/YOUR-REPO", live: "https://your-live-site.example" },
  orbit: { github: "https://github.com/YOUR-USERNAME/YOUR-REPO", live: "https://your-live-site.example" }
};
```

Do not use invented URLs. Create/publish each repository under your own GitHub account and deploy each app before adding its live link.

## Project descriptions verified from the supplied ZIPs
- **SkillSync:** React frontend and Express/Node backend; MongoDB persistence; JWT authentication; project discovery, creation and join requests.
- **GUVI Shop:** Responsive HTML/CSS/JavaScript storefront prototype with cart, wishlist, search/filtering, demo checkout and admin workflows. A separate Node/Express/MongoDB backend API is included but the supplied storefront is not yet connected end-to-end to it.
- **Orbit Social:** Python Flask and SQLite social app with accounts, feed, posts, likes/comments, follow relationships, profiles and direct messages.

## Before publishing
- Check every project works on your machine.
- Never upload `.env` files, database credentials, API secrets, or personal passwords.
- For SkillSync and GUVI Shop, deploy frontend and backend separately if required and configure production environment variables securely.
- For Orbit Social, use a production WSGI server, a secure secret key, debug mode off, and persistent storage. The included README explains demo limitations.
- Add a profile photo only if you want one; this portfolio currently uses a code illustration instead.
