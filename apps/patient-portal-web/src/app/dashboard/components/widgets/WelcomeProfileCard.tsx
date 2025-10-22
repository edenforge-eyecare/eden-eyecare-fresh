'use client';

import { User } from 'lucide-react';
import { useEffect, useState } from 'react';
import { patientStorage } from '../../../../../lib/localStorage';
import type { Patient } from '../../../../../lib/mockData';

export default function WelcomeProfileCard() {
  const [patient, setPatient] = useState<Patient | null>(null);

  useEffect(() => {
    const data = patientStorage.get();
    setPatient(data);
  }, []);

  if (!patient) return null;

  const maskHealthId = (id: string) => {
    const parts = id.split('-');
    if (parts.length < 3) return id;
    return `${parts[0]}-${parts[1]}-***${parts[parts.length - 1].slice(-4)}`;
  };

  const getLastLoginText = () => {
    const loginDate = new Date(patient.lastLogin);
    const now = new Date();
    const diffMs = now.getTime() - loginDate.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    
    if (diffHours < 1) return 'Just now';
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Welcome back, {patient.firstName}!
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Health ID: {maskHealthId(patient.healthId)}
          </p>
        </div>
        {patient.profilePhoto ? (
          <img
            src={patient.profilePhoto}
            alt={patient.firstName}
            className="w-16 h-16 rounded-full object-cover"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center">
            <User className="w-8 h-8 text-white" />
          </div>
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Profile Completeness</span>
          <span className="font-semibold text-gray-900">{patient.profileCompleteness}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-emerald-500 to-teal-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${patient.profileCompleteness}%` }}
          />
        </div>
        {patient.profileCompleteness < 100 && (
          <p className="text-xs text-gray-500">
            Complete your profile to get personalized health recommendations
          </p>
        )}
      </div>

      <div className="mt-4 pt-4 border-t border-gray-100">
        <p className="text-xs text-gray-500">
          Last login: {getLastLoginText()}
        </p>
      </div>
    </div>
  );
}
