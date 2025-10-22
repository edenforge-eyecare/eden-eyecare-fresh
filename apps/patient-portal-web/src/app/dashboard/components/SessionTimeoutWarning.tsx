'use client';

import { AlertTriangle, Clock } from 'lucide-react';

interface SessionTimeoutWarningProps {
  isOpen: boolean;
  remainingSeconds: number;
  onExtend: () => void;
  onLogout: () => void;
}

export default function SessionTimeoutWarning({
  isOpen,
  remainingSeconds,
  onExtend,
  onLogout,
}: SessionTimeoutWarningProps) {
  if (!isOpen) return null;

  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm transition-opacity"
        aria-hidden="true"
      />

      {/* Modal */}
      <div 
        className="fixed inset-0 z-[101] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="session-timeout-title"
      >
        <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-in fade-in zoom-in duration-300">
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-8 h-8 text-amber-600" />
            </div>
          </div>

          {/* Title */}
          <h2 
            id="session-timeout-title"
            className="text-2xl font-bold text-gray-900 text-center mb-2"
          >
            Session Timeout Warning
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-center mb-6">
            Your session is about to expire due to inactivity. You will be automatically logged out in:
          </p>

          {/* Countdown */}
          <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl p-6 mb-6 border border-emerald-200">
            <div className="flex items-center justify-center gap-3">
              <Clock className="w-6 h-6 text-emerald-700" />
              <div className="text-4xl font-bold text-emerald-700 tabular-nums">
                {minutes}:{seconds.toString().padStart(2, '0')}
              </div>
            </div>
            <p className="text-center text-emerald-700 text-sm mt-2 font-medium">
              minutes remaining
            </p>
          </div>

          {/* Security Notice */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <p className="text-sm text-gray-600 text-center">
              <strong className="text-gray-900">For your security,</strong> we automatically log you out after 30 minutes of inactivity to protect your health information.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onLogout}
              className="flex-1 px-6 py-3 rounded-lg font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
            >
              Log Out Now
            </button>
            <button
              onClick={onExtend}
              className="flex-1 px-6 py-3 rounded-lg font-medium text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 shadow-lg shadow-emerald-500/30 transition-all duration-200 hover:shadow-xl hover:shadow-emerald-500/40"
              autoFocus
            >
              Stay Logged In
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
