'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function JobSetupPage() {
  const [jobName, setJobName] = useState('');
  const [projectId, setProjectId] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!jobName.trim()) {
      setError('Job name is required');
      setLoading(false);
      return;
    }

    try {
      // Get company ID from localStorage
      const companyId = localStorage.getItem('primusCompanyId');
      if (!companyId) {
        setError('Session expired. Please start over.');
        setLoading(false);
        return;
      }

      // Create job
      const res = await fetch('/api/job/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          jobName: jobName.trim(),
          projectId: projectId.trim() || null,
          description: description.trim() || null,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to create job');
        setLoading(false);
        return;
      }

      // Clean up localStorage
      localStorage.removeItem('primusCompanyId');

      // Redirect to login
      router.push('/login?setup=complete');
    } catch (err) {
      setError('An error occurred. Please try again.');
      setLoading(false);
    }
  };

  return (
    <main className="bg-[#050505] min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-mono font-bold text-gray-100 mb-2">
            Job Setup
          </h1>
          <p className="text-gray-400">Create your first job</p>
        </div>

        <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Job Name
              </label>
              <input
                type="text"
                value={jobName}
                onChange={(e) => setJobName(e.target.value)}
                className="w-full px-3 py-2 bg-[#050505] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none font-mono text-sm"
                placeholder="Downtown Office Build-Out"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Project ID (optional)
              </label>
              <input
                type="text"
                value={projectId}
                onChange={(e) => setProjectId(e.target.value)}
                className="w-full px-3 py-2 bg-[#050505] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none font-mono text-sm"
                placeholder="TI-2024-042"
              />
            </div>

            <div>
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Description (optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 bg-[#050505] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none font-mono text-sm resize-none"
                placeholder="Commercial electrical installation..."
              />
            </div>

            {error && (
              <p className="text-red-500 text-sm font-mono">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded font-mono font-bold transition-colors ${
                loading
                  ? 'bg-gray-800 text-gray-600 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-500 text-black'
              }`}
            >
              {loading ? 'Creating...' : 'Complete Setup'}
            </button>
          </form>

          <div className="mt-6">
            <p className="text-xs text-gray-600 font-mono">
              Step 2 of 2: Set up your first job
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
