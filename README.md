# Wellbeing — Small Web App

Small single-page wellbeing tracker with CRUD (create, read, update, delete) functionality. Data is stored locally in the browser (`localStorage`). The app is modular (ES modules) and intended for quick demos or as a starter template.

**Features**
- Add entries (date, mood, activity, short note)
- Edit existing entries inline
- Delete entries
- Clean responsive UI

**Files**
- [index.html](index.html) — main page
- [styles.css](styles.css) — styles
- [js/storage.js](js/storage.js) — storage (CRUD) module using `localStorage`
- [js/ui.js](js/ui.js) — rendering and UI interactions
- [js/app.js](js/app.js) — app bootstrap and form logic
