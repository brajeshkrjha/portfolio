# Portfolio

Next.js site in `frontend/`, FastAPI contact API in `backend/`.

## Run it

```powershell
npm --prefix frontend run dev
```

```powershell
backend\.venv\Scripts\python.exe -m uvicorn main:app --app-dir backend --reload --port 8000
```

The site is at http://localhost:3000. It forwards `/api/*` to FastAPI.

## Edit the content

Everything you read on the site comes from `frontend/src/content/`:

| File | Holds |
|---|---|
| `site.ts` | Name, headline, links, email, resume, photos |
| `about.ts` | The story and the XML record |
| `experience.ts` | Organizations and roles |
| `skills.ts` | Technologies and what each is used for |
| `projects.ts` | Case studies, their diagrams, web projects |
| `architecture.ts` | The three architecture patterns |
| `cloud.ts` | The AWS section |
| `achievements.ts` | Certifications, courses, milestones |

A new entry in `projects.ts` shows on the work page and gets its own page. The first project in the list leads the home and work pages.

The home page shows only the tools marked `core: true` in `skills.ts`. The stack page shows all of them.

| Page | Holds |
|---|---|
| `/` | Featured project, experience, about, main tools, certifications, contact |
| `/work` | Every project |
| `/work/<slug>` | One case study |
| `/stack` | Every tool |
| `/architecture` | Pipeline patterns and cloud |

**Images.** Save the file under `frontend/public/assets/` at the path shown in the empty slot, then set `src`, for example `src: "/assets/profile/portrait.png"`.

**Diagrams.** Each step has `x` and `y` in percent. Use two rows (about `y: 28` and `y: 76`), because narrow screens swap the axes.

**Missing details.** Set `showPlaceholders` to `true` in `site.ts` while editing to see "To add" notes and empty image slots. Keep it `false` on the live site.

## Put it live on Vercel

In the Vercel project settings, set **Root Directory** to `frontend`. Every push to `main` then deploys the site.

The backend is optional. Without `BACKEND_URL`, the contact form opens the visitor's email app with the message filled in.

## Settings

Copy `frontend/.env.example` to `frontend/.env.local`, and `backend/.env.example` to `backend/.env`.

- `NEXT_PUBLIC_SITE_URL` sets the address in metadata and the sitemap. It defaults to `https://brajeshjha.vercel.app`.
- The SMTP settings email you each contact message. Start uvicorn with `--env-file backend/.env` to use them. Without them, messages are only saved to `backend/data/messages.jsonl`, so set them up on any host that wipes its disk.

## Check it

```powershell
npm --prefix frontend run lint
npm --prefix frontend run build
```

```powershell
cd backend; .venv\Scripts\python.exe -m pytest
```
