# LearnSphere — personal learning workspace

## Run locally (no ChatGPT account needed)

Install Node.js 18 or newer. Extract the project ZIP and open this folder in VS Code.
In the VS Code terminal run:

```bash
npm start
```

Open **http://localhost:8080** in Chrome, Edge or Firefox. Keep the terminal open while studying. Press Ctrl+C to stop it. On Windows, you can also double-click start-windows.bat. No npm install, database, API keys or subscriptions are needed.

## Tests

```bash
npm test
```

The tests exercise the application logic and event handlers in a simulated DOM, and check that the local HTTP server serves its assets. They are not a substitute for manual real-browser UI testing. See TESTING.md for the checklist.

## GitHub and Netlify

Create a new empty GitHub repository called learnsphere. In this project directory run:

```bash
git init -b main
git add .
git commit -m "Initial LearnSphere release"
git remote add origin https://github.com/YOUR_USERNAME/learnsphere.git
git push -u origin main
```

Sign in to GitHub using its supported authentication flow; do not save passwords or access tokens in the code. In Netlify, import an existing project from GitHub, choose the repository, and deploy. The included netlify.toml sets publish directory to dist and build command to npm test. Keep the project on a free plan if desired; provider terms and quotas can change. Alternatively, deploy only the dist folder with Netlify's manual deployment UI.

## How it works

- dist/index.html: shell and asset links
- dist/styles.css: visual interface
- dist/app.js: user interface, application state and workflows
- dist/topics.js: 231-topic SSC CGL baseline (197 core/foundation and 34 specialist)
- dist/content.js: original starter lessons and practice questions, suggested course templates
- dist/sw.js: offline asset cache
- server.cjs: dependency-free loopback-only local development server
- tests/: automated logic and HTTP tests

The SSC 2027 study plan is provisional, based on the official 2026 notification. RRB and UPSC are editable draft outlines, not verified exam syllabi. Starter question banks are not PYQs or full-length official mocks.

Browser localStorage keeps study data separate for each browser and website address. To move progress from the old ChatGPT Site to localhost or Netlify, export all data in Settings on the old site and restore the JSON in Settings on the new origin. Keep study backups private and out of GitHub. Localhost and Netlify do not automatically sync. The public static website has no user accounts; visitors maintain their own local data. This is an independent HTML/CSS/JavaScript app, not yet a Spring Boot/React/PostgreSQL implementation. Visual lessons and scoring use starter content; full sectional examination enforcement and automatic cloud synchronisation are not implemented.
