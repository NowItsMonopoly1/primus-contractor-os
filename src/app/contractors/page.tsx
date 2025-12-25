'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Job {
  id: string;
  name: string;
  projectId: string | null;
  company: { name: string };
}

interface ChangeOrder {
  id: string;
  jobId: string;
  type: string;
  status: string;
  createdAt: string;
  summary: string;
  lineItems: string;
  originalNotes: string;
  approvedAt: string | null;
  job: {
    id: string;
    name: string;
    projectId: string | null;
    companyId: string;
    company: {
      id: string;
      name: string;
    };
  };
  user: {
    id: string;
    name: string | null;
    email: string;
  };
}

export default function ContractorsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [notes, setNotes] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJobId, setSelectedJobId] = useState('');
  const [drafts, setDrafts] = useState<ChangeOrder[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedDraft, setSelectedDraft] = useState<ChangeOrder | null>(null);

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    }
  }, [status, router]);

  useEffect(() => {
    if (status === 'authenticated') {
      fetchJobs();
    }
  }, [status]);

  useEffect(() => {
    if (selectedJobId) {
      fetchDrafts();
    }
  }, [selectedJobId]);

  const fetchJobs = async () => {
    try {
      const res = await fetch('/api/job/list');
      const data = await res.json();
      if (res.ok) {
        setJobs(data.jobs);
        if (data.jobs.length > 0 && !selectedJobId) {
          setSelectedJobId(data.jobs[0].id);
        }
      }
    } catch (error) {
      console.error('Failed to fetch jobs:', error);
    }
  };

  const fetchDrafts = async () => {
    if (!selectedJobId) return;
    try {
      const res = await fetch(`/api/change-order/draft?jobId=${selectedJobId}`);
      const data = await res.json();
      if (res.ok) {
        setDrafts(data.changeOrders);
      }
    } catch (error) {
      console.error('Failed to fetch drafts:', error);
    }
  };

  if (status === 'loading') {
    return (
      <main className="bg-[#050505] min-h-screen p-6 flex items-center justify-center">
        <p className="text-gray-400 font-mono">Loading...</p>
      </main>
    );
  }

  if (!session) {
    return null;
  }

  const handleGenerateDraft = async () => {
    if (!notes.trim() || !selectedJobId) return;

    setLoading(true);
    try {
      const res = await fetch('/api/change-order/draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          notes: notes.trim(),
          jobId: selectedJobId
        })
      });

      if (!res.ok) throw new Error('Failed to generate draft');

      await fetchDrafts();
      setNotes('');
      alert('Change order draft created!');
    } catch (error) {
      console.error('Error generating draft:', error);
      alert('Failed to generate draft. Is MCP server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveAndGeneratePDF = async (draft: ChangeOrder) => {
    setLoading(true);
    try {
      const lineItems = JSON.parse(draft.lineItems);
      const pdfDraft = {
        id: draft.id,
        projectId: draft.job.projectId,
        createdAt: draft.createdAt,
        payload: {
          summary: draft.summary,
          line_items: lineItems,
          original_notes: draft.originalNotes
        }
      };

      const approveRes = await fetch('http://localhost:8080/change-order-approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          draftId: draft.id,
          projectId: draft.job.projectId,
          jobId: draft.job.id,
          companyId: draft.job.company.id,
          userId: draft.user.id,
          approvedBy: session?.user?.email || 'user',
          draftSnapshot: pdfDraft
        })
      });

      if (!approveRes.ok) throw new Error('Failed to approve draft');

      const pdfRes = await fetch('/api/change-order/pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draft: pdfDraft })
      });

      if (!pdfRes.ok) throw new Error('Failed to generate PDF');

      const blob = await pdfRes.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `change-order-${draft.id.substring(0, 8)}.pdf`;
      a.click();
      URL.revokeObjectURL(url);

      // Update status in DB
      await fetch(`/api/change-order/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: draft.id })
      });

      setSelectedDraft(null);
      await fetchDrafts();
      alert('Change order approved and PDF generated!');
    } catch (error) {
      console.error('Error approving draft:', error);
      alert('Failed to approve and generate PDF');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#050505] min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8 flex justify-between items-center">
          <Link href="/" className="text-green-500 text-sm font-mono hover:underline">
            ← Back to Dashboard
          </Link>
          <Link href="/job/setup" className="text-green-500 text-sm font-mono hover:underline">
            + New Job
          </Link>
        </div>

        <h1 className="text-3xl font-mono font-bold text-gray-100 mb-2">
          Contractors AI Assistant
        </h1>
        <p className="text-gray-400 mb-8">
          Generate change orders from field notes
        </p>

        {jobs.length === 0 ? (
          <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-8 text-center">
            <p className="text-gray-400 mb-4">No jobs found. Create your first job to get started.</p>
            <Link href="/job/setup" className="inline-block bg-green-600 hover:bg-green-500 text-black py-2 px-4 rounded font-mono font-bold">
              Create Job
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Select Job
              </label>
              <select
                value={selectedJobId}
                onChange={(e) => setSelectedJobId(e.target.value)}
                className="w-full max-w-md px-3 py-2 bg-[#0a0a0a] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none font-mono text-sm"
              >
                {jobs.map((job) => (
                  <option key={job.id} value={job.id}>
                    {job.name} {job.projectId && `(#${job.projectId})`} - {job.company.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-6">
                <h2 className="text-lg font-mono font-bold text-gray-100 mb-4">
                  Field Notes
                </h2>

                <div className="space-y-4">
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
                    disabled={loading || !notes.trim() || !selectedJobId}
                    className={`w-full py-3 rounded font-mono font-bold transition-colors ${
                      loading || !notes.trim() || !selectedJobId
                        ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                        : 'bg-green-600 hover:bg-green-500 text-black'
                    }`}
                  >
                    {loading ? 'Generating...' : 'Generate Change Order Draft'}
                  </button>
                </div>
              </div>

              <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-6">
                <h2 className="text-lg font-mono font-bold text-gray-100 mb-4">
                  Drafts ({drafts.length})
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
                          <span className={`text-xs font-mono ${draft.status === 'APPROVED' ? 'text-green-500' : 'text-yellow-500'}`}>
                            {draft.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-300 font-mono">
                          {draft.summary}
                        </p>
                        <p className="text-xs text-gray-600 mt-2">
                          {JSON.parse(draft.lineItems).length} line item(s)
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </>
        )}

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

                <div>
                  <p className="text-xs text-gray-500 font-mono mb-1">Original Notes</p>
                  <p className="text-sm text-gray-400 font-mono bg-[#050505] p-3 rounded">
                    {selectedDraft.originalNotes}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-gray-500 font-mono mb-3">Line Items</p>
                  <div className="space-y-3">
                    {JSON.parse(selectedDraft.lineItems).map((item: any, idx: number) => (
                      <div key={idx} className="bg-[#050505] border border-gray-800 rounded p-4">
                        <p className="text-sm text-gray-100 font-mono mb-2">
                          {item.description}
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-xs text-gray-500 font-mono">
                          <div>
                            <span className="text-gray-600">Labor:</span> {item.labor_hours || 0}h
                          </div>
                          <div>
                            <span className="text-gray-600">Materials:</span>{' '}
                            {item.materials?.join(', ') || 'None'}
                          </div>
                        </div>
                        {item.notes && (
                          <p className="text-xs text-gray-600 font-mono mt-2">{item.notes}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {selectedDraft.status !== 'APPROVED' && (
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
                )}

                {selectedDraft.status === 'APPROVED' && (
                  <div className="pt-4 border-t border-gray-800">
                    <p className="text-sm text-green-500 font-mono text-center">
                      ✓ Approved on {selectedDraft.approvedAt && new Date(selectedDraft.approvedAt).toLocaleString()}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
