# Grok Code Prompt Templates

## For Clean, Governance-Compliant Patches

These prompts ensure Grok/Copilot generates code that respects Primus Contractor OS governance rules.

---

## General Development Prompts

### 1. Feature Addition

```
Add a new feature to [component/file] that [description].

Requirements:
- Must NOT auto-approve any AI-generated content
- Must log all state changes to MCP journal if applicable
- Must enforce authentication for protected routes
- Must follow existing TypeScript patterns
- Must use Prisma for database operations
- Must include error handling

Governance rules:
- NO automatic PDF generation
- NO automatic email sending
- NO bypassing human approval
- ALL MCP actions must call writeJournal()

Example:
"Add a feature to /contractors that allows filtering change orders by status (DRAFT | APPROVED). Follow existing UI patterns and use Prisma to query the database."
```

### 2. Bug Fix

```
Fix the bug in [file/component] where [description of bug].

Requirements:
- Preserve existing governance checks
- Do NOT remove human approval steps
- Do NOT bypass authentication
- Maintain MCP logging if present
- Add defensive error handling

Example:
"Fix the bug in contractors/page.tsx where the draft modal doesn't close after PDF generation. Ensure MCP approval logging still works."
```

### 3. Database Schema Change

```
Update the Prisma schema to [description].

Requirements:
- Add migration using: npx prisma migrate dev --name [description]
- Update all affected API routes
- Update TypeScript types
- Maintain foreign key relationships
- Do NOT break existing queries

Example:
"Add a 'notes' field to the ChangeOrder model for internal contractor comments. Update the draft creation API to accept this field."
```

---

## MCP-Specific Prompts

### 4. New MCP Tool

```
Create a new MCP tool in ../MCP/tools/ that [description].

Requirements:
- MUST be draft-only (no side effects)
- MUST call writeJournal() for all actions
- MUST include detailed inputSchema
- MUST return structured data
- Do NOT call external APIs automatically
- Do NOT modify database directly

Template:
export const tool_name = {
  description: "Draft-only tool for [purpose]",
  inputSchema: { ... },
  async execute(params) {
    writeJournal({ phase: "draft", action: "...", ...params });
    // ... draft generation logic
    return { actions: [{ type: "...", draft: {...} }] };
  }
};

Example:
"Create an MCP tool 'daily_log_draft' that converts time-tracking notes into a daily work log draft. Follow the pattern in change_order.js."
```

### 5. MCP Journal Query

```
Add a function to query MCP journal logs for [criteria].

Requirements:
- Read from ../MCP/journal/events.jsonl
- Use Node.js streams for large files
- Return structured data
- Do NOT modify journal entries
- Handle malformed JSON gracefully

Example:
"Add a function to get all change_order_approved events for a specific jobId in the last 30 days."
```

---

## UI/UX Prompts

### 6. Add UI Component

```
Create a new UI component in src/components/ that [description].

Requirements:
- Use TypeScript with proper types
- Follow Tailwind CSS patterns (bg-[#050505], text-gray-100, etc.)
- Use font-mono for consistency
- Add loading states
- Add error handling
- Make it responsive (mobile-first)

Example:
"Create a StatusBadge component that displays DRAFT (yellow) or APPROVED (green) with consistent styling."
```

### 7. Add Form Validation

```
Add form validation to [component] for [fields].

Requirements:
- Use client-side validation first
- Show user-friendly error messages
- Validate on blur and submit
- Disable submit button while validating
- Follow existing validation patterns

Example:
"Add validation to the job setup form: name (required, max 100 chars), projectId (optional, alphanumeric + dashes only)."
```

---

## API Route Prompts

### 8. New API Endpoint

```
Create a new API route at /api/[path] that [description].

Requirements:
- Add 'export const dynamic = "force-dynamic"' at top
- Use auth() to check session
- Validate user access to resources
- Use Prisma for database operations
- Return NextResponse.json()
- Handle errors with try/catch
- Return 401 for unauthorized, 404 for not found, 500 for server errors

Example:
"Create /api/change-order/archive that sets a change order status to ARCHIVED. Verify the user owns the change order's job."
```

### 9. Protect Existing Route

```
Add authentication to the existing route at [path].

Requirements:
- Import and call auth() from @/lib/auth
- Return 401 if session is missing
- Verify user has access to requested resource
- Preserve existing functionality

Example:
"Add authentication to /api/job/list to ensure users only see jobs from their companies."
```

---

## Testing Prompts

### 10. Add Unit Test

```
Create a unit test for [function/component] in [file].

Requirements:
- Use Jest or Vitest
- Mock Prisma calls
- Mock MCP HTTP calls
- Test success and error cases
- Test authentication checks

Example:
"Create a unit test for the handleApproveAndGeneratePDF function that verifies MCP approval is called before PDF generation."
```

---

## Deployment Prompts

### 11. Environment Variable

```
Add a new environment variable [VAR_NAME] for [purpose].

Requirements:
- Add to .env.example with placeholder
- Add to vercel.json env section
- Document in DEPLOYMENT.md
- Use in code via process.env.VAR_NAME
- Add TypeScript type if needed

Example:
"Add SENDGRID_API_KEY environment variable for future email functionality. Update docs but do NOT implement email sending yet."
```

---

## Anti-Patterns to Avoid

### ❌ DO NOT ALLOW

```typescript
// NO automatic approval
if (draft.status === 'DRAFT') {
  await prisma.changeOrder.update({
    data: { status: 'APPROVED' } // ❌ Requires human click
  });
}

// NO automatic PDF sending
if (pdf) {
  await sendEmail(pdf); // ❌ PDF must be downloaded by user
}

// NO bypassing auth
export async function GET(req: Request) {
  const data = await prisma.user.findMany(); // ❌ Missing auth check
}

// NO MCP actions without logging
const result = await mcpTool.execute(params); // ❌ Missing writeJournal
```

### ✅ CORRECT PATTERNS

```typescript
// Human approval required
const handleApprove = async () => {
  const confirmed = confirm("Approve this change order?");
  if (!confirmed) return;

  await fetch('/api/change-order/approve', {
    method: 'POST',
    body: JSON.stringify({ id: draft.id })
  });
};

// Auth check
export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  // ... rest of handler
}

// MCP logging
writeJournal({
  phase: "approval",
  action: "change_order_approved",
  userId, jobId, companyId,
  approvedBy: session.user.email
});
```

---

## Grok Code Usage Examples

### Example 1: Add Feature with Governance

```
@grok add a "reject draft" button to the contractors page modal that sets status to REJECTED and logs the rejection to MCP journal. Use the same approval pattern but with "REJECTED" status and a rejection reason field.
```

### Example 2: Database Migration

```
@grok update the Job model to include a 'gcEmail' field (optional string) for the general contractor's email address. Generate the migration and update the job setup form to include this field.
```

### Example 3: UI Enhancement

```
@grok add a loading skeleton to the drafts list in contractors/page.tsx that shows while fetchDrafts() is running. Use Tailwind animate-pulse and match existing color scheme.
```

---

## Governance Checklist for AI-Generated Code

Before accepting any AI-generated code, verify:

- [ ] No automatic approvals or side effects
- [ ] MCP logging present for all governance actions
- [ ] Authentication checks on protected routes
- [ ] Error handling with user-friendly messages
- [ ] TypeScript types are correct
- [ ] Follows existing code patterns
- [ ] No hardcoded secrets or credentials
- [ ] Database queries use Prisma with proper relations
- [ ] UI matches existing design (monospace font, dark theme)
- [ ] Mobile-responsive if applicable

---

**Use these templates to ensure all AI-generated code respects Primus Contractor OS governance and safety requirements.**
