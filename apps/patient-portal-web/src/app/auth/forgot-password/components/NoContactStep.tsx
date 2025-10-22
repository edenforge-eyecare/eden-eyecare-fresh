'use client';

interface NoContactStepProps {
  onBack: () => void;
}

export default function NoContactStep({ onBack }: NoContactStepProps) {
  return (
    <div>
      <div className="text-center mb-6">
        <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-10 h-10 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">No Contact Information on File</h1>
        <p className="text-gray-600">
          We don't have an email address or phone number associated with your account.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
        <h2 className="text-lg font-semibold text-blue-900 mb-3">Next Steps</h2>
        <ol className="space-y-2 text-blue-800">
          <li className="flex items-start">
            <span className="font-bold mr-2">1.</span>
            <span>Visit our hospital in person with a valid government ID</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">2.</span>
            <span>Our staff will verify your identity and help you reset your password</span>
          </li>
          <li className="flex items-start">
            <span className="font-bold mr-2">3.</span>
            <span>We'll also update your contact information for future use</span>
          </li>
        </ol>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 mb-6">
        <h3 className="font-semibold text-gray-900 mb-2">Hospital Location</h3>
        <p className="text-gray-700 mb-4">
          Eye Care Hospital<br />
          123 Vision Street, Medical District<br />
          Mon-Sat: 9:00 AM - 6:00 PM
        </p>
        <p className="text-sm text-gray-600">
          Please bring a valid government-issued ID (Aadhaar, Passport, Driving License, etc.)
        </p>
      </div>

      <button
        onClick={onBack}
        className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-base rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
      >
        Back to Sign In
      </button>
    </div>
  );
}
