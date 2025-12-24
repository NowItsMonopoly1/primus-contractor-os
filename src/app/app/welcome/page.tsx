'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function WelcomePage() {
  const router = useRouter();
  const [trialData, setTrialData] = useState<any>(null);

  useEffect(() => {
    const data = localStorage.getItem('primusTrialData');
    if (data) {
      setTrialData(JSON.parse(data));
    } else {
      router.push('/signup');
    }
  }, [router]);

  if (!trialData) {
    return (
      <main className="bg-[#050505] min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </main>
    );
  }

  const daysRemaining = 7;

  return (
    <main className="bg-[#050505] min-h-screen flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        <div className="mb-8">
          <div className="w-20 h-20 mx-auto mb-6 bg-green-900/30 border-2 border-green-500 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>

          <h1 className="text-4xl font-mono font-bold text-gray-100 mb-3">
            You're In!
          </h1>
          <p className="text-xl text-gray-400 mb-2">
            Trial Activated — {daysRemaining} Days Remaining
          </p>
        </div>

        <div className="bg-[#0a0a0a] border border-gray-800 rounded-lg p-8 mb-8">
          <div className="grid md:grid-cols-2 gap-6 text-left">
            <div>
              <p className="text-sm text-gray-500 font-mono mb-1">Plan</p>
              <p className="text-lg text-gray-100 font-bold capitalize">{trialData.plan}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-mono mb-1">Email</p>
              <p className="text-lg text-gray-100">{trialData.email}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-mono mb-1">Experience</p>
              <p className="text-lg text-gray-100">{trialData.experience}</p>
            </div>
            <div>
              <p className="text-sm text-gray-500 font-mono mb-1">Interests</p>
              <p className="text-lg text-gray-100">{trialData.interests.join(', ')}</p>
            </div>
          </div>
        </div>

        <Link
          href="/"
          className="inline-block py-3 px-8 bg-green-600 hover:bg-green-500 text-black font-mono font-bold rounded transition-colors"
        >
          Go to Dashboard
        </Link>
      </div>
    </main>
  );
}
