# Adding a playbook

Playbooks are Markdown files in `src/content/playbooks/`. The filename becomes the URL slug, so `faq-page-for-ai-answers.md` publishes at `/playbooks/faq-page-for-ai-answers`.

Each file needs this frontmatter, then the playbook body:

```md
---
title: Write the FAQ Page AI Keeps Getting Wrong
summary: One or two sentences for the listing card and metadata.
date: 2026-12-29
author: Ryan Law
handle: thinking_slow
affiliation: Ahrefs
sourceUrl: https://x.com/thinking_slow/status/2133154934237360369
---
```

- `title`, `summary`, `date`, `author`, `handle`, and `sourceUrl` are required.
- `affiliation` is optional.
- `date` is `YYYY-MM-DD`. Newest dates sort first.
- `handle` is the original marketer’s X handle, with or without `@`.
- `sourceUrl` is the original X post. The build fails if two playbooks share the same source URL.
- Keep the credit and the original post visible. These pages are curated tactics, not pieces the marketer wrote for this site, and not playbooks from past rooms.

After adding a file, run `npm run build` and `npm run check`.
