# ADHD Foundation Australia Demo Site

This is a fast MVP for an integrated public + member experience:

- Public information architecture (ADHD info, services, resources, events, get involved)
- Unified member entry point (demo sign-in) in the same site
- Accessible-first foundations (skip link, semantic landmarks, keyboard focus, mobile-first)
- Ready to run locally and deploy quickly to Azure

## Run locally

```bash
npm install
npm run dev
```

Build + local production preview:

```bash
npm run build
npm start
```

## Deploy option 1: Azure Static Website (Storage)

1. Build the app:

```bash
npm run build
```

2. Enable static website hosting on your Azure Storage account.
3. Set:
   - Index document: `index.html`
   - Error document path: `index.html`
4. Upload the contents of `dist/` to the `$web` container.

Example with Azure CLI:

```bash
az storage blob upload-batch \
  --account-name <storage-account-name> \
  --auth-mode login \
  -s dist \
  -d '$web' \
  --overwrite
```

## Deploy option 2: Azure App Service (Node)

This repo includes a `start` script that serves `dist/` on port `8080`.

1. Push this repo to GitHub.
2. Create an Azure Web App (Linux, Node 20+).
3. Configure deployment from your repo (Deployment Center).
4. App Service/Oryx will run install + build and start with:

```bash
npm start
```

If needed, set startup command explicitly to:

```bash
npm start
```

## Demo notes

- Member sign-in is intentionally demo-only and uses browser localStorage.
- Use any email/password to sign in during demos.
- Sign out from the member dashboard to reset the experience.
