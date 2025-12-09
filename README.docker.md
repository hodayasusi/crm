# Docker + Compose: Build and run


This project contains two Node apps:

- `pai-crm-backend`: Strapi backend (runs on port 1337) using SQLite by default
- `pai-crm-frontend`: Vite React app (served by nginx on port 8080)

Quick start (build and run with Docker Compose):

Windows (cmd.exe):

```
cd "pai-crm"
docker compose build
docker compose up
```

Notes about the database

- The compose setup intentionally does not include Postgres. The backend uses
	SQLite by default (check `pai-crm-backend/.env` — `DATABASE_CLIENT=sqlite`).
- The backend maps `pai-crm-backend/.tmp` and `pai-crm-backend/public/uploads`
	so the SQLite file and uploaded files persist on the host.

Git setup suggestions

Initialize a git repo in the `pai-crm` folder and make an initial commit:

```
cd "pai-crm"
git init
git add .
git commit -m "chore: add docker + compose configuration"
```

If you'd like, I can run `git init` and make the first commit for you—just say so.

**Development (recommended)**

For development you usually want hot-reload and to edit files on your host. Add the provided `docker-compose.override.yml` (already in this repo) which:

- Mounts the source directories into containers so changes are reflected immediately.
- Runs Strapi in dev mode (`npm run develop`) and Vite dev server (`npm run dev`) inside containers.
- Uses named `node_modules` volumes to avoid OS/permission conflicts on Windows.

Quick dev start (this will automatically use `docker-compose.override.yml`):

```
cd "pai-crm"
docker compose up --build
```

If you prefer an explicit dev file (for example `docker-compose.dev.yml`) you can run:

```
docker compose -f docker-compose.yml -f docker-compose.override.yml up --build
```

Notes & tips

- Vite dev server is exposed on `5173` in the development override. Open `http://localhost:5173` in your browser.
- Strapi dev runs on `1337` as usual; admin UI will be available once Strapi boots.
- If file-change detection is unreliable on Windows, enable polling in Strapi by setting `CHOKIDAR_USEPOLLING=true` in the `backend` service environment (see the override file comment).
- For the fastest frontend development you can also run `npm run dev` locally on your host (outside Docker) and point its API base to `http://localhost:1337`.

