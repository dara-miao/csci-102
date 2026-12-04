# CSCI 102 Study Site

A private study desk for USC CSCI 102, Fall 2026. Slides, homework, labs, and past exams, indexed so a search hit opens the page it came from.

[![Open the site](https://img.shields.io/badge/Open_the_site-password_protected-8d1d1d?style=for-the-badge)](https://dara-miao.github.io/csci-102/)

The public site is locked. Nothing in the deployed folder is readable until the password is entered in the browser.

## What's inside

| | |
| --- | --- |
| Roadmap | Units in final-exam order, with the focus topics first |
| Lecture slides | The lecture decks, linked from each unit |
| Homework | Fall 2026 Codio guides and project code |
| Labs | Codio labs by topic, plus midterm and final review labs |
| Past exams | Sample finals first, then earlier papers and solution keys |
| Search | Slide text, exam pages, guides, and `.cpp` files |

## How it works

The site is static. At build time every file is encrypted with **AES-GCM**. The key is derived in the browser with **PBKDF2** when you unlock the page. A service worker then decrypts each request, so search and the PDF viewer keep working. Only that encrypted output is deployed. The lock page is the only HTML GitHub Pages serves in the clear.

## Redeploying

A push to `main` runs the Pages workflow and publishes the encrypted folder.

This environment cannot rerun a workflow or send `workflow_dispatch`. To redeploy without changing files, push an empty commit:

```bash
git commit --allow-empty -m "Redeploy the site."
git push origin main
```
