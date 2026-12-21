# Svoe: personal website course

A course where students build and publish a personal website with Codex, GitHub Pages and Firebase.
The course itself is the slide site in `index.html` (Ukrainian), published at
https://svoeit.space/course-personal-website/

## Repositories

| Repository | What it is |
|---|---|
| [course-personal-website](https://github.com/svoe-it-space/course-personal-website) | this course |
| [template-personal-website](https://github.com/svoe-it-space/template-personal-website) | starter site students copy, as many times as they like |
| [workflows](https://github.com/svoe-it-space/workflows) | shared checks and publishing for every site |
| [svoe-it-space.github.io](https://github.com/svoe-it-space/svoe-it-space.github.io) | home page at svoeit.space, lists the courses |

A new course is one more `course-...` repository plus a link on the home page.

## Organizer setup

- DNS (done): `CNAME @` and `CNAME *` point to `svoe-it-space.github.io`.
- **Verify the domain**: organization Settings, Pages, Add a domain, then add the TXT record. With a
  `*` DNS record this is what stops other GitHub users from claiming `anything.svoeit.space`.
- Invite each student to the organization. Keep them in it so they can create more sites.
- Keep the base repository permission at **Read**, so members cannot change each other's sites or
  the shared workflows.
- Approve the Codex / ChatGPT GitHub app if students use Codex from the web.

No per-student DNS work is needed. Any member can take any free subdomain, first come, first served.

## SEO

`__SITE_URL__` in the HTML, `robots.txt` and `sitemap.xml` is replaced with the real address during
publishing, so there is nothing to edit when the domain changes (just publish again).

After the first publish, add the domain to
[Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.
The preview image is `assets/og.png`.

## Not tested yet

The GitHub workflows, Firebase rules and the student steps have not been run end to end.
Do one dry run with a test student account before the first group.
