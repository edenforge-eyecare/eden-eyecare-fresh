'use client';

import { useState } from 'react';

interface HealthIDDisplayStepProps {
  healthId: string;
  patientName?: string;
  onContinue: () => void;
}

export default function HealthIDDisplayStep({
  healthId,
  patientName,
  onContinue,
}: HealthIDDisplayStepProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(healthId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Health ID Recovered</h1>
        {patientName && (
          <p className="text-gray-600">
            Welcome back, <span className="font-medium">{patientName}</span>
          </p>
        )}
      </div>

      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 border-2 border-emerald-200 rounded-xl p-6 mb-6">
        <p className="text-sm text-emerald-800 font-medium mb-2">Your Health ID</p>
        <div className="flex items-center justify-between">
          <p className="text-3xl font-bold text-emerald-900 tracking-wide">{healthId}</p>
          <button
            onClick={handleCopy}
            className="ml-4 p-2 text-emerald-600 hover:bg-emerald-100 rounded-lg transition-colors"
            title="Copy to clipboard"
          >
            {copied ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
            )}
          </button>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <div className="flex">
          <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-blue-800">
            Please save your Health ID in a secure location. You'll need it to sign in to your account.
          </p>
        </div>
      </div>

      <button
        onClick={onContinue}
        className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-base rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
      >
        Continue to Sign In
      </button>
    </div>
  );
}
