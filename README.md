# Software & AI Engineer Portfolio (React + Django)

```
portfolio/
├── frontend/                 React + Vite + React Router + Bootstrap
│   ├── public/               profile.png (your cut-out photo), favicon.svg, cv.pdf (you add), projects/ (you add)
│   └── src/
│       ├── data/             site.js · projects.js · skills.js · experience.js   ← the ONLY files you edit
│       ├── components/       Navbar, Footer, PageNav (prev/next/home), Page (SEO), Reveal (scroll animation), SmartLink, BackToTop
│       ├── pages/            Home, About, Experience, Skills, Projects, Contact, NotFound (404)
│       └── styles.css        design system: colours, buttons, cards, animations (CSS variables at the top)
└── backend/                  Django + SQLite (contact form API)
```

## 1. Run it locally
**Frontend** (Node 18+):
```
cd frontend
npm install
npm run dev            # http://localhost:5173
```
**Backend** (Python 3.10+), in a second terminal:
```
cd backend
python -m venv venv && source venv/bin/activate     # Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate        # creates db.sqlite3 automatically (SQLite needs no setup)
python manage.py createsuperuser
python manage.py runserver      # http://127.0.0.1:8000
```
The dev server proxies `/api` to Django, so the contact form works locally. Messages are saved in SQLite; read them at http://127.0.0.1:8000/admin → Messages.

## 2. Replace the placeholders
| What | Where |
|---|---|
| Full name, email, phone, city & country, LinkedIn, GitHub | `frontend/src/data/site.js` (leave `''` until ready; empty items show as greyed placeholders, never fake links) |
| Photo | replace `frontend/public/profile.png` (transparent PNG works best) |
| CV | put `cv.pdf` in `frontend/public/`, then set `cv: '/cv.pdf'` in `site.js` |
| 5 projects (name, screenshot, description, problem, tech, backend, APIs, contribution, GitHub, demo) | `frontend/src/data/projects.js`; screenshots go in `frontend/public/projects/` and are referenced as `'/projects/p1.png'` |
| Skills / timeline / hackathons / certificates | `skills.js` / `experience.js` (add real dates there if you wish) |
| Colours | CSS variables at the top of `styles.css` |

Use your **city and country** for location, not a home address.

## 3. Contact form email (optional)
By default messages are only stored in SQLite. To also receive them by email, set these environment variables on your backend host (see `backend/.env.example`): `CONTACT_EMAIL_TO`, `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_HOST_USER`, `EMAIL_HOST_PASSWORD` (e.g. a Gmail app password). Never put these in frontend code or Git.

## 4. Deploy
**Frontend** (Netlify, Vercel or Cloudflare Pages are free):
1. Push the project to GitHub.
2. Create a site from the repo, root `frontend`, build command `npm run build`, output `dist`.
3. Add environment variable `VITE_API_URL` = your deployed backend URL (no trailing slash).
`_redirects` and `vercel.json` are included so refreshing `/projects` etc. doesn't 404.

**Backend** (PythonAnywhere or Render):
1. Set `DJANGO_SECRET_KEY` (long random value), `DJANGO_DEBUG=False`, `DJANGO_ALLOWED_HOSTS=your-backend-domain`, `CORS_ALLOWED_ORIGINS=https://your-portfolio-domain`.
2. `pip install -r requirements.txt`, `python manage.py migrate`, run with `gunicorn config.wsgi`.
3. Note: free hosts may reset SQLite files on redeploy. Check your host's persistent-disk option or use their database add-on if messages must be kept long-term.

**Custom domain:** buy a domain, then in your host's *Domains* page add it and copy the DNS records (CNAME/A) it shows into your registrar. HTTPS is issued automatically. Add the final domain to `CORS_ALLOWED_ORIGINS`.
