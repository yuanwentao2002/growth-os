# 苑文韬 Growth OS

A clean, Apple-like personal growth system built with Next.js, TypeScript, Tailwind CSS, and the App Router.

It is designed for daily personal use by 苑文韬, with local check-ins, tasks, metrics, reviews, notes, and JSON backup.

## Local Development

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` or `http://127.0.0.1:3000`.

## Main Routes

```text
/              Daily Dashboard
/check-in      Daily check-in and history
/tasks         Lightweight task system
/skills        Growth skill tree
/roadmap       Long-term roadmap
/review        Daily, weekly, and monthly reviews
/stats         Check-in and trend statistics
/notes         Growth log and notes
/data          JSON export, import, and local data reset
/profile       Profile hub inside Growth OS
/public-profile Full public personal profile page
```

## Quality Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Edit Personal Content

Public-facing profile content lives in:

```text
src/data/profile.ts
```

Update that file to change the name, tagline, intro, timeline, skills, projects, notes, roadmap, contact links, and public site URL.

Daily check-ins and tasks are not written into the codebase. They are stored only in the browser's local storage under the Growth OS data key.
The current default dataset starts from zero progress: no check-ins, no tasks, skill levels at 0, and roadmap progress at 0%.

## Hero Image

The generated hero image is stored at:

```text
public/images/hero-growth.png
```

Replace it with another image using the same filename, or update the image path in `src/data/profile.ts`.

## Deploy on Vercel

1. Push this project to GitHub.
2. Import the repository in Vercel.
3. Keep the default Next.js settings.
4. Deploy.

No private workplace, city, phone number, address, ID number, medical history, or family details are included.
