'use client';
import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

function OnboardingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'starter';
  const email = searchParams.get('email') || '';

  const [experience, setExperience] = useState('');
  const [interests, setInterests] = useState<string[]>([]);

  const handleInterestToggle = (interest: string) => {
    setInterests(prev =>
      prev.includes(interest)
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleStartTrial = () => {
    const userData = {
      email,
      plan,
      experience,
      interests,
      trialStartDate: new Date().toISOString(),
      trialEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    };

    localStorage.setItem('primusTrialData', JSON.stringify(userData));
    router.push('/app/welcome');
  };

  const canProceed = experience && interests.length > 0;

  return (
    <div className="max-w-2xl w-full">
      <h1 className="text-3xl font-mono font-bold text-gray-100 mb-2">Quick Setup</h1>
      <p className="text-gray-400 mb-8">Help us personalize your experience</p>

      <div className="space-y-8">
        <div>
          <label className="block text-sm font-mono text-gray-300 mb-3">
            Trading Experience Level
          </label>
          <div className="grid grid-cols-3 gap-3">
            {['Beginner', 'Intermediate', 'Pro trader'].map(level => (
              <button
                key={level}
                onClick={() => setExperience(level)}
                className={`py-3 px-4 rounded border font-mono text-sm transition-colors ${
                  experience === level
                    ? 'bg-green-900/30 border-green-500 text-green-400'
                    : 'bg-[#0a0a0a] border-gray-800 text-gray-400 hover:border-gray-700'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-mono text-gray-300 mb-3">
            What data matters most? (select all that apply)
          </label>
          <div className="space-y-2">
            {['Signals', 'Entry/Exit timing', 'Market trends', 'Whale activity'].map(interest => (
              <button
                key={interest}
                onClick={() => handleInterestToggle(interest)}
                className={`w-full text-left py-3 px-4 rounded border font-mono text-sm transition-colors ${
                  interests.includes(interest)
                    ? 'bg-green-900/30 border-green-500 text-green-400'
                    : 'bg-[#0a0a0a] border-gray-800 text-gray-400 hover:border-gray-700'
                }`}
              >
                {interests.includes(interest) ? '✓ ' : ''}{interest}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        onClick={handleStartTrial}
        disabled={!canProceed}
        className={`w-full mt-8 py-3 rounded font-mono font-bold transition-colors ${
          canProceed
            ? 'bg-green-600 hover:bg-green-500 text-black'
            : 'bg-gray-800 text-gray-600 cursor-not-allowed'
        }`}
      >
        Start Free Trial
      </button>
    </div>
  );
}

export default function OnboardingPage() {
  return (
    <main className="bg-[#050505] min-h-screen flex items-center justify-center p-6">
      <Suspense fallback={<div className="text-gray-500">Loading...</div>}>
        <OnboardingForm />
      </Suspense>
    </main>
  );
}
