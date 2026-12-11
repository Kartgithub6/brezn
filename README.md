# Brezn Deutsch 🥨🍺

**Free daily German, A1 to B2.** Every day: short grammar lessons with scored exercises, a vocabulary set, Anki-style flashcards, a spoken role-play, a writing task and optional listening. Unit tests after every few lessons, a big test after each level (score 80% and you skip it), and exam training in telc/Goethe format.

Live: **https://kartgithub6.github.io/brezn/**

## What's inside

| | |
| --- | --- |
| Days | 1–52: A1, A2, B1 and B2 (aimed at telc Deutsch B2 and the Deutsch-Test für den Beruf B2), ending with four exam-training days |
| Grammar | 101 lessons, 49 tests — all written for this app. B1/B2 explanations in English or simple German |
| Vocabulary | 46 sets with a work and engineering focus; spaced-repetition flashcards |
| Speaking | 75 role-plays — everyday life (doctor, pharmacy, checkout, restaurant …), work, job interviews and all oral exam parts — each with a conversation to listen to first |
| Listening | exam-style tasks read aloud by the browser, transcript after you answer |
| Exam | telc training area (A1, A2, B1, telc B2, DTB B2) open without locks: original tasks in exam format, timed mock exams, links to the official free model tests and a score tracker |
| Learning tools | placement test, Fehlertrainer (your mistakes come back until right twice), 19 milestones |
| App | install on a phone's home screen; works offline |
| Accounts | optional email login, synced progress, admin class view, error reports |

## Books

Lessons follow the chapter order of **Grammatik aktiv A1–B1** (Cornelsen); B2 topics follow **Die Gelbe** (Dreyer/Schmitt, Hueber). Each lesson names the matching page so you can practise in your own copy. **The app contains no text or exercises from these books, or from telc, Goethe, DW or any other source** — everything was written for it.

## Run it locally

Open `index.html` in a browser, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Accounts (Supabase)

Login is optional. Without it, progress is saved in the browser. To enable it:

1. Create a Supabase project, turn off **Confirm email** (Authentication → Sign In / Providers → Email), and set the **Site URL** to your GitHub Pages address.
2. Run `supabase/setup.sql` in the SQL Editor.
3. Put the **Project URL** and the **publishable (anon) key** into `config.js`. That key is public by design; row-level security makes sure everyone sees only their own progress. Never put the secret / service_role key in this repo.
4. Make yourself admin after you have signed up once:
   ```sql
   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
   ```
   Then **Konto → Klasse ansehen** shows everyone's progress.

## Before every upload

Run `python3 tools/gen-sw.py` so phones pick up the new files. It rewrites `sw.js` with a new version number.

## Impressum and Datenschutz

Fill in `impressum` (street, city, email) and `supabaseRegion` in `config.js` before sharing the site publicly. The pages are at `#impressum` and `#datenschutz`. They are a careful starting point, not legal advice.

## Add content

- Lessons: `data/a1.js`, `data/a2.js`, `data/b1.js` · tests in the same files · exam sections: `data/exam.js`
- Vocabulary: `data/vocab.js` · speaking scenes: `data/speak.js` · day plan: `data/course.js`

```js
mc('Wir ___ in München.', ['wohnen', 'wohnt', 'wohnst'], 0, 'why')        // multiple choice
gap('Du ___ heute lange. (arbeiten)', 'arbeitest', 'why')                  // one answer per ___; "a/b" = alternatives
ord('Wir testen heute den Motor.', 'why', ['Heute testen wir den Motor'])  // word order
wr('Auf Deutsch: She works in Munich.', 'Sie arbeitet in München||…')      // free answer; "||" = accepted answers
txt('Title', 'A reading passage shown inside a test')                     // not scored
```

In lesson text, `[[Strom|electricity|der Strom]]` makes a highlighted word learners can tap, hear and save.

## Credits

Exam formats: telc gGmbH and Goethe-Institut (their free model tests are linked in the app). Listening links: DW Learn German and the VHS-Lernportal. Login: [supabase-js](https://github.com/supabase/supabase-js) (MIT, bundled in `vendor/`). Fonts: Atkinson Hyperlegible and Baloo 2 (SIL Open Font License, in `fonts/`).

© 2026 Karthik Murugesan
