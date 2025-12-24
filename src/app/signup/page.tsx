'use client';
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'starter';

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Please enter a valid email address');
      return;
    }

    router.push(`/onboarding?plan=${plan}&email=${encodeURIComponent(email)}`);
  };

  return (
    <div className="max-w-md w-full">
      <Link href="/" className="text-green-500 text-sm font-mono mb-8 block hover:underline">
        ← Back
      </Link>

      <h1 className="text-3xl font-mono font-bold text-gray-100 mb-2">
        Start Your Free Trial
      </h1>
      <p className="text-gray-400 mb-8">
        Selected plan: <span className="text-green-500 font-bold capitalize">{plan}</span>
      </p>

      <form onSubmit={handleContinue} className="space-y-6">
        <div>
          <label htmlFor="email" className="block text-sm font-mono text-gray-300 mb-2">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 bg-[#0a0a0a] border border-gray-800 rounded text-gray-100 focus:border-green-500 focus:outline-none"
            placeholder="you@example.com"
          />
          {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-3 bg-green-600 hover:bg-green-500 text-black font-mono font-bold rounded transition-colors"
        >
          Continue
        </button>
      </form>
    </div>
  );
}

export default function SignupPage() {
  return (
    <main className="bg-[#050505] min-h-screen flex items-center justify-center p-6">
      <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
        <SignupForm />
      </Suspense>
    </main>
  );
}
