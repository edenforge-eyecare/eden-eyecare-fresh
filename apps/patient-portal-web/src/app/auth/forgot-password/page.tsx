'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import VerifyHealthIDStep from './components/VerifyHealthIDStep';
import OTPVerificationStep from './components/OTPVerificationStep';
import NoContactStep from './components/NoContactStep';
import SetPasswordStep from './components/SetPasswordStep';
import SuccessStep from './components/SuccessStep';

type Step = 'verify-health-id' | 'otp-verification' | 'no-contact' | 'set-password' | 'success';

interface RecoveryData {
  patientId?: string;
  healthId?: string;
  hasEmail?: boolean;
  hasPhone?: boolean;
  maskedEmail?: string | null;
  maskedPhone?: string | null;
  deliveryMethod?: 'sms' | 'email';
  contact?: string;
  resetToken?: string;
  locked?: boolean;
  minutesRemaining?: number;
  lockedUntil?: string;
}

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('verify-health-id');
  const [recoveryData, setRecoveryData] = useState<RecoveryData>({});

  const handleHealthIDVerified = (data: RecoveryData) => {
    setRecoveryData({ ...recoveryData, ...data });
    if (data.locked) {
      router.push(`/auth/account-locked?until=${data.lockedUntil}&minutes=${data.minutesRemaining}`);
    } else if (data.hasEmail || data.hasPhone) {
      setCurrentStep('otp-verification');
    } else {
      setCurrentStep('no-contact');
    }
  };

  const handleOTPVerified = (data: RecoveryData) => {
    setRecoveryData({ ...recoveryData, ...data });
    setCurrentStep('set-password');
  };

  const handlePasswordReset = () => {
    setCurrentStep('success');
  };

  const handleBackToLogin = () => {
    router.push('/auth');
  };

  return (
    <div className="min-h-screen flex">
      <div className="w-1/2 relative overflow-hidden bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
        <div className="text-white text-center px-8">
          <div className="mb-6">
            <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Reset Your Password</h2>
          <p className="text-emerald-100 text-lg">
            Securely reset your password with OTP verification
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
          {currentStep === 'verify-health-id' && (
            <VerifyHealthIDStep
              onNext={handleHealthIDVerified}
              onBack={handleBackToLogin}
            />
          )}

          {currentStep === 'otp-verification' && (
            <OTPVerificationStep
              patientId={recoveryData.patientId!}
              hasEmail={recoveryData.hasEmail!}
              hasPhone={recoveryData.hasPhone!}
              maskedEmail={recoveryData.maskedEmail!}
              maskedPhone={recoveryData.maskedPhone!}
              onNext={handleOTPVerified}
              onBack={() => setCurrentStep('verify-health-id')}
            />
          )}

          {currentStep === 'no-contact' && (
            <NoContactStep onBack={handleBackToLogin} />
          )}

          {currentStep === 'set-password' && (
            <SetPasswordStep
              patientId={recoveryData.patientId!}
              healthId={recoveryData.healthId!}
              resetToken={recoveryData.resetToken!}
              onNext={handlePasswordReset}
              onBack={() => setCurrentStep('otp-verification')}
            />
          )}

          {currentStep === 'success' && (
            <SuccessStep onContinue={handleBackToLogin} />
          )}
        </div>

        <div className="absolute bottom-4 text-center w-full pb-16">
          <p className="text-gray-500 text-sm">© 2024 Eye Hospital. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
