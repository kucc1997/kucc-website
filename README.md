<div align="center">
  <img src="public/kucc-logo.svg" alt="KUCC Logo" width="120" />
  <h1>Kathmandu University Computer Club (KUCC)</h1>
  <p>
    Official website of KUCC — a non-profit, independent student club formed by the Department of Computer Science and Engineering (DoCSE) in 1997 (KU's first registered club, <code>001/1997</code>).
  </p>
  <p>
    <a href="#-quick-start">Quick Start</a> ·
    <a href="#-how-to-update-the-website">How to Update</a> ·
    <a href="#-project-structure">Project Structure</a> ·
    <a href="#-contributing">Contributing</a>
  </p>
</div>

---

## 🛠 Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS + CSS custom properties (`src/app/theme.css`)
- **Icons:** Lucide React
- **Package Manager:** `pnpm`

---

## 🚀 Quick Start

```bash
git clone https://github.com/kucc1997/kucc-website.git
cd kucc-website
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
pnpm build
pnpm start
```

---

## 📖 How to Update the Website

Everything you need to update year-to-year is listed below — no digging through components required.

### 1. Update the Team & President's Message

All years (`2025`, `2026`, `2027`, ...) live in **one single file**:

```text
public/team/team.json
```

#### Step 1: Add the member's photo
Save a portrait photo inside `public/people/` (prefer `.webp` for fast loading):

```text
public/
└── people/
    └── jane-doe.webp    <-- referenced as "/people/jane-doe.webp"
```

| Example Portrait (`public/people/`) | Recommended Guidelines |
| :---: | :--- |
| <img src="public/people/mimansh-pokharel.webp" alt="Example portrait" width="110" /> | • Format: `.webp` (best) or `.jpg`/`.png`<br>• Aspect ratio: **4:5 portrait** (face near the top)<br>• File size: keep under **200 KB** if possible<br>• Filename: lowercase with hyphens (e.g. `jane-doe.webp`) |

#### Step 2: Edit `public/team/team.json`
Add a new year object at the top (the site automatically picks the **highest year** as the current board and shows its President on the homepage):

```json
{
  "2028": {
    "executive": [
      {
        "name": "Jane Doe",
        "position": "President",
        "photo": "/people/jane-doe.webp",
        "linkedin": "https://www.linkedin.com/in/janedoe/",
        "mail": "jane@example.com",
        "message": "Welcome to KUCC! Short, warm message shown on the homepage."
      },
      {
        "name": "John Smith",
        "position": "Vice President",
        "photo": "/people/john-smith.webp",
        "linkedin": "https://www.linkedin.com/in/johnsmith/",
        "mail": "john@example.com"
      }
    ],
    "advisory": [
      {
        "name": "Faculty Advisor Name",
        "position": "Lecturer, DoCSE",
        "photo": "/people/advisor.webp",
        "linkedin": "",
        "mail": "advisor@ku.edu.np"
      }
    ]
  }
}
```

- **Who shows on the homepage "Message from our President"?**
  `src/app/president-section.tsx` automatically picks the entry in the newest year whose `position` includes `President` (ignoring `Vice President`) and displays its `photo`, `name`, and `message`.
- **Where is `team.json` used?**
  - `src/lib/loadTeam.ts` → powers `/team` (Executive Committee & Advisory Board tabs)
  - `src/app/president-section.tsx` → powers the homepage President section
  - `src/components/PeopleGrid.tsx` → includes photos in the scrolling KUCC logo mosaic

---

### 2. Update the "Join KUCC" Page

Right now, `/join` redirects directly to the club's Google Form inside `src/app/join/page.tsx`:

```ts
import { redirect } from 'next/navigation'

export default function JoinPage() {
  redirect('https://forms.gle/Y5vHobrCDVx2fPMaA')
}
```

- **To change the Google Form link:** update the URL in `src/app/join/page.tsx`.
- **To switch back to the built-in form:** the original interactive form is preserved in `src/app/join/components/JoinForm.tsx`. Just return `<JoinForm />` from `src/app/join/page.tsx` once your `/api/join` backend endpoint is ready.

---

### 3. Update Events & Projects

Both pages currently show a **Coming Soon** placeholder while content is being prepared:

| Page | File | Route (lowercase!) |
| :--- | :--- | :--- |
| Events | `src/app/events/page.tsx` | `/events` |
| Projects | `src/app/projects/page.tsx` | `/projects` |

> **Important:** Always keep route folder names under `src/app/` **lowercase** (e.g. `projects`, not `Projects`). Linux hosting is case-sensitive, so mismatched casing causes `404` errors.

- The full gallery component is still kept in `src/app/events/[slug]/page.tsx` and `src/app/events/components/EventGallery.tsx`.
- The full project board components are still kept in `src/app/projects/components/` and `src/data/projects-config.ts`.

---

### 4. Add a New Publication (IT Express)

1. Drop the PDF inside `public/docs/` (e.g. `public/docs/IT-EXPRESS-2026.pdf`).
2. Add an entry to `publications.links` in `src/data/hero.tsx`.
3. Add a matching entry in `src/data/preview-links.ts` (previews load **on hover only**, so adding large PDFs won't slow down initial page loads).

---

### 5. Update Communities, Programs & Social Links

| What | File to Edit |
| :--- | :--- |
| Social media icons & links (Navbar + Footer) | `src/data/socials.tsx` |
| Communities content (KUOSC, AI, Web, etc.) | `src/data/communityContent.tsx` |
| Sub-programs & hover links | `src/app/Programs.tsx` |
| Website logo assets | `public/kucc-logo.svg` (preferred), `public/logos/` |

---

### 6. Theme, Fonts & Loading Screen

- **Colors, spacing & typography:** edit `src/app/theme.css` (`:root` for light mode, `.dark` for dark mode).
- **Fonts:** Aileron `.otf` files live in `public/fonts/` and are preloaded in `src/app/layout.tsx`.
- **Site Loader:** `src/components/SiteLoader.tsx` displays `/kucc-logo.svg` with a real-readiness progress bar once per tab session (and automatically skips for `prefers-reduced-motion`).

---

## 📁 Project Structure

```text
kucc-website/
├── public/
│   ├── docs/              # IT Express & Bidhan PDFs
│   ├── fonts/             # Aileron web fonts
│   ├── logos/             # Program & community logos
│   ├── people/            # Optimized member portraits (.webp)
│   ├── team/
│   │   └── team.json      # Single source of truth for all boards & president message
│   └── kucc-logo.svg      # Main KUCC vector logo
├── src/
│   ├── app/
│   │   ├── events/        # /events (Coming Soon) & event detail pages
│   │   ├── join/          # /join (Google Form redirect) & preserved JoinForm.tsx
│   │   ├── projects/      # /projects (Coming Soon) & preserved board components
│   │   ├── publications/  # /publications
│   │   ├── team/          # /team
│   │   ├── layout.tsx     # Root layout, preloads, SiteLoader, NavBar, Footer
│   │   ├── page.tsx       # Homepage
│   │   ├── president-section.tsx
│   │   └── theme.css      # Design tokens & utility classes
│   ├── components/
│   │   ├── HoverPreview.tsx   # On-demand hover previews
│   │   ├── PeopleGrid.tsx     # Scrolling member photo mosaic
│   │   ├── SiteLoader.tsx     # KUCC logo loader with progress bar
│   │   ├── Navbar/
│   │   └── Footer/
│   ├── data/              # Static data (socials, hero, communities, previews)
│   └── lib/               # Loaders (loadTeam.ts, loadEvents.ts, kuosc.ts)
└── next.config.mjs        # AVIF/WebP image optimization & caching headers
```

---

## ⚡ Performance Notes

- **On-demand previews:** PDFs and external iframes in `HoverPreview.tsx` only mount when hovered (no heavy background downloads on page load).
- **Optimized images:** `next.config.mjs` serves `AVIF`/`WebP` with 30-day cache TTL and immutable `Cache-Control` headers for `/fonts`, `/people`, `/logos`, and `/assets`.
- **Preloaded critical assets:** `kucc-logo.svg` and Aileron fonts are preloaded in `src/app/layout.tsx`.
- **When adding new images:** convert portraits to `.webp` and avoid uploading raw multi-megabyte files into `public/people/`.

---

## 🤝 Contributing

1. [Report a bug or request a feature](https://github.com/kucc1997/kucc-website/issues).
2. Fork the repository and create a new branch:
   ```bash
   git checkout -b fix/short-description
   ```
3. Make your changes and test with:
   ```bash
   pnpm build
   ```
4. Commit, push, and open a pull request.

---

## License

KUCC Website is **BSD 3-Clause** licensed. See [LICENSE](LICENSE) for details.
