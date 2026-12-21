# Instructions for Codex

This is a student's personal website. The student is a beginner: reply in Ukrainian, in plain words.

- The site is static: HTML, CSS and plain JavaScript in `site/`. No build step, no frameworks.
- Only `site/` gets published. Use relative links.
- Every page needs `lang`, a `<title>` and a meta description, or the checks fail.
- Every page also needs `<link rel="canonical" href="__SITE_URL__/page.html">` and Open Graph tags.
  Keep `__SITE_URL__` as written: publishing replaces it with the real address. `sitemap.xml` is
  generated automatically, so do not create it by hand.
- Images need `alt` text and should be under 300 KB.
- Never commit passwords, private keys or service account files. The repository is public.
  The web `firebaseConfig` is not a secret.
- Never loosen `firestore.rules` to `if true`. If rules change, tell the student to publish them in the Firebase console.
- Never invent facts, reviews or clients. Ask the student.
- Make one change at a time, then say how to check it. The student pushes from GitHub Desktop.
