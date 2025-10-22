'use client';

import { useState, useEffect } from 'react';

interface OTPVerificationStepProps {
  patientId: string;
  hasEmail: boolean;
  hasPhone: boolean;
  maskedEmail: string | null;
  maskedPhone: string | null;
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function OTPVerificationStep({
  patientId,
  hasEmail,
  hasPhone,
  maskedEmail,
  maskedPhone,
  onNext,
  onBack,
}: OTPVerificationStepProps) {
  const [deliveryMethod, setDeliveryMethod] = useState<'sms' | 'email'>(
    hasPhone ? 'sms' : 'email'
  );
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpAttemptId, setOtpAttemptId] = useState('');
  const [devOtp, setDevOtp] = useState('');

  useEffect(() => {
    if (otpSent) return;
    sendOTP();
  }, []);

  const sendOTP = async () => {
    setIsLoading(true);
    setError('');

    try {
      const response = await fetch('/api/auth/recovery/forgot-health-id/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patientId, deliveryMethod }),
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

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!otp) {
      setError('Please enter the OTP');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/recovery/forgot-health-id/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ patientId, otp, otpAttemptId }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Invalid OTP');
        setIsLoading(false);
        return;
      }

      onNext(data);
    } catch (err) {
      setError('An error occurred. Please try again.');
      setIsLoading(false);
    }
  };

  const handleResendOTP = () => {
    setOtp('');
    setOtpSent(false);
    setDevOtp('');
    sendOTP();
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Verify Your Identity</h1>
      <p className="text-sm text-gray-600 mb-6">
        We've sent a verification code to{' '}
        <span className="font-medium">{deliveryMethod === 'sms' ? maskedPhone : maskedEmail}</span>
      </p>

      {devOtp && (
        <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
          <p className="text-sm text-yellow-800">
            <strong>Development Mode:</strong> Your OTP is <span className="font-mono font-bold">{devOtp}</span>
          </p>
        </div>
      )}

      <form onSubmit={handleVerifyOTP} className="space-y-5">
        {hasEmail && hasPhone && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Delivery Method
            </label>
            <div className="flex space-x-4">
              <button
                type="button"
                onClick={() => {
                  setDeliveryMethod('sms');
                  setOtpSent(false);
                  setOtp('');
                }}
                className={`flex-1 h-12 rounded-xl border-2 transition-all ${
                  deliveryMethod === 'sms'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                SMS ({maskedPhone})
              </button>
              <button
                type="button"
                onClick={() => {
                  setDeliveryMethod('email');
                  setOtpSent(false);
                  setOtp('');
                }}
                className={`flex-1 h-12 rounded-xl border-2 transition-all ${
                  deliveryMethod === 'email'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                    : 'border-gray-300 text-gray-700 hover:border-gray-400'
                }`}
              >
                Email ({maskedEmail})
              </button>
            </div>
          </div>
        )}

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
            onClick={handleResendOTP}
            disabled={isLoading}
            className="text-emerald-600 hover:text-emerald-700 font-medium disabled:opacity-50"
          >
            Resend Code
          </button>
        </div>

        <div className="flex space-x-4">
          <button
            type="button"
            onClick={onBack}
            className="flex-1 h-11 bg-gray-100 text-gray-700 rounded-xl font-medium hover:bg-gray-200 transition-colors"
          >
            Back
          </button>
          <button
            type="submit"
            disabled={isLoading || !otpSent}
            className="flex-1 h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-base rounded-xl font-medium hover:shadow-lg hover:shadow-emerald-500/50 transition-all disabled:opacity-50"
          >
            {isLoading ? 'Verifying...' : 'Verify'}
          </button>
        </div>
      </form>
    </div>
  );
}
