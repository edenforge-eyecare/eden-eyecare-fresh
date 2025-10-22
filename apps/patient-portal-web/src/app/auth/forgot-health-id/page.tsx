'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import VerifyIdentityStep from './components/VerifyIdentityStep';
import OTPVerificationStep from './components/OTPVerificationStep';
import NoContactStep from './components/NoContactStep';
import HealthIDDisplayStep from './components/HealthIDDisplayStep';

type Step = 'verify-identity' | 'otp-verification' | 'no-contact' | 'display-health-id';

interface RecoveryData {
  patientId?: string;
  hasEmail?: boolean;
  hasPhone?: boolean;
  maskedEmail?: string | null;
  maskedPhone?: string | null;
  deliveryMethod?: 'sms' | 'email';
  contact?: string;
  healthId?: string;
  patientName?: string;
}

export default function ForgotHealthIDPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<Step>('verify-identity');
  const [recoveryData, setRecoveryData] = useState<RecoveryData>({});

  const handleIdentityVerified = (data: RecoveryData) => {
    setRecoveryData({ ...recoveryData, ...data });
    if (data.hasEmail || data.hasPhone) {
      setCurrentStep('otp-verification');
    } else {
      setCurrentStep('no-contact');
    }
  };

  const handleOTPVerified = (data: RecoveryData) => {
    setRecoveryData({ ...recoveryData, ...data });
    setCurrentStep('display-health-id');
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
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold mb-4">Account Recovery</h2>
          <p className="text-emerald-100 text-lg">
            Securely recover your Health ID with identity verification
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
          {currentStep === 'verify-identity' && (
            <VerifyIdentityStep
              onNext={handleIdentityVerified}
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
              onBack={() => setCurrentStep('verify-identity')}
            />
          )}

          {currentStep === 'no-contact' && (
            <NoContactStep onBack={handleBackToLogin} />
          )}

          {currentStep === 'display-health-id' && (
            <HealthIDDisplayStep
              healthId={recoveryData.healthId!}
              patientName={recoveryData.patientName}
              onContinue={handleBackToLogin}
            />
          )}
        </div>

        <div className="absolute bottom-4 text-center w-full pb-16">
          <p className="text-gray-500 text-sm">© 2024 Eye Hospital. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}
