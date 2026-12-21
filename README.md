# Svoe

A course where students build and publish a personal website with Codex, GitHub Pages and Firebase.
The course itself is the slide site in `index.html` (Ukrainian). Open it in a browser.

## Folders

| Path | What it is | Where it goes on GitHub |
|---|---|---|
| `index.html`, `assets/`, `.github/` | course site | `Svoe-IT-Space/course` |
| `template/` | student starter site | `Svoe-IT-Space/template`, marked as template repository |
| `org-workflows/` | shared checks and publishing | `Svoe-IT-Space/workflows`, public |

The organization is [Svoe-IT-Space](https://github.com/Svoe-IT-Space).

## Organizer setup, once

1. Create the `template` and `workflows` repositories above, both public.
2. Buy the course domain. In organization settings, **Pages**, verify it (TXT record).
3. Course site: in its repository set **Settings, Pages, Source: GitHub Actions** and the course domain.
4. Point the course domain at GitHub. For an apex domain: `A` records for `@` to
   185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, plus
   `CNAME www svoe-it-space.github.io`. Then turn on **Enforce HTTPS**. If the first publish
   failed, run "Publish the course site" again from the Actions tab.
5. Allow members to create public repositories.
6. Approve the Codex / ChatGPT GitHub app for the organization if students use it from the web.

## Per student

1. Invite them to the organization.
2. Add a DNS record: `CNAME  <nickname>  svoe-it-space.github.io`. Do not use a `*` record.
3. Check that they added the subdomain in their repository's Pages settings and turned on
   **Enforce HTTPS**.
4. After the course, if they ask, transfer their repository to their own account.

## SEO

`__SITE_URL__` in the HTML, `robots.txt` and `sitemap.xml` is replaced with the real address during
publishing, so there is nothing to edit when the domain changes (just publish again).

After the first publish, add the domain to
[Google Search Console](https://search.google.com/search-console) and submit `sitemap.xml`.
The preview image is `assets/og.png`.

## Not tested yet

The GitHub workflows, Firebase rules and the student steps have not been run end to end.
Do one dry run with a test student account before the first group.
