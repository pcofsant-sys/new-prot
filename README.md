# CFO Desk — Free local starter

A no-cost-to-run local prototype for an Indian D2C monthly CFO advisory workflow.

## What is included
- Next.js + TypeScript application.
- Three synthetic D2C demo clients.
- Deterministic calculations for revenue, gross margin, contribution margin, EBITDA, cash and a clearly labelled illustrative runway.
- Rule-based alerts for unmapped ledgers, margin and runway thresholds, and overdue receivables.
- Source ledger table.
- CSV import template and browser-session CSV import.
- Data-quality screen that explicitly marks unsupported checks as missing/not testable.
- Ledger mapping visibility.
- Vitest formula tests.

## What is NOT production-ready
This is a local demonstration, not a secure multi-tenant production system. It has no login, 2FA, PostgreSQL persistence, RLS, server-side file processing, audit log, encrypted secrets, production forecast engine, Zoho OAuth, Tally connector, news provider, AI commentary or PDF approval workflow. Do not upload real client financial data.

The CSV importer currently replaces the selected demo client's rows in browser memory only. It does not persist uploads to a server or disk.

## Run locally (no paid service required)
Requirements: Node.js 20 LTS or later and npm.

```bash
npm install
npm test
npm run dev
```

Open http://localhost:3000.

To create a production build:
```bash
npm run build
```

## CSV format
Use `templates/ledger-upload-template.csv`. Required columns:
- `date` — ISO date, YYYY-MM-DD
- `ledger` — source ledger name
- `group` — reporting group; use `UNMAPPED` if unknown
- `type` — revenue, cogs, variable, opex, cash, receivable or payable
- `amount` — positive INR amount
- `status` — actual, overdue, etc.
- `party` — optional counterparty

## Calculation definitions in this demo
- Gross profit = revenue - COGS
- Gross margin = gross profit / revenue × 100
- Contribution profit = gross profit - variable costs
- Contribution margin = contribution profit / revenue × 100
- EBITDA (simplified demo basis) = revenue - COGS - variable costs - operating expenses
- Runway (illustrative only) = cash / (max(0, operating expenses + variable costs - 5% of revenue) / 30)

These demo definitions are not suitable for statutory reporting without client-specific accounting policies and mappings. DSO, DPO, inventory days and fully reconciled cash runway are deliberately not fabricated.

## Security and deployment before real use
Before handling real data, implement and independently test:
1. Authentication, mandatory TOTP 2FA, session revocation.
2. PostgreSQL with tenant keys and enforced Row-Level Security.
3. Server-side upload validation, malware scanning and private object storage.
4. Append-only audit trail and client deletion workflow.
5. Encrypted OAuth credentials using a managed KMS.
6. Per-tenant authorisation tests and penetration/security review.
7. Backups, restore drills, monitoring and incident response.

No external API keys are needed for this local starter. Never add secrets to `NEXT_PUBLIC_*` variables.


## Free static hosting on Cloudflare Pages (demo only)
This project is configured for Next.js static export. It has no server API or persistent database.
1. Push the extracted project files to a GitHub repository (keep it private if you prefer).
2. In Cloudflare Dashboard, open Workers & Pages > Create application > Pages > Import an existing Git repository.
3. Select the repository.
4. Build settings: Framework preset `Next.js (Static HTML Export)`, build command `npx next build`, build output directory `out`.
5. Save and deploy. Cloudflare provides a `*.pages.dev` URL.
6. New commits to `main` trigger redeployment.

Do not upload real client records: this is an unauthenticated demo-only static app. Browser CSV imports are not persisted to a server and are not shared across devices.
