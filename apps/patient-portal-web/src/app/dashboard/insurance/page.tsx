'use client';

import { useState, useEffect } from 'react';
import { Shield, FileText, DollarSign, Upload, X, Plus } from 'lucide-react';
import { insurancePoliciesStorage, insuranceClaimsStorage } from '../../../../lib/localStorage';
import type { InsurancePolicy, InsuranceClaim } from '../../../../lib/mockData';

type TabType = 'policies' | 'claims' | 'coverage' | 'documents';

const claimStatusColors = {
  submitted: 'bg-blue-100 text-blue-700 border-blue-300',
  processing: 'bg-yellow-100 text-yellow-700 border-yellow-300',
  approved: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  denied: 'bg-red-100 text-red-700 border-red-300',
  paid: 'bg-green-100 text-green-700 border-green-300',
};

export default function InsurancePage() {
  const [activeTab, setActiveTab] = useState<TabType>('policies');
  const [policies, setPolicies] = useState<InsurancePolicy[]>([]);
  const [claims, setClaims] = useState<InsuranceClaim[]>([]);
  const [showAddPolicyModal, setShowAddPolicyModal] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<InsuranceClaim | null>(null);

  useEffect(() => {
    setPolicies(insurancePoliciesStorage.getAll());
    setClaims(insuranceClaimsStorage.getAll());
  }, []);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const primaryPolicy = policies.find(p => p.status === 'active');

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Insurance</h1>
          <p className="text-gray-600">Manage your insurance policies, claims, and coverage</p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6 overflow-x-auto" role="tablist">
              <button
                onClick={() => setActiveTab('policies')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 whitespace-nowrap ${
                  activeTab === 'policies'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Policies
              </button>
              
              <button
                onClick={() => setActiveTab('claims')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 whitespace-nowrap ${
                  activeTab === 'claims'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Claims
                {claims.filter(c => c.status === 'submitted' || c.status === 'processing').length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-blue-500 text-white">
                    {claims.filter(c => c.status === 'submitted' || c.status === 'processing').length}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setActiveTab('coverage')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 whitespace-nowrap ${
                  activeTab === 'coverage'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Coverage
              </button>
              
              <button
                onClick={() => setActiveTab('documents')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 whitespace-nowrap ${
                  activeTab === 'documents'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Documents
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-6">
            {/* Policies Tab */}
            {activeTab === 'policies' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Your Insurance Policies</h2>
                  <button
                    onClick={() => setShowAddPolicyModal(true)}
                    className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New Policy
                  </button>
                </div>

                {policies.length === 0 ? (
                  <div className="text-center py-12">
                    <Shield className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No insurance policies</h3>
                    <p className="text-gray-600 mb-4">Add your insurance policy to get started</p>
                    <button
                      onClick={() => setShowAddPolicyModal(true)}
                      className="h-11 px-6 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Insurance Policy
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {policies.map((policy) => (
                      <div key={policy.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200">
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-3">
                              <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white">
                                <Shield className="w-6 h-6" />
                              </div>
                              <div>
                                <h3 className="text-lg font-semibold text-gray-900">{policy.policyName}</h3>
                                {policy.status === 'active' && (
                                  <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded">Active</span>
                                )}
                              </div>
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                              <div>
                                <p className="text-gray-600">Member ID</p>
                                <p className="font-semibold text-gray-900">{policy.memberId}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Group #</p>
                                <p className="font-semibold text-gray-900">{policy.groupNumber}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Status</p>
                                <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                                  policy.status === 'active'
                                    ? 'bg-emerald-100 text-emerald-700'
                                    : 'bg-gray-100 text-gray-700'
                                }`}>
                                  {policy.status.charAt(0).toUpperCase() + policy.status.slice(1)}
                                </span>
                              </div>
                              <div>
                                <p className="text-gray-600">Effective Date</p>
                                <p className="font-semibold text-gray-900">{formatDate(policy.effectiveDate)}</p>
                              </div>
                              <div>
                                <p className="text-gray-600">Expiry Date</p>
                                <p className="font-semibold text-gray-900">
                                  {policy.expiryDate ? formatDate(policy.expiryDate) : 'Active'}
                                </p>
                              </div>
                            </div>
                          </div>

                          <button className="h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center">
                            View Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Claims Tab */}
            {activeTab === 'claims' && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-lg font-semibold text-gray-900">Your Claims</h2>
                  <button className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                    <Plus className="w-4 h-4 mr-2" />
                    Submit New Claim
                  </button>
                </div>

                {claims.length === 0 ? (
                  <div className="text-center py-12">
                    <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No claims filed</h3>
                    <p className="text-gray-600">You haven't submitted any insurance claims yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {claims.map((claim) => (
                      <div
                        key={claim.id}
                        onClick={() => setSelectedClaim(claim)}
                        className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                      >
                        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                          <div className="flex-1">
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                                <FileText className="w-5 h-5 text-blue-600" />
                              </div>
                              
                              <div className="flex-1">
                                <h3 className="text-base font-semibold text-gray-900 mb-1">
                                  Claim #{claim.claimNumber}
                                </h3>
                                <p className="text-sm text-gray-600 mb-2">{claim.provider} - {claim.procedureCode}</p>
                                
                                <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                                  <span>Service Date: {formatDate(claim.serviceDate)}</span>
                                  <span>Submitted: {formatDate(claim.submittedDate)}</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="flex flex-col items-start lg:items-end gap-2">
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Billed Amount</p>
                              <p className="text-lg font-bold text-gray-900">{formatCurrency(claim.billedAmount)}</p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-lg text-sm font-semibold border ${
                                claimStatusColors[claim.status as keyof typeof claimStatusColors]
                              }`}
                            >
                              {claim.status.charAt(0).toUpperCase() + claim.status.slice(1)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Coverage Tab */}
            {activeTab === 'coverage' && primaryPolicy && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Coverage Summary - {primaryPolicy.policyName}</h2>
                
                <div className="space-y-6">
                  {/* Deductible */}
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-900">Annual Deductible</h3>
                      <span className="text-sm text-gray-600">
                        {formatCurrency(primaryPolicy.coverageDetails.deductibleMet)} of {formatCurrency(primaryPolicy.coverageDetails.deductible)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${(primaryPolicy.coverageDetails.deductibleMet / primaryPolicy.coverageDetails.deductible) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Out of Pocket Max */}
                  <div className="bg-gray-50 rounded-xl p-5">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-semibold text-gray-900">Out-of-Pocket Maximum</h3>
                      <span className="text-sm text-gray-600">
                        {formatCurrency(primaryPolicy.coverageDetails.outOfPocketMet)} of {formatCurrency(primaryPolicy.coverageDetails.outOfPocketMax)}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className="bg-gradient-to-r from-emerald-500 to-teal-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${(primaryPolicy.coverageDetails.outOfPocketMet / primaryPolicy.coverageDetails.outOfPocketMax) * 100}%` }}
                      />
                    </div>
                  </div>

                  {/* Copay Information */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-4">Copay Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Primary Care Visit</h4>
                        <p className="text-2xl font-bold text-emerald-600">{formatCurrency(primaryPolicy.coverageDetails.copayPrimaryCare)}</p>
                        <p className="text-sm text-gray-600 mt-1">Per visit</p>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <h4 className="text-sm font-semibold text-gray-700 mb-2">Specialist Visit</h4>
                        <p className="text-2xl font-bold text-emerald-600">{formatCurrency(primaryPolicy.coverageDetails.copaySpecialist)}</p>
                        <p className="text-sm text-gray-600 mt-1">Per visit</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Documents Tab */}
            {activeTab === 'documents' && (
              <div>
                <h2 className="text-lg font-semibold text-gray-900 mb-6">Insurance Documents</h2>
                
                <div className="space-y-6">
                  {/* Insurance Card */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-semibold text-gray-900">Insurance Card</h3>
                      <button className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                        <Upload className="w-4 h-4 mr-2" />
                        Upload Card
                      </button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-emerald-500 transition-colors">
                        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Front of Card</p>
                      </div>
                      <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-emerald-500 transition-colors">
                        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Back of Card</p>
                      </div>
                    </div>
                  </div>

                  {/* EOBs */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Explanation of Benefits (EOBs)</h3>
                    <div className="border border-gray-200 rounded-lg p-6 text-center">
                      <FileText className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-600">No EOBs available</p>
                    </div>
                  </div>

                  {/* Authorization Letters */}
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Prior Authorization Letters</h3>
                    <div className="border border-gray-200 rounded-lg p-6 text-center">
                      <FileText className="w-12 h-12 text-gray-300 mx-auto mb-2" />
                      <p className="text-gray-600">No authorization letters</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Add Policy Modal */}
        {showAddPolicyModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Add Insurance Policy</h2>
                  <button
                    onClick={() => setShowAddPolicyModal(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Insurance Provider</label>
                  <input
                    type="text"
                    placeholder="e.g., VSP Vision Care"
                    className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Plan Name</label>
                  <input
                    type="text"
                    placeholder="e.g., VSP Signature Plan"
                    className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Member ID</label>
                    <input
                      type="text"
                      className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Group Number</label>
                    <input
                      type="text"
                      className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Effective Date</label>
                    <input
                      type="date"
                      className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Termination Date (Optional)</label>
                    <input
                      type="date"
                      className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                    />
                  </div>
                </div>

                <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input type="checkbox" className="w-5 h-5 text-emerald-600 rounded" />
                  <span className="text-gray-900 font-semibold">Set as primary insurance</span>
                </label>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowAddPolicyModal(false)}
                    className="flex-1 h-11 px-4 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200">
                    Add Policy
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Claim Detail Modal */}
        {selectedClaim && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Claim Details</h2>
                  <button
                    onClick={() => setSelectedClaim(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-600">Claim Number</p>
                    <p className="text-lg font-semibold text-gray-900">{selectedClaim.claimNumber}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-lg text-sm font-semibold border ${
                      claimStatusColors[selectedClaim.status as keyof typeof claimStatusColors]
                    }`}
                  >
                    {selectedClaim.status.charAt(0).toUpperCase() + selectedClaim.status.slice(1)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Service Date</p>
                    <p className="font-semibold text-gray-900">{formatDate(selectedClaim.serviceDate)}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Submitted On</p>
                    <p className="font-semibold text-gray-900">{formatDate(selectedClaim.submittedDate)}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Service Details</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <p className="text-sm"><span className="font-semibold">Provider:</span> {selectedClaim.provider}</p>
                    <p className="text-sm"><span className="font-semibold">Diagnosis Code:</span> {selectedClaim.diagnosisCode}</p>
                    <p className="text-sm"><span className="font-semibold">Procedure Code:</span> {selectedClaim.procedureCode}</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Claim Summary</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Billed Amount:</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(selectedClaim.billedAmount)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Allowed Amount:</span>
                      <span className="font-semibold text-gray-900">
                        {selectedClaim.allowedAmount ? formatCurrency(selectedClaim.allowedAmount) : 'Pending'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Patient Responsibility:</span>
                      <span className="font-semibold text-gray-900">
                        {selectedClaim.patientResponsibility ? formatCurrency(selectedClaim.patientResponsibility) : 'TBD'}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedClaim(null)}
                  className="w-full h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
