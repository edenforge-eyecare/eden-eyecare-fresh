'use client';

import { useState, useEffect } from 'react';
import { Pill, Calendar, User, RefreshCw, FileText, Bell } from 'lucide-react';
import { prescriptionsStorage } from '../../../../lib/localStorage';
import type { Prescription } from '../../../../lib/mockData';

type TabType = 'active' | 'expired' | 'all';

export default function PrescriptionsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('active');
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [selectedPrescription, setSelectedPrescription] = useState<Prescription | null>(null);
  const [showRefillModal, setShowRefillModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const allPrescriptions = prescriptionsStorage.getAll();
    setPrescriptions(allPrescriptions);
  }, []);

  const filterPrescriptions = (tab: TabType) => {
    const now = new Date();
    let filtered = prescriptions;

    // Apply tab filter
    switch (tab) {
      case 'active':
        filtered = filtered.filter(rx => rx.endDate ? new Date(rx.endDate) >= now : true);
        break;
      case 'expired':
        filtered = filtered.filter(rx => rx.endDate ? new Date(rx.endDate) < now : false);
        break;
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(rx =>
        rx.medication.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rx.prescribedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        rx.instructions.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredPrescriptions = filterPrescriptions(activeTab);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prescriptions</h1>
          <p className="text-gray-600">Manage your medications and request refills</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 p-6">
          <div className="relative">
            <Pill className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by medication name, doctor, or instructions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full pl-12 pr-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <div className="flex space-x-8 px-6" role="tablist">
              <button
                onClick={() => setActiveTab('active')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'active'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Active
                {filterPrescriptions('active').length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-emerald-100 text-emerald-700">
                    {filterPrescriptions('active').length}
                  </span>
                )}
              </button>
              
              <button
                onClick={() => setActiveTab('expired')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'expired'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Expired
              </button>
              
              <button
                onClick={() => setActiveTab('all')}
                className={`py-4 px-2 border-b-2 font-semibold text-base transition-colors duration-200 ${
                  activeTab === 'all'
                    ? 'border-emerald-500 text-emerald-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                All
              </button>
            </div>
          </div>

          {/* Prescription Cards */}
          <div className="p-6">
            {filteredPrescriptions.length === 0 ? (
              <div className="text-center py-12">
                <Pill className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No {activeTab} prescriptions
                </h3>
                <p className="text-gray-600">
                  {activeTab === 'active' 
                    ? "You don't have any active prescriptions."
                    : activeTab === 'expired'
                    ? "You don't have any expired prescriptions."
                    : "You don't have any prescriptions."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPrescriptions.map((prescription) => (
                  <div
                    key={prescription.id}
                    className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                      {/* Left Section */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                            <Pill className="w-6 h-6" />
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-1">
                              {prescription.medicationName}
                            </h3>
                            <p className="text-gray-600 mb-3">
                              {prescription.dosage} • {prescription.frequency}
                            </p>
                            
                            <div className="flex flex-wrap gap-4 text-sm">
                              <div className="flex items-center text-gray-700">
                                <User className="w-4 h-4 mr-2 text-emerald-600" />
                                Dr. {prescription.prescribedBy}
                              </div>
                              <div className="flex items-center text-gray-700">
                                <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                                {formatDate(prescription.startDate)} {prescription.endDate && `- ${formatDate(prescription.endDate)}`}
                              </div>
                              {prescription.refillsRemaining !== undefined && (
                                <div className="flex items-center text-gray-700">
                                  <RefreshCw className="w-4 h-4 mr-2 text-emerald-600" />
                                  {prescription.refillsRemaining} refills left
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Section */}
                      <div className="flex flex-col items-start lg:items-end gap-3">
                        {activeTab === 'active' && (
                          <div className="flex flex-wrap gap-2">
                            <button
                              onClick={() => {
                                setSelectedPrescription(prescription);
                                setShowRefillModal(true);
                              }}
                              className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                            >
                              <RefreshCw className="w-4 h-4 mr-2" />
                              Request Refill
                            </button>
                            
                            <button
                              onClick={() => setSelectedPrescription(prescription)}
                              className="h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center"
                            >
                              <FileText className="w-4 h-4 mr-2" />
                              Details
                            </button>
                            
                            <button className="h-11 px-4 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200 inline-flex items-center justify-center">
                              <Bell className="w-4 h-4 mr-2" />
                              Reminder
                            </button>
                          </div>
                        )}

                        {activeTab === 'expired' && (
                          <button
                            onClick={() => setSelectedPrescription(prescription)}
                            className="h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center"
                          >
                            View Details
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Refill Modal */}
        {showRefillModal && selectedPrescription && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Request Refill</h2>
                  <button
                    onClick={() => {
                      setShowRefillModal(false);
                      setSelectedPrescription(null);
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{selectedPrescription.medicationName}</h3>
                  <p className="text-sm text-gray-600">{selectedPrescription.dosage}</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Pharmacy
                  </label>
                  <select className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors">
                    <option>CVS Pharmacy - Main St</option>
                    <option>Walgreens - Oak Ave</option>
                    <option>Rite Aid - Elm St</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Delivery Method
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="radio" name="delivery" defaultChecked className="w-4 h-4 text-emerald-600" />
                      <span className="ml-3 text-gray-900">Pickup at pharmacy</span>
                    </label>
                    <label className="flex items-center p-3 border-2 border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                      <input type="radio" name="delivery" className="w-4 h-4 text-emerald-600" />
                      <span className="ml-3 text-gray-900">Home delivery</span>
                    </label>
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => {
                      setShowRefillModal(false);
                      setSelectedPrescription(null);
                    }}
                    className="flex-1 h-11 px-4 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200">
                    Submit Request
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Details Modal */}
        {selectedPrescription && !showRefillModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Prescription Details</h2>
                  <button
                    onClick={() => setSelectedPrescription(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{selectedPrescription.medicationName}</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Dosage:</span>
                      <span className="font-semibold text-gray-900">{selectedPrescription.dosage}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Frequency:</span>
                      <span className="font-semibold text-gray-900">{selectedPrescription.frequency}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Prescribed By:</span>
                      <span className="font-semibold text-gray-900">Dr. {selectedPrescription.prescribedBy}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Start Date:</span>
                      <span className="font-semibold text-gray-900">{formatDate(selectedPrescription.startDate)}</span>
                    </div>
                    {selectedPrescription.endDate && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">End Date:</span>
                        <span className="font-semibold text-gray-900">{formatDate(selectedPrescription.endDate)}</span>
                      </div>
                    )}
                    {selectedPrescription.refillsRemaining !== undefined && (
                      <div className="flex justify-between">
                        <span className="text-gray-600">Refills Remaining:</span>
                        <span className="font-semibold text-gray-900">{selectedPrescription.refillsRemaining}</span>
                      </div>
                    )}
                  </div>
                </div>

                {selectedPrescription.instructions && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Instructions</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-900">{selectedPrescription.instructions}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
