"use client";

import { FileText, Calendar, User, Download } from 'lucide-react';
import { useState } from 'react';

export default function VisitSummariesPage() {
  const [selectedYear, setSelectedYear] = useState('2025');

  const visits = [
    {
      id: 1,
      date: '2025-10-15',
      provider: 'Dr. Sarah Johnson, MD',
      specialty: 'Ophthalmology',
      visitType: 'Annual Eye Exam',
      chiefComplaint: 'Routine checkup',
      diagnosis: ['Mild Myopia', 'Healthy Retina'],
      prescriptionUpdated: true,
      status: 'Completed'
    },
    {
      id: 2,
      date: '2025-08-22',
      provider: 'Dr. Michael Chen, OD',
      specialty: 'Optometry',
      visitType: 'Follow-up',
      chiefComplaint: 'Dry eyes',
      diagnosis: ['Dry Eye Syndrome'],
      prescriptionUpdated: false,
      status: 'Completed'
    },
    {
      id: 3,
      date: '2025-03-10',
      provider: 'Dr. Sarah Johnson, MD',
      specialty: 'Ophthalmology',
      visitType: 'Glaucoma Screening',
      chiefComplaint: 'Family history of glaucoma',
      diagnosis: ['Normal Eye Pressure', 'No Signs of Glaucoma'],
      prescriptionUpdated: false,
      status: 'Completed'
    }
  ];

  const years = ['2025', '2024', '2023', '2022'];

  const filteredVisits = selectedYear === 'All' 
    ? visits 
    : visits.filter(visit => visit.date.startsWith(selectedYear));

  return (
    <div className="p-6 ">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Visit Summaries</h1>
        <p className="text-gray-600">
          Review detailed summaries of your eye care appointments
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Filter by Year:</label>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
          <div className="ml-auto text-sm text-gray-600">
            {filteredVisits.length} visits found
          </div>
        </div>
      </div>

      {/* Visit Cards */}
      <div className="space-y-4">
        {filteredVisits.map((visit) => (
          <div key={visit.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-4">
                  <div className="bg-emerald-100 p-3 rounded-lg">
                    <FileText className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {visit.visitType}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(visit.date).toLocaleDateString('en-US', { 
                          month: 'long', 
                          day: 'numeric', 
                          year: 'numeric' 
                        })}
                      </div>
                      <div className="flex items-center gap-1">
                        <User className="w-4 h-4" />
                        {visit.provider}
                      </div>
                    </div>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 text-emerald-600 border border-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors">
                  <Download className="w-4 h-4" />
                  <span className="text-sm font-medium">Download</span>
                </button>
              </div>

              {/* Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-200">
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase">Chief Complaint</label>
                  <p className="text-sm text-gray-900 mt-1">{visit.chiefComplaint}</p>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase">Diagnosis</label>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {visit.diagnosis.map((diag, idx) => (
                      <span key={idx} className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                        {diag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {visit.prescriptionUpdated && (
                <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded-lg p-3">
                  <p className="text-sm text-emerald-800 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Prescription updated during this visit
                  </p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredVisits.length === 0 && (
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-12 text-center">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No visit summaries found</h3>
          <p className="text-gray-600">
            Visit summaries will appear here after your appointments
          </p>
        </div>
      )}
    </div>
  );
}
