HostingSetu MERN-style Starter (Simple)
======================================

What's included:
- backend/         -> Express server that serves menu API and static frontend
- backend/config/menu.yaml -> Your YAML mega-menu (editable)
- backend/models/PlanModel.js -> placeholder for future DB models
- frontend/public  -> Static frontend (index.html, app.js) served by backend
- hosting-setu-logo.png -> logo used in the header (from uploaded file if provided)

Quick start (Linux / macOS / WSL / Windows with Node.js installed):
1. Install Node.js LTS (if not already). Verify `node -v` & `npm -v`.
2. Open terminal, go to the backend folder:
   cd hostingsetu-mern-starter/backend
3. Install dependencies:
   npm install
4. Start the server (default port 4000):
   npm start
5. Open your browser at: http://localhost:4000

How it works:
- The Express server serves static files from frontend/public and exposes /api/menu (reads menu.yaml)
- Edit backend/config/menu.yaml to update the mega-menu. Changes take effect after restarting the server.
- You can later replace the static frontend with a React app (create-react-app / Next.js) and keep the same /api/menu endpoint.

Customization options:
- Change BRAND color by editing CSS in frontend/public/index.html (root variable --brand).
- Update links to point to your WHMCS product pages (cart.php? a=add&pid=...)
- Add MongoDB & Mongoose later and create real Plan models (PlanModel.js is a placeholder).

Notes:
- This starter intentionally avoids bundlers for easy local hosting: the frontend is static and uses vanilla JS for dynamic menu rendering.
- If you want a full CRA/Vite React project with build scripts and hot-reload, tell me and I will scaffold that next.

Enjoy — HostingSetu style 🚀