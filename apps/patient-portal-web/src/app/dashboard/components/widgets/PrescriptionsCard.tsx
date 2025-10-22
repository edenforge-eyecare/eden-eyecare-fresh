'use client';

import { Pill, ChevronRight, RefreshCw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { prescriptionsStorage } from '../../../../../lib/localStorage';
import type { Prescription } from '../../../../../lib/mockData';

export default function PrescriptionsCard() {
  const [activePrescriptions, setActivePrescriptions] = useState<Prescription[]>([]);
  const [nextRefillDate, setNextRefillDate] = useState<string | null>(null);

  useEffect(() => {
    const prescriptions = prescriptionsStorage.getAll();
    const active = prescriptions.filter(p => p.status === 'active');
    setActivePrescriptions(active);

    if (active.length > 0) {
      const dates = active
        .filter(p => p.endDate)
        .map(p => new Date(p.endDate!).getTime())
        .sort((a, b) => a - b);
      
      if (dates.length > 0) {
        setNextRefillDate(new Date(dates[0]).toISOString().split('T')[0]);
      }
    }
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const getDaysUntilRefill = (dateString: string) => {
    const refillDate = new Date(dateString);
    const now = new Date();
    const diffMs = refillDate.getTime() - now.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
          <Pill className="w-5 h-5 text-purple-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Prescriptions</h3>
          <p className="text-sm text-gray-500">{activePrescriptions.length} active</p>
        </div>
      </div>

      {activePrescriptions.length > 0 ? (
        <div className="space-y-4">
          <div className="space-y-2">
            {activePrescriptions.slice(0, 2).map((prescription) => (
              <div
                key={prescription.id}
                className="p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:shadow-sm transition cursor-pointer"
              >
                <div className="flex items-start justify-between mb-1">
                  <p className="font-medium text-gray-900 text-sm">
                    {prescription.medicationName}
                  </p>
                  {prescription.refillsRemaining > 0 && (
                    <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                      {prescription.refillsRemaining} refills
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-600 mb-1">{prescription.dosage} - {prescription.frequency}</p>
                <p className="text-xs text-gray-500">Prescribed by {prescription.prescribedBy}</p>
              </div>
            ))}
          </div>

          {nextRefillDate && (
            <div className="pt-3 border-t border-gray-100">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Next refill due</span>
                <span className="font-medium text-gray-900">{formatDate(nextRefillDate)}</span>
              </div>
              {getDaysUntilRefill(nextRefillDate) <= 7 && (
                <p className="text-xs text-amber-600 mt-1">
                  Refill needed in {getDaysUntilRefill(nextRefillDate)} days
                </p>
              )}
            </div>
          )}

          <button className="w-full h-11 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-purple-600 text-white px-4 rounded-lg hover:from-purple-600 hover:to-purple-700 transition font-medium text-base shadow-md">
            <RefreshCw className="w-4 h-4" />
            Request Refill
          </button>

          <button className="w-full h-11 flex items-center justify-center gap-2 text-purple-600 hover:text-purple-700 font-medium text-base rounded-lg hover:bg-purple-50 transition">
            View All Prescriptions
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <Pill className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">No active prescriptions</p>
        </div>
      )}
    </div>
  );
}
