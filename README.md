# Primus Contractor OS

Operator workflow system for commercial contractor change orders, structured intake, task routing, and human-approved execution.

Primus Contractor OS converts field notes into draft change orders with AI assistance and human-in-the-loop governance. The portfolio story is controlled automation: agents draft and route work, humans approve, and the system logs decisions before delivery artifacts are created.

## What This Demonstrates

- Field-note intake into structured change-order drafts.
- Human approval gates before customer-facing output.
- Audit-friendly workflow records for approvals and job context.
- Role-aware contractor operations UI.
- Operator automation for a real business workflow without claiming full autonomy.

## What This Does Not Claim

- It does not auto-approve change orders.
- It does not replace legal, accounting, or contract review.
- It does not include production customer data, private logs, runtime databases, or secrets.
- It is not a compliance-certified construction management system.

## Control Pattern

`FIELD NOTE -> DRAFT -> VALIDATE -> APPROVE -> PDF -> LOG`

AI assists with drafting. Operators remain responsible for review, approval, and final submission.

## Quick Start

```bash
npm install
cp .env.example .env.local
npm run dev
```

Use local development data only. Do not commit real `.env.local` values, customer records, job documents, or generated PDFs.

## Tech Stack

| Layer | Technology |
| --- | --- |
| Frontend | Next.js, TypeScript, Tailwind CSS |
| Backend | Next.js API Routes |
| Database | Prisma ORM and PostgreSQL/Supabase |
| Auth | Auth.js / credentials provider |
| AI Logic | MCP bridge |
| PDF Engine | pdf-lib |

## Public/Private Boundary

Safe public content includes architecture, UI patterns, synthetic examples, and governance language. Keep private: credentials, environment values, customer/job records, approval journals, PDFs, production logs, and live database snapshots.

## Topic Recommendations

`workflow-automation`, `human-in-the-loop`, `approval-gates`, `operator-tools`, `auditability`, `contractor-software`, `public-safe-demo`
