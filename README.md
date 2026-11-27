# CodeSprout

A **demo** programming academy: course catalog, enrollment, student campus and registrar's office, in English and
Spanish. **[Visit the site](https://codesprout-academy.vercel.app/en)**

> The institution, teachers, fees, grades and certificates are fictional. Nothing is charged.

![CodeSprout home page](docs/home.jpg)

## How it works

There is no server and no database. The catalog lives in the code, and everything a visitor does (enrollments, seats,
progress, announcements) is stored in their own browser: nobody sees or changes anyone else's data.

Sign in is simulated: one button to enter as a **student** or as an **administrator**.

### The student's journey

1. Pick a course in the **catalog**, with search and filters by school and level.
2. Add it to your enrollment and confirm. The seat is taken and you get a printable **proof of enrollment**.
3. Study from **My campus**: progress, next lesson, achievements, weekly schedule, transcript and payments.
4. Finish every lesson to get the **certificate**, in landscape and ready to print.

If a course runs out of seats, anyone can add more from the same notice, so the demo never gets stuck.

![Course catalog](docs/catalog.jpg)
![Student campus](docs/campus.jpg)
![Certificate of completion](docs/certificate.jpg)

### The registrar's office

- Revenue per month, enrollments per school, occupancy per course and low-seat alerts.
- Editing the fee, seats and visibility of each course.
- Enrollments with search, cancellation and CSV export.
- Students, faculty, and announcements that show up in the ribbon at the top of the site.

**"Load sample enrollments"** fills the dashboard with fictional data.

![Registrar's dashboard](docs/registrar.jpg)

## From DevBoost to CodeSprout

DevBoost was my first React project: a course store built to learn the framework. Years later I rebuilt it from
scratch with the practices I use today, and it got a new name and identity.

| | DevBoost | CodeSprout |
|---|---|---|
| Idea | A course store | An academy: schools, curriculum, prerequisites, campus |
| Brand | DevBoost | Green, a sprout on a crest, "learn by doing" |
| Foundation | Create React App, JavaScript | Next.js 15 (App Router), React 19, TypeScript |
| Styling | SASS and Material UI | Tailwind CSS and [Blossom UI](https://blossomui.vercel.app/), my own library |
| Data | Firebase, written from the browser without authentication | Each visitor's own browser |
| Languages | English | English and Spanish |
| Theme | Dark | Light, dark or system |

The previous version is kept in the [`devboost-legacy`](../../tree/devboost-legacy) branch.

## Details

- Static pages, one per language and course.
- Optimistic navigation: the menu responds at once and data screens show a skeleton shaped like their content. The
  wait on those screens is **simulated** (600 ms), since there is no server.
- Designed for phones, with keyboard and screen reader users in mind, and it respects "reduce motion".

## Running it

Requires Node 22.

```bash
npm install
npm run dev
```

| Folder | Contents |
|---|---|
| `src/app/[lang]` | Routes |
| `src/components` | Screens and their parts |
| `src/lib` | Catalog, copy, demo state, theme and navigation |
