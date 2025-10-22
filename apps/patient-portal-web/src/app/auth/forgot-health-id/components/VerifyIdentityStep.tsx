'use client';

import { useState } from 'react';
import InternationalPhoneInput from '../../components/InternationalPhoneInput';
import ModernDatePicker from '../../components/ModernDatePicker';

interface VerifyIdentityStepProps {
  onNext: (data: any) => void;
  onBack: () => void;
}

export default function VerifyIdentityStep({ onNext, onBack }: VerifyIdentityStepProps) {
  const [contactType, setContactType] = useState<'phone' | 'email'>('phone');
  const [contactValue, setContactValue] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isValidPhone, setIsValidPhone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!contactValue || !dateOfBirth) {
      setError('Please fill in all fields');
      return;
    }

    if (contactType === 'phone' && !isValidPhone) {
      setError('Please enter a valid phone number');
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch('/api/auth/recovery/forgot-health-id/verify-identity', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contactType, contactValue, dateOfBirth }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Identity verification failed');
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
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Forgot Health ID</h1>
      <p className="text-sm text-gray-600 mb-6">Enter your contact information to recover your Health ID</p>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Contact Type
          </label>
          <div className="flex space-x-4">
            <button
              type="button"
              onClick={() => setContactType('phone')}
              className={`flex-1 h-12 rounded-xl border-2 transition-all ${
                contactType === 'phone'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              Phone Number
            </button>
            <button
              type="button"
              onClick={() => setContactType('email')}
              className={`flex-1 h-12 rounded-xl border-2 transition-all ${
                contactType === 'email'
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                  : 'border-gray-300 text-gray-700 hover:border-gray-400'
              }`}
            >
              Email Address
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="contactValue" className="block text-sm font-medium text-gray-700 mb-2">
            {contactType === 'phone' ? 'Phone Number' : 'Email Address'}
          </label>
          {contactType === 'phone' ? (
            <InternationalPhoneInput
              value={contactValue}
              onChange={setContactValue}
              onValidityChange={setIsValidPhone}
            />
          ) : (
            <input
              id="contactValue"
              type="email"
              value={contactValue}
              onChange={(e) => setContactValue(e.target.value)}
              className="w-full h-12 px-4 text-base border-2 border-gray-300 rounded-xl focus:outline-none focus:border-emerald-500 focus:shadow-[0_0_0_3px_rgba(16,185,129,0.1)]"
              placeholder="Enter your email address"
            />
          )}
        </div>

        <div>
          <label htmlFor="dob" className="block text-sm font-medium text-gray-700 mb-2">
            Date of Birth
          </label>
          <ModernDatePicker
            value={dateOfBirth}
            onChange={setDateOfBirth}
            maxDate={new Date().toISOString().split('T')[0]}
            label=""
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
