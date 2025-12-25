'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn } from 'next-auth/react';

export default function CompanySetupPage() {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!companyName.trim()) {
      setError('Company name is required');
      setLoading(false);
      return;
    }

    try {
      // Get the user credentials from localStorage (set during registration)
      const userData = localStorage.getItem('primusNewUser');
      if (!userData) {
        setError('Session expired. Please register again.');
        setLoading(false);
        return;
      }

      const { userId } = JSON.parse(userData);

      // Create company
      const res = await fetch('/api/company/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId,
          companyName: companyName.trim(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Failed to create company');
        setLoading(false);
        return;
      }

      // Store company ID for job setup
      localStorage.setItem('primusCompanyId', data.company.id);
      localStorage.removeItem('primusNewUser');

      // Redirect to job setup
      router.push('/job/setup');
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
            Company Setup
          </h1>
          <p className="text-gray-400">Tell us about your company</p>
        </div>

        <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-mono text-gray-300 mb-2">
                Company Name
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full px-3 py-2 bg-[#050505] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none font-mono text-sm"
                placeholder="Acme Electrical Contractors"
                required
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
              {loading ? 'Creating...' : 'Continue'}
            </button>
          </form>

          <div className="mt-6">
            <p className="text-xs text-gray-600 font-mono">
              Step 1 of 2: Set up your company profile
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
