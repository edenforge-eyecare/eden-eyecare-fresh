'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

export default function AccountLockedPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [healthId, setHealthId] = useState('');
  const [lockedUntil, setLockedUntil] = useState<Date | null>(null);
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [showUnlockForm, setShowUnlockForm] = useState(false);
  const [otp, setOtp] = useState('');
  const [otpAttemptId, setOtpAttemptId] = useState('');
  const [devOtp, setDevOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  useEffect(() => {
    const untilParam = searchParams.get('until');
    const minutesParam = searchParams.get('minutes');
    
    if (untilParam) {
      const until = new Date(untilParam);
      setLockedUntil(until);
      updateTimeRemaining(until);
    } else if (minutesParam) {
      const minutes = parseInt(minutesParam);
      const until = new Date(Date.now() + minutes * 60 * 1000);
      setLockedUntil(until);
      updateTimeRemaining(until);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!lockedUntil) return;

    const interval = setInterval(() => {
      updateTimeRemaining(lockedUntil);
    }, 1000);

    return () => clearInterval(interval);
  }, [lockedUntil]);

  const updateTimeRemaining = (until: Date) => {
    const remaining = until.getTime() - Date.now();
    if (remaining <= 0) {
      setTimeRemaining(0);
      router.push('/auth?unlocked=true');
    } else {
      setTimeRemaining(remaining);
    }
  };

  const formatTime = (milliseconds: number): string => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleRequestUnlockOTP = async () => {
    if (!healthId.trim()) {
      setError('Please enter your Health ID');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/recovery/account-locked/request-unlock-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          healthId: healthId.trim(),
          deliveryMethod: 'email',
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to send OTP');
        setIsLoading(false);
        return;
      }

      setOtpAttemptId(data.otpAttemptId);
      setOtpSent(true);
      if (data.devOtp) {
        setDevOtp(data.devOtp);
      }
    } catch (err) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyUnlockOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!otp) {
      setError('Please enter the OTP');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/recovery/account-locked/verify-unlock-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          healthId: healthId.trim(),
          otp,
          otpAttemptId,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Invalid OTP');
        setIsLoading(false);
        return;
      }

      router.push('/auth?unlocked=true');
    } catch (err) {
      setError('An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-1/2 relative overflow-hidden bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center">
        <div className="text-white text-center px-8">
          <div className="mb-6">
            <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Account Locked</h2>
          <p className="text-red-100 text-lg">
            Your account has been temporarily locked due to multiple failed login attempts
          </p>
        </div>
      </div>

      <div className="w-1/2 flex items-center justify-center bg-white relative">
        <div className="absolute top-6 right-6 flex items-center space-x-2">
          <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </div>
          <span className="text-lg font-semibold text-gray-800">Eye Care</span>
        </div>

        <div className="w-full max-w-md px-8">
          {!showUnlockForm ? (
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Account Temporarily Locked</h1>
              <p className="text-gray-600 mb-8">
                For your security, your account has been locked due to multiple failed login attempts.
              </p>

              {timeRemaining > 0 && (
                <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-6 mb-6">
                  <div className="text-center">
                    <p className="text-sm text-orange-800 mb-2">Auto-unlock in</p>
                    <p className="text-5xl font-bold text-orange-600 mb-2">{formatTime(timeRemaining)}</p>
                    <p className="text-sm text-orange-700">minutes remaining</p>
                  </div>
                </div>
              )}

              <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
                <h2 className="text-lg font-semibold text-blue-900 mb-3">What happened?</h2>
                <p className="text-sm text-blue-800 mb-3">
                  After 5 failed login attempts, accounts are automatically locked for 30 minutes to protect against unauthorized access.
                </p>
                <h2 className="text-lg font-semibold text-blue-900 mb-2 mt-4">What can I do?</h2>
                <ul className="space-y-2 text-sm text-blue-800">
                  <li className="flex items-start">
                    <span className="font-bold mr-2">•</span>
                    <span>Wait for the timer to expire and your account will be automatically unlocked</span>
                  </li>
                  <li className="flex items-start">
                    <span className="font-bold mr-2">•</span>
                    <span>Unlock immediately by verifying your identity with OTP</span>
                  </li>
                </ul>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setShowUnlockForm(true)}
                  className="w-full h-14 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-lg rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/50 transition-all"
                >
                  Unlock with OTP
                </button>
                <button
                  onClick={() => router.push('/auth')}
                  className="w-full h-14 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
                >
                  Back to Sign In
                </button>
              </div>
            </div>
          ) : (
            <div>
              <button
                onClick={() => setShowUnlockForm(false)}
                className="mb-4 text-emerald-600 hover:text-emerald-700 font-medium flex items-center"
              >
                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back
              </button>

              <h1 className="text-4xl font-bold text-gray-900 mb-2">Unlock Your Account</h1>
              <p className="text-gray-600 mb-8">Verify your identity to unlock your account immediately</p>

              {devOtp && (
                <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                  <p className="text-sm text-yellow-800">
                    <strong>Development Mode:</strong> Your OTP is <span className="font-mono font-bold">{devOtp}</span>
                  </p>
                </div>
              )}

              {!otpSent ? (
                <div className="space-y-6">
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

                  <button
                    onClick={handleRequestUnlockOTP}
                    disabled={isLoading}
                    className="w-full h-14 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-lg rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/50 transition-all disabled:opacity-50"
                  >
                    {isLoading ? 'Sending...' : 'Send OTP'}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleVerifyUnlockOTP} className="space-y-6">
                  <div>
                    <label htmlFor="otp" className="block text-sm font-medium text-gray-700 mb-2">
                      Enter 6-Digit Code
                    </label>
                    <input
                      id="otp"
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      className="w-full h-12 px-4 text-base text-center tracking-widest border-2 border-gray-300 rounded-xl focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.1)]"
                      placeholder="000000"
                      maxLength={6}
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

                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() => {
                        setOtpSent(false);
                        setOtp('');
                        setDevOtp('');
                      }}
                      disabled={isLoading}
                      className="text-emerald-600 hover:text-emerald-700 font-medium disabled:opacity-50"
                    >
                      Resend Code
                    </button>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full h-14 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-lg rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/50 transition-all disabled:opacity-50"
                  >
                    {isLoading ? 'Verifying...' : 'Unlock Account'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>

        <div className="absolute bottom-4 text-center w-full pb-16">
          <p className="text-gray-500 text-sm">© 2024 Eye Hospital. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
