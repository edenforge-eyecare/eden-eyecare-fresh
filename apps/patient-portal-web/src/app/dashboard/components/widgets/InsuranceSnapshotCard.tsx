'use client';

import { Shield, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { insurancePoliciesStorage } from '../../../../../lib/localStorage';
import type { InsurancePolicy } from '../../../../../lib/mockData';

export default function InsuranceSnapshotCard() {
  const [primaryPolicy, setPrimaryPolicy] = useState<InsurancePolicy | null>(null);

  useEffect(() => {
    const policies = insurancePoliciesStorage.getAll();
    const active = policies.find(p => p.status === 'active' && p.type === 'Medical');
    if (active) {
      setPrimaryPolicy(active);
    } else if (policies.length > 0) {
      setPrimaryPolicy(policies[0]);
    }
  }, []);

  if (!primaryPolicy) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Insurance</h3>
            <p className="text-sm text-gray-500">No policy added</p>
          </div>
        </div>
        <button className="w-full h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition font-medium text-base">
          Add Insurance Policy
        </button>
      </div>
    );
  }

  const coveragePercentage = Math.round(
    ((primaryPolicy.coverageDetails.deductibleMet / primaryPolicy.coverageDetails.deductible) +
    (primaryPolicy.coverageDetails.outOfPocketMet / primaryPolicy.coverageDetails.outOfPocketMax)) / 2 * 100
  );

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
          <Shield className="w-5 h-5 text-indigo-600" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">Insurance</h3>
          <p className="text-sm text-gray-500">{primaryPolicy.type} Coverage</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
          primaryPolicy.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-700'
        }`}>
          {primaryPolicy.status.charAt(0).toUpperCase() + primaryPolicy.status.slice(1)}
        </span>
      </div>

      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-gray-700">{primaryPolicy.carrier}</p>
          <p className="text-xs text-gray-500">{primaryPolicy.policyName}</p>
          <p className="text-xs text-gray-500 mt-1">Member ID: {primaryPolicy.memberId}</p>
        </div>

        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <span className="text-gray-600">Coverage Used</span>
            <span className="font-semibold text-gray-900">{coveragePercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${coveragePercentage}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-500">Deductible Met</p>
            <p className="text-sm font-medium text-gray-900">
              {formatCurrency(primaryPolicy.coverageDetails.deductibleMet)} / {formatCurrency(primaryPolicy.coverageDetails.deductible)}
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Out-of-Pocket</p>
            <p className="text-sm font-medium text-gray-900">
              {formatCurrency(primaryPolicy.coverageDetails.outOfPocketMet)} / {formatCurrency(primaryPolicy.coverageDetails.outOfPocketMax)}
            </p>
          </div>
        </div>

        <button className="w-full h-11 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-base rounded-lg hover:bg-emerald-50 transition">
          View Policy Details
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
