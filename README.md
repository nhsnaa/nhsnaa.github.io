# Nurul Hasnaa' — personal site

Static portfolio and project overviews, no build step or dependencies. Open `index.html` and it works.

| File | What it is |
|---|---|
| `index.html` | Portfolio: hero, about, skills, projects, academic, contact |
| `achievements.html` | Achievement log: profile header + filterable timeline |
| `bananaid.html` | BananaID project overview and mobile-screen gallery |
| `ila.html` | ILA project overview and interface gallery |
| `streaming-app.html` | Movie streaming app overview and screenshot gallery |
| `travel-app.html` | Travel booking app overview with embedded Figma design |
| `admin.html` | Editor — type an entry, attach a photo, publish. Not linked from the public nav |
| `data/achievements.js` | All log content: profile, facts, links and entries |
| `styles.css` | Shared theme for the portfolio and public pages |
| `showcase.css` | Styles for project overview pages and image galleries |
| `log.css` | Achievement-log specific styles |
| `admin.html` (inline) | Editor-specific styles |
| `script.js` | Portfolio nav, scroll reveal, active link |
| `log.js` | Renders the log from `data/achievements.js` |
| `assets/showcase/` | Public-ready project screenshots grouped by project; sample records are blurred where needed |
| `assets/bananaID/`, `assets/ILA/` | Source project images, grouped by project |

## Adding an achievement

1. Open `admin.html` (or `https://<site>/admin.html` once published).
2. Fill in date, category, title, description, tags; attach a photo if you have one.
   The photo is resized to roughly 250 KB automatically.
3. **Add entry** → **Preview page** to check it on the log.
4. **Publish** tab → publish, or download `achievements.js` and replace `data/achievements.js`.

Edits stay in this browser's local draft until you publish, so nothing half-finished
goes public.

## Editing the rest of the site

Everything on the portfolio page is plain text inside `index.html` — meta description,
summary paragraph, project cards, and the footer. Colours live at the top of
`styles.css` under `:root`.

## Notes

- Photos are stored inside `data/achievements.js` as data URLs. That keeps the site
  self-contained with no upload server, but it means the file grows with each photo.
  Fine for tens of entries; move to separate image files if it passes a few MB.
- `admin.html` carries `<meta name="robots" content="noindex">` so it stays out of
  search results. It has no password: it only edits your own browser draft until you
  publish with your own token.
