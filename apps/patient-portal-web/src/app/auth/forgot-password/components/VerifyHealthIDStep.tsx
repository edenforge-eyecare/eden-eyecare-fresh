'use client';

import { useState } from 'react';

interface VerifyHealthIDStepProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function VerifyHealthIDStep({ onNext, onBack }: VerifyHealthIDStepProps) {
  const [healthId, setHealthId] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!healthId.trim()) {
      setError('Please enter your Health ID');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/recovery/forgot-password/verify-health-id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ healthId: healthId.trim() }),
      });

      const data = await response.json();

      if (response.status === 423) {
        onNext({ ...data, locked: true });
        return;
      }

      if (!response.ok) {
        setError(data.error || 'Health ID verification failed');
        setIsLoading(false);
        return;
      }

      if (data.noContact) {
        onNext({ ...data });
      } else {
        onNext({ ...data });
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Reset Password</h1>
      <p className="text-sm text-gray-600 mb-6">Enter your Health ID to begin the password reset process</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="healthId" className="block text-sm font-medium text-gray-700 mb-2">
            Health ID
          </label>
          <input
            id="healthId"
            type="text"
            value={healthId}
            onChange={(e) => setHealthId(e.target.value)}
            className="w-full h-12 px-4 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.1)]"
            placeholder="Enter your Health ID"
          />
        </div>

        {error && (
          <div
            role="alert"
            aria-live="assertive"
            className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm"
          >
            {error}
          </div>
        )}

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 h-11 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            Back to Sign In
          </button>
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-base rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/50 transition-all disabled:opacity-50"
          >
            {isLoading ? 'Verifying...' : 'Continue'}
          </button>
        </div>
      </form>
    </div>
  );
}
