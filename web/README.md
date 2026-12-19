# LendLog Web

Offline-first browser edition of LendLog. The web app lives in `web/` and is a dependency-free static PWA.

## Run locally
Open `web/index.html` in a browser. For installability and service-worker offline caching, serve the folder over HTTP (for example `npx serve web`).

## Deploy
Create a static Vercel project with the repository root directory set to `web`. No build command is required; output directory is `.`.

## Features
- Overview, Records, People, Analytics, and Profile & settings
- Create, edit, delete, search, filter and sort lending/borrowing records
- Partial repayments, manual settlement, and reopening a settled record
- Person-level rename, settle all, and delete all
- Monthly totals, settlement rate, largest receivables/payables
- JSON backup export and restore
- Dark/light theme and configurable display currency
- Local browser storage and service-worker caching; no account or backend

Data is stored in the browser's local storage. Clearing browser site data removes the local ledger, so export backups periodically.