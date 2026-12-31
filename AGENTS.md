# AGENTS.md

Instructions for AI agents working on this project page, which `README.md` describes.

## 🌐 Project Overview

This public repository is the page of one published paper, a static site in one file, `index.html`, with its styles, scripts, pictures, and PDF files under `static/`.
It has no build and no dependency to install.

- GitHub Pages serves the root of `main` at https://lotfielhafi.github.io/FACA-Survey/, so a push to `main` publishes at once.
- The page follows the Academic Project Page Template, at https://github.com/eliahuhorwitz/Academic-project-page-template, and keeps its unused sections as HTML comments.
- The video under `static/videos/` weighs almost 100 MB, close to the size limit of a file on GitHub, so never add a larger one.

## 🛡️ Content Rules

- Keep the title, the authors and their order, the abstract, the figures, and the citation as the paper published them, at https://doi.org/10.1109/ARSO64737.2025.11124957.
- Never change a result or a number of the page without the owner giving its source.
- Never add a picture of a person, or data about the people who answered the survey.
- Keep the credit of the template and the license of the site in the footer and in `README.md`.

## 🧪 Checking Commands

- Preview the page with `python3 -m http.server 8000`, then open http://localhost:8000.
- Check the page at the widths of a phone and of a desktop, and check that every changed link opens.

## 🤝 Working Rules

- Ask the owner before every `git add`, `git commit`, `git push`, `git merge`, `git rebase`, `git reset`, and branch deletion, and show the diff first.
- Treat a permission as given for one change only, and leave every other change in the working tree for the owner to review.
- Write a commit message as a Conventional Commit, at https://www.conventionalcommits.org/en/v1.0.0/, in the form `type(scope): description`, as the history does, such as `feat: update content with final publication info`.
- Close a commit written by an agent with `Co-authored-by: <agent and model> <noreply address>` after a blank line, while the owner stays the author.
- Never delete `main` or `dev`, the two permanent and protected branches.
- Work on `dev`, the principal working branch, and start a branch from the latest `dev` of the remote only for unattended work or when the owner asks for one, named `<type>/<description>` with a description that opens with an imperative verb, such as `fix/update-readme-links`.
- Leave every push to the owner, and never push to `main` directly, since `main` is the default branch, holds the published page, and receives `dev` only when the owner asks.
- Never put a secret, such as a token, a password, or an API key, in a tracked file, a commit message, or a log.
- Change only what was asked, match the style of the file, and never reformat a line that the change does not touch.
- Keep every working file, such as a script, a download, a log, or a draft, in the folder `_tmp/` at the root of the repository, which Git ignores, and never in `/tmp`, in another folder outside the repository, or in the scratch folder that an agent proposes, since a restart of the computer can erase them.
- Empty `_tmp/` once its content has served, and move out first whatever is worth keeping.
- Write documentation and comments in US English, with one sentence per line, code in backticks, and no em dash, en dash, or semicolon in prose.
- Keep `README.md` true to what the repository holds today, and say plainly what was not checked.
