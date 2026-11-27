# Open Certify

Free, structured tech certifications. Learn, practice in the browser, and earn a certificate for the lessons you finish.

Built with Next.js (App Router), React, Tailwind CSS v4, and CSS modules.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Create `.env.local` from `.env.example` and fill in your MongoDB connection (see Database below).

## Folder structure

```
app/                  Pages only. Each folder is a route.
  api/contact/        Contact form endpoint
  certifications/     List, course page, module page, lesson (theory and lab), certificate
  dashboard/ search/ faq/ privacy/ terms/ login/ register/ about/ contact/
components/
  certification/      Course page and certificate views
  dashboard/          Dashboard view
  editor/             Code editor (Monaco) and the in-browser runners
  forms/              Contact and sign-in forms
  home/               Homepage styles
  layout/             Header, Footer, Sidebar, mobile lesson menu, containers
  learning/           Cards and blocks used inside lessons
  lesson/             Lesson content, quiz, lab view, sidebar
  module/             Module page view
  search/             Search view
  svg/                Every self-made SVG (icons, logo, illustrations)
  ui/                 Button, Card, Badge, Tabs, Reveal, ThemeToggle, VideoPlayer
data/certifications/  Course files used by the seed script. Python has one file per module.
features/progress/    Lesson progress (saved in the browser)
lib/                  mongodb.ts (connection), content.ts (reads courses), lesson lookup, search index, video links, theme config
scripts/              seed.mjs (copies data/ into the database), db-stats.mjs
styles/               theme.css (colors per theme) and glass.css (glass look and background glow)
types/                Shared TypeScript types
archive/              Unused code kept for later. Safe to delete.
```

## Database

Course content lives in MongoDB:

- `certifications`: one document per certification.
- `modules`: one document per module. It holds a small list of its lessons and labs (`items`), so menus and lists never load the lessons.
- `lessons`: one document per lesson (or per part of a long lesson). Loaded only when that lesson is opened.
- `labs`: one document per lab (mini project). Loaded only when that lab is opened.

Setup:

1. Put `MONGODB_URI` and `MONGODB_DB` in `.env.local`. Add the same two values in Vercel under
   Project Settings, Environment Variables.
2. Copy the course files into the database: `npm run seed`
   (add `-- --dry` to only check the files and see the order of lessons and labs).
3. `npm run db:stats` shows how much space each collection uses and which documents are the biggest.

The files in `data/` are the source the seed script copies from. Running the seed again overwrites the
database with the files. Pages are cached for 60 seconds.

## Lessons, parts, and labs

- A lesson with more than 3 theory sections is split into parts by the seed script
  (`variables-types-object-model` becomes `...-part-1` and `...-part-2`). A question can say which part it belongs to
  with `part: 1`, and without it the questions are spread evenly.
- A lab is a mini project. It is not part of a lesson. Add it to the module's `labs` list and set `afterLesson` to
  the slug of the lesson it should come after. Its slug must start with `lab-`.
- A lesson is complete only when every quiz question is answered correctly. Answers are checked on the server and are
  never sent to the browser. A lab is complete only when every test passes. Question types: `multiple-choice`
  (the answer is the exact option text), `short-answer` and `code-output` (the answer, plus any `acceptedAnswers`).

## Adding a lesson video

Add a YouTube link to the lesson in its module file under `data/certifications/`:

```ts
videoUrl: "https://www.youtube.com/watch?v=VIDEO_ID",
```

The lesson page shows a thumbnail and loads the player only when it is clicked.

## Look and feel

Colors for the three themes (light, dark, midnight) live in `styles/theme.css`. The glass surfaces, the
background glow, and the fallbacks for browsers or settings without blur live in `styles/glass.css`.
Use the `glass`, `glass-strong`, and `glass-bar` classes for new surfaces.
