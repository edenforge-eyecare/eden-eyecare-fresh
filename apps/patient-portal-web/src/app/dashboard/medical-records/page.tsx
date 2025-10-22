'use client';

import { useState, useEffect } from 'react';
import { FileText, Calendar, User, ChevronDown, ChevronUp, Download } from 'lucide-react';
import { medicalRecordsStorage } from '../../../../lib/localStorage';
import type { MedicalRecord } from '../../../../lib/mockData';

export default function MedicalRecordsPage() {
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [expandedRecord, setExpandedRecord] = useState<string | null>(null);
  const [filterDoctor, setFilterDoctor] = useState<string>('all');
  const [filterSpecialty, setFilterSpecialty] = useState<string>('all');

  useEffect(() => {
    const allRecords = medicalRecordsStorage.getAll();
    setRecords(allRecords);
  }, []);

  const doctors = Array.from(new Set(records.map(r => r.doctorName)));
  const specialties = Array.from(new Set(records.map(r => r.specialty)));

  const filteredRecords = records.filter(record => {
    if (filterDoctor !== 'all' && record.doctorName !== filterDoctor) return false;
    if (filterSpecialty !== 'all' && record.specialty !== filterSpecialty) return false;
    return true;
  }).sort((a, b) => new Date(b.visitDate).getTime() - new Date(a.visitDate).getTime());

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Medical Records</h1>
          <p className="text-gray-600">View your complete medical history and visit records</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Filter by Doctor
                </label>
                <select
                  value={filterDoctor}
                  onChange={(e) => setFilterDoctor(e.target.value)}
                  className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                >
                  <option value="all">All Doctors</option>
                  {doctors.map(doctor => (
                    <option key={doctor} value={doctor}>Dr. {doctor}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Filter by Specialty
                </label>
                <select
                  value={filterSpecialty}
                  onChange={(e) => setFilterSpecialty(e.target.value)}
                  className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
                >
                  <option value="all">All Specialties</option>
                  {specialties.map(specialty => (
                    <option key={specialty} value={specialty}>{specialty}</option>
                  ))}
                </select>
              </div>

              <div className="flex items-end">
                <button
                  onClick={() => {
                    setFilterDoctor('all');
                    setFilterSpecialty('all');
                  }}
                  className="h-12 w-full px-4 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200"
                >
                  Reset Filters
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline View */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-6">
            {filteredRecords.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No medical records found
                </h3>
                <p className="text-gray-600">
                  {filterDoctor !== 'all' || filterSpecialty !== 'all'
                    ? 'Try adjusting your filters.'
                    : "You don't have any medical records yet."}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredRecords.map((record, index) => (
                  <div key={record.id} className="relative">
                    {/* Timeline line */}
                    {index < filteredRecords.length - 1 && (
                      <div className="absolute left-6 top-16 bottom-0 w-0.5 bg-gray-200" />
                    )}

                    <div className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow duration-200 relative z-10 bg-white">
                      {/* Header */}
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                          <FileText className="w-6 h-6" />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 mb-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {record.visitType} Visit
                            </h3>
                            <div className="flex items-center text-sm text-gray-600">
                              <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                              {formatDate(record.visitDate)}
                            </div>
                          </div>
                          
                          <div className="flex flex-wrap gap-4 text-sm text-gray-700">
                            <div className="flex items-center">
                              <User className="w-4 h-4 mr-2 text-emerald-600" />
                              Dr. {record.doctorName} - {record.specialty}
                            </div>
                          </div>
                        </div>

                        <button
                          onClick={() => setExpandedRecord(expandedRecord === record.id ? null : record.id)}
                          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                        >
                          {expandedRecord === record.id ? (
                            <ChevronUp className="w-5 h-5 text-gray-600" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-600" />
                          )}
                        </button>
                      </div>

                      {/* Collapsed Summary */}
                      {expandedRecord !== record.id && (
                        <div className="pl-16">
                          <p className="text-gray-700 font-semibold mb-1">Chief Complaint:</p>
                          <p className="text-gray-600">{record.chiefComplaint}</p>
                          
                          {record.diagnosis && (
                            <div className="mt-3">
                              <p className="text-gray-700 font-semibold mb-1">Diagnosis:</p>
                              <p className="text-gray-600">{record.diagnosis}</p>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Expanded Details */}
                      {expandedRecord === record.id && (
                        <div className="pl-16 space-y-4 border-t border-gray-200 pt-4 mt-4">
                          <div>
                            <h4 className="text-sm font-semibold text-gray-700 mb-2">Chief Complaint</h4>
                            <p className="text-gray-900">{record.chiefComplaint}</p>
                          </div>

                          {record.diagnosis && (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Diagnosis</h4>
                              <div className="bg-gray-50 rounded-lg p-4">
                                <p className="text-gray-900">{record.diagnosis}</p>
                              </div>
                            </div>
                          )}

                          {record.treatmentPlan && (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Treatment Plan</h4>
                              <p className="text-gray-900">{record.treatmentPlan}</p>
                            </div>
                          )}

                          {record.vitals && (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Vitals</h4>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600">Blood Pressure</p>
                                  <p className="text-base font-semibold text-gray-900">{record.vitals.bloodPressure}</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600">Heart Rate</p>
                                  <p className="text-base font-semibold text-gray-900">{record.vitals.heartRate} bpm</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600">Temperature</p>
                                  <p className="text-base font-semibold text-gray-900">{record.vitals.temperature}°F</p>
                                </div>
                                <div className="bg-gray-50 rounded-lg p-3">
                                  <p className="text-xs text-gray-600">Weight</p>
                                  <p className="text-base font-semibold text-gray-900">{record.vitals.weight} lbs</p>
                                </div>
                              </div>
                            </div>
                          )}

                          {record.prescriptionsIssued && record.prescriptionsIssued.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Prescriptions Issued</h4>
                              <div className="bg-gray-50 rounded-lg p-4">
                                <ul className="list-disc list-inside text-gray-900 space-y-1">
                                  {record.prescriptionsIssued.map((prescription, idx) => (
                                    <li key={idx}>{prescription}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}

                          {record.notes && (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Doctor's Notes</h4>
                              <div className="bg-gray-50 rounded-lg p-4">
                                <p className="text-gray-900">{record.notes}</p>
                              </div>
                            </div>
                          )}

                          {record.attachments && record.attachments.length > 0 && (
                            <div>
                              <h4 className="text-sm font-semibold text-gray-700 mb-2">Attachments</h4>
                              <div className="space-y-2">
                                {record.attachments.map((attachment, idx) => (
                                  <div key={idx} className="flex items-center justify-between bg-gray-50 rounded-lg p-3">
                                    <span className="text-gray-900">{attachment}</span>
                                    <button className="text-emerald-600 hover:text-emerald-700 font-semibold text-sm">
                                      View
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex gap-3 pt-4">
                            <button className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                              <Download className="w-4 h-4 mr-2" />
                              Download PDF
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
