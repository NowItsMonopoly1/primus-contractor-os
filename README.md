# Primus Contractor OS

**AI-Powered Change Order Management for Commercial Electricians**

---

## What It Does

Primus Contractor OS converts **field notes** into **billable change orders** with AI assistance and human-in-the-loop governance.

```
Field Notes → MCP AI → Change Order Draft → Human Approval → GC-Ready PDF
```

### Key Features

- Draft-Only AI: MCP generates proposals, never auto-approves
- Full Audit Trail: Every approval logged with metadata (userId, jobId, companyId)
- Multi-User/Company: Role-based access with company and job isolation
- GC-Ready PDFs: Professional change order documents with pdf-lib
- Governance First: No automation without explicit human approval

---

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL database (local or Supabase)
- Git

### Installation

```bash
# Clone repository
git clone https://github.com/your-username/primus-contractor-os.git
cd primus-contractor-os

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local with your DATABASE_URL and AUTH_SECRET

# Run database migrations
npx prisma migrate dev
npx prisma generate

# Start development servers
npm run dev              # Next.js on :3000
cd ../MCP && node http-bridge.js  # MCP on :8080
```

### First-Time Setup

1. Visit http://localhost:3000/register
2. Create account
3. Complete company setup (/company/setup)
4. Complete job setup (/job/setup)
5. Start creating change orders (/contractors)

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 15 (App Router) + TypeScript + Tailwind CSS |
| Backend | Next.js API Routes (serverless) |
| Database | Prisma ORM + PostgreSQL (Supabase) |
| Auth | Auth.js (NextAuth) with credentials provider |
| AI Logic | MCP (Model Context Protocol) via HTTP bridge |
| PDF Engine | pdf-lib |
| Deployment | Vercel (app) + Supabase (database) |

---

## Security & Governance

### Safety Mechanisms

1. No Auto-Approval: All AI-generated drafts require explicit human approval
2. Audit Logging: Every approval written to MCP journal with full metadata
3. Session-Based Auth: Secure cookie-based authentication with bcrypt passwords
4. Route Protection: Middleware enforces authentication on /contractors and /job/setup
5. Database Isolation: Users only see data from their companies/jobs

---

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for full deployment guide.

Quick deploy to Vercel + Supabase:

```bash
# 1. Set up Supabase database
# 2. Update Prisma schema provider to "postgresql"
# 3. Run migration: DATABASE_URL="postgresql://..." npx prisma migrate deploy
# 4. Deploy: vercel
# 5. Set environment variables in Vercel dashboard
```

---

## Development

### VS Code Tasks

Press Ctrl+Shift+P → Tasks: Run Task:

- Dev: Start All Servers (Next.js + MCP)
- DB: Generate Prisma Client
- DB: Run Migration (Dev)
- DB: Open Prisma Studio
- Build: Production Build
- MCP: View Journal Logs

---

## Roadmap

### Phase A: Stability (Complete)
- Production build passing
- MCP approval logging
- Database persistence

### Phase B: Deployment (In Progress)
- Deploy to Vercel
- Migrate to Supabase Postgres
- Public domain testing

### Phase C: Business Enablement
- Sales demo environment
- Pricing UI in app
- Terms of Use + Risk disclaimer

### Phase D: Expansion
- AI Daily Logs generator
- Scope Builder (automated SOW)
- Material pricing upcharges
- GC email submission

---

**Built with ❤️ for commercial electricians who need better tools**
