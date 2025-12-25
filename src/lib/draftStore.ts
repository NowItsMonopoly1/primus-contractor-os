// Client-side draft storage for contractors change orders

export interface ChangeOrderDraft {
  id: string;
  type: 'CHANGE_ORDER_DRAFT';
  projectId: string | null;
  createdAt: string;
  createdBy: string;
  status: 'DRAFT';
  payload: {
    summary: string;
    line_items: Array<{
      description: string;
      labor_hours: number;
      materials: string[];
      notes: string;
    }>;
    original_notes: string;
  };
}

const DRAFTS_KEY = 'primus_contractors_drafts';

export function saveDraft(draft: ChangeOrderDraft): void {
  if (typeof window === 'undefined') return;

  const existing = loadDrafts();
  const updated = [draft, ...existing];
  localStorage.setItem(DRAFTS_KEY, JSON.stringify(updated));
}

export function loadDrafts(): ChangeOrderDraft[] {
  if (typeof window === 'undefined') return [];

  const raw = localStorage.getItem(DRAFTS_KEY);
  if (!raw) return [];

  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

export function clearDrafts(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(DRAFTS_KEY);
}
