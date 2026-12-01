# Lin website

Static site (no build step): landing `index.html`, `privacy/`, `terms/`, `support/`.
The app links to `https://lingbo.chat/privacy` and `/terms` — keep these paths.

## Deploy on GitHub Pages
1. Create a repo (e.g. `lin-website`) and push the contents of this folder to `main`.
2. Repo → Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)`.
3. Custom domain: enter the domain (e.g. `lingbo.chat`) → GitHub creates a `CNAME` file.
4. At the domain registrar add DNS records:
   - apex `lingbo.chat`: four `A` records → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - `www`: `CNAME` → `<github-username>.github.io`
5. Back in Settings → Pages tick **Enforce HTTPS** once the certificate is issued.

## Before publishing
- Support e-mail everywhere is `support@lingbo.chat` — create that mailbox (or change it: `grep -rl support@lingbo.chat .`).
- If the domain is not `lingbo.chat`, replace it in `privacy/index.html` and in the app (`LinSignInScreen.swift`, `AppFlavor.inviteURL`).
