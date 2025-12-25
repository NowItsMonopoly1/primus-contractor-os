'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { saveDraft, loadDrafts, type ChangeOrderDraft } from '../../lib/draftStore';

export default function ContractorsPage() {
  const [notes, setNotes] = useState('');
  const [projectId, setProjectId] = useState('');
  const [drafts, setDrafts] = useState<ChangeOrderDraft[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedDraft, setSelectedDraft] = useState<ChangeOrderDraft | null>(null);

  useEffect(() => {
    setDrafts(loadDrafts());
  }, []);

  const handleGenerateDraft = async () => {
    if (!notes.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('http://localhost:8080/change-order-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notes: notes.trim(),
          projectId: projectId.trim() || undefined
        })
      });

      if (!res.ok) throw new Error('Failed to generate draft');

      const result = await res.json();
      const draft = result.actions[0].draft;

      saveDraft(draft);
      setDrafts(loadDrafts());
      setNotes('');
      setProjectId('');
    } catch (error) {
      console.error('Error generating draft:', error);
      alert('Failed to generate draft. Is MCP server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveAndGeneratePDF = async (draft: ChangeOrderDraft) => {
    setLoading(true);
    try {
      // Step 1: Call MCP to log approval
      const approveRes = await fetch('http://localhost:8080/change-order-approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draftId: draft.id,
          projectId: draft.projectId,
          approvedBy: 'ui:user',
          draftSnapshot: draft
        })
      });

      if (!approveRes.ok) throw new Error('Failed to approve draft');

      // Step 2: Generate PDF
      const pdfRes = await fetch('/api/change-order/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draft })
      });

      if (!pdfRes.ok) throw new Error('Failed to generate PDF');

      // Step 3: Download PDF
      const blob = await pdfRes.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `change-order-${draft.id.substring(0, 8)}.pdf`;
      a.click();
      URL.revokeObjectURL(url);

      setSelectedDraft(null);
      alert('Change order approved and PDF generated!');
    } catch (error) {
      console.error('Error approving draft:', error);
      alert('Failed to approve and generate PDF. Is MCP server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#050505] min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <Link href="/" className="text-green-500 text-sm font-mono hover:underline">
            ← Back to Dashboard
          </Link>
        </div>

        <h1 className="text-3xl font-mono font-bold text-gray-100 mb-2">
          Contractors AI Assistant
        </h1>
        <p className="text-gray-400 mb-8">
          Generate change orders from field notes (Draft-Only Mode)
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Panel */}
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-6">
            <h2 className="text-lg font-mono font-bold text-gray-100 mb-4">
              Field Notes
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  Project ID (optional)
                </label>
                <input
                  type="text"
                  value={projectId}
                  onChange={(e) => setProjectId(e.target.value)}
                  className="w-full px-3 py-2 bg-[#050505] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none font-mono text-sm"
                  placeholder="e.g., TI-2024-042"
                />
              </div>

              <div>
                <label className="block text-sm font-mono text-gray-300 mb-2">
                  What changed?
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={8}
                  className="w-full px-3 py-2 bg-[#050505] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none font-mono text-sm resize-none"
                  placeholder="e.g., Added 4 emergency fixtures and moved 2 exit signs per GC request"
                />
              </div>

              <button
                onClick={handleGenerateDraft}
                disabled={loading || !notes.trim()}
                className={`w-full py-3 rounded font-mono font-bold transition-colors ${
                  loading || !notes.trim()
                    ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                    : 'bg-green-600 hover:bg-green-500 text-black'
                }`}
              >
                {loading ? 'Generating...' : 'Generate Change Order Draft'}
              </button>
            </div>
          </div>

          {/* Drafts Panel */}
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-6">
            <h2 className="text-lg font-mono font-bold text-gray-100 mb-4">
              Agent Drafts (Pending Approval)
            </h2>

            <div className="space-y-3">
              {drafts.length === 0 ? (
                <p className="text-gray-500 text-sm font-mono">
                  No drafts yet. Generate your first change order.
                </p>
              ) : (
                drafts.map((draft) => (
                  <div
                    key={draft.id}
                    className="border border-gray-800 rounded p-4 hover:border-gray-700 transition-colors cursor-pointer"
                    onClick={() => setSelectedDraft(draft)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs text-gray-500 font-mono">
                        {new Date(draft.createdAt).toLocaleString()}
                      </span>
                      {draft.projectId && (
                        <span className="text-xs text-green-500 font-mono">
                          {draft.projectId}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-300 font-mono">
                      {draft.payload.summary}
                    </p>
                    <p className="text-xs text-gray-600 mt-2">
                      {draft.payload.line_items.length} line item(s)
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Draft Modal */}
        {selectedDraft && (
          <div
            className="fixed inset-0 bg-black/80 flex items-center justify-center p-6 z-50"
            onClick={() => setSelectedDraft(null)}
          >
            <div
              className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-8 max-w-3xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-mono font-bold text-gray-100">
                  Change Order Draft
                </h2>
                <button
                  onClick={() => setSelectedDraft(null)}
                  className="text-gray-500 hover:text-gray-300"
                >
                  ✕
                </button>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-xs text-gray-500 font-mono mb-1">Draft ID</p>
                  <p className="text-sm text-gray-300 font-mono">{selectedDraft.id}</p>
                </div>

                {selectedDraft.projectId && (
                  <div>
                    <p className="text-xs text-gray-500 font-mono mb-1">Project</p>
                    <p className="text-sm text-green-500 font-mono">{selectedDraft.projectId}</p>
                  </div>
                )}

                <div>
                  <p className="text-xs text-gray-500 font-mono mb-1">Original Notes</p>
                  <p className="text-sm text-gray-400 font-mono bg-[#050505] p-3 rounded">
                    {selectedDraft.payload.original_notes}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-mono mb-3">Line Items</p>
                  <div className="space-y-3">
                    {selectedDraft.payload.line_items.map((item, idx) => (
                      <div key={idx} className="bg-[#050505] border border-gray-800 rounded p-4">
                        <p className="text-sm text-gray-100 font-mono mb-2">
                          {item.description}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 font-mono">
                          <div>
                            <span className="text-gray-600">Labor:</span> {item.labor_hours}h
                          </div>
                          <div>
                            <span className="text-gray-600">Materials:</span>{' '}
                            {item.materials.join(', ')}
                          </div>
                        </div>
                        {item.notes && (
                          <p className="text-xs text-gray-600 font-mono mt-2">{item.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-gray-800 space-y-3">
                  <button
                    onClick={() => handleApproveAndGeneratePDF(selectedDraft)}
                    disabled={loading}
                    className={`w-full py-3 rounded font-mono font-bold transition-colors ${
                      loading
                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                        : 'bg-green-600 hover:bg-green-500 text-black'
                    }`}
                  >
                    {loading ? 'Processing...' : 'Approve & Generate PDF'}
                  </button>
                  
                  <p className="text-xs text-yellow-500 font-mono text-center">
                    ⚠️ This will log approval in MCP and generate a GC-ready PDF
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
