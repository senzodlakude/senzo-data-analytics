# Senzo Analytics - Portfolio for GitHub Pages

## What was fixed
- **Projects click** now lands on Previous Projects:
  - Nav Projects -> scrolls to #projects on home
  - View Projects button -> #projects
  - View All Previous Projects -> projects.html
  - Clicking any project card -> projects.html#project-name (full detail)
  - Preview button -> opens modal with details + link to full project
  - Filter buttons: All / Power BI / Python / SQL / Tableau

- **CV click** now lands on CV:
  - Nav CV -> cv.html
  - Hero View CV -> cv.html
  - Download CV PDF -> Senzo-Romario-Ndlakude-CV.pdf (downloads instantly)
  - CV page has View + Download + Print buttons

## Files
- index.html - Home
- projects.html - Previous Projects page (all 6 projects with details)
- cv.html - CV page
- style.css - All styling (was missing before)
- script.js - All clicks, filters, modal, typing, nav
- Senzo-Romario-Ndlakude-CV.pdf - Downloadable CV

## How to put on GitHub Pages (5 min)
1. Go to github.com -> New Repository -> Name: `senzomntungwa.github.io` (or any name, e.g. portfolio)
2. Upload ALL files in this folder to that repo (index.html must be at root, not in a subfolder)
3. Go to Settings -> Pages -> Source: Deploy from a branch -> Branch: main -> Folder: / (root) -> Save
4. Wait 1-2 min. Your site will be live at: https://senzomntungwa.github.io
   If you named repo `portfolio`, link will be: https://senzomntungwa.github.io/portfolio/

## How to edit links
- Change GitHub username: Search for `senzomntungwa` in all files and replace with your real GitHub username
- Change email/phone: Search for `senzo@example.com` and `+27 72 000 0000` in index.html, cv.html, projects.html
- Add a new project: Copy one <section> in projects.html, change id, title, tools, description

## Test locally (on your Debian)
```
cd portfolio-github
python3 -m http.server 8000
# Open http://localhost:8000 in browser
```
