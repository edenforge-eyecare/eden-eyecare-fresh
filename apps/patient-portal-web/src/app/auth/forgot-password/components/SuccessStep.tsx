'use client';

interface SuccessStepProps {
  onContinue: () => void;
}

export default function SuccessStep({ onContinue }: SuccessStepProps) {
  return (
    <div>
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Password Reset Successful!</h1>
        <p className="text-gray-600">
          Your password has been updated successfully
        </p>
      </div>

      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 mb-6">
        <div className="flex">
          <svg className="w-5 h-5 text-emerald-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm text-emerald-800 font-medium mb-1">
              You can now sign in with your new password
            </p>
            <p className="text-sm text-emerald-700">
              For your security, please sign in again using your Health ID and new password.
            </p>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
        <div className="flex">
          <svg className="w-5 h-5 text-blue-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-blue-800">
            <strong>Security Tip:</strong> Use a unique password that you don't use on other websites, and consider enabling multi-factor authentication for added security.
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
