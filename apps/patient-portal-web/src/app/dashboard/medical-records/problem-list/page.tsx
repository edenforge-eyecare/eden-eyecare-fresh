"use client";

import { AlertCircle, CheckCircle, Clock, Info } from 'lucide-react';
import { useState } from 'react';

type ProblemStatus = 'Active' | 'Resolved' | 'Monitoring';

export default function ProblemListPage() {
  const [filter, setFilter] = useState<'all' | ProblemStatus>('all');

  const problems = [
    {
      id: 1,
      condition: 'Myopia (Nearsightedness)',
      icdCode: 'H52.1',
      status: 'Active' as ProblemStatus,
      onsetDate: '2020-03-15',
      diagnosedBy: 'Dr. Sarah Johnson, MD',
      severity: 'Moderate',
      notes: 'Requires corrective lenses for distance vision'
    },
    {
      id: 2,
      condition: 'Dry Eye Syndrome',
      icdCode: 'H04.12',
      status: 'Monitoring' as ProblemStatus,
      onsetDate: '2024-08-22',
      diagnosedBy: 'Dr. Michael Chen, OD',
      severity: 'Mild',
      notes: 'Managed with artificial tears and environmental modifications'
    },
    {
      id: 3,
      condition: 'Seasonal Allergic Conjunctivitis',
      icdCode: 'H10.45',
      status: 'Resolved' as ProblemStatus,
      onsetDate: '2024-04-10',
      resolvedDate: '2024-06-15',
      diagnosedBy: 'Dr. Sarah Johnson, MD',
      severity: 'Mild',
      notes: 'Resolved with antihistamine eye drops'
    }
  ];

  const filteredProblems = filter === 'all' 
    ? problems 
    : problems.filter(p => p.status === filter);

  const getStatusIcon = (status: ProblemStatus) => {
    switch (status) {
      case 'Active':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'Monitoring':
        return <Clock className="w-5 h-5 text-orange-600" />;
      case 'Resolved':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
  };

  const getStatusColor = (status: ProblemStatus) => {
    switch (status) {
      case 'Active':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'Monitoring':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      case 'Resolved':
        return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Severe':
        return 'bg-red-100 text-red-700';
      case 'Moderate':
        return 'bg-orange-100 text-orange-700';
      case 'Mild':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="p-6 ">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Problem List</h1>
        <p className="text-gray-600">
          Your current and past eye health conditions
        </p>
      </div>

      {/* Info Banner */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <div className="flex items-start gap-3">
          <Info className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-semibold text-blue-900 text-sm mb-1">About Your Problem List</h4>
            <p className="text-blue-800 text-sm">
              This list includes all diagnosed eye conditions. Active problems require ongoing care, while monitoring indicates conditions being tracked over time.
            </p>
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white rounded-lg border border-gray-200 p-1 mb-6 inline-flex gap-1">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            filter === 'all' 
              ? 'bg-emerald-600 text-white' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          All ({problems.length})
        </button>
        <button
          onClick={() => setFilter('Active')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            filter === 'Active' 
              ? 'bg-emerald-600 text-white' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Active ({problems.filter(p => p.status === 'Active').length})
        </button>
        <button
          onClick={() => setFilter('Monitoring')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            filter === 'Monitoring' 
              ? 'bg-emerald-600 text-white' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Monitoring ({problems.filter(p => p.status === 'Monitoring').length})
        </button>
        <button
          onClick={() => setFilter('Resolved')}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
            filter === 'Resolved' 
              ? 'bg-emerald-600 text-white' 
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          Resolved ({problems.filter(p => p.status === 'Resolved').length})
        </button>
      </div>

      {/* Problem Cards */}
      <div className="space-y-4">
        {filteredProblems.map((problem) => (
          <div key={problem.id} className="bg-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow duration-200">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start gap-3">
                  {getStatusIcon(problem.status)}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {problem.condition}
                    </h3>
                    <p className="text-sm text-gray-600">ICD-10: {problem.icdCode}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(problem.status)}`}>
                    {problem.status}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(problem.severity)}`}>
                    {problem.severity}
                  </span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-gray-200">
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase">Onset Date</label>
                  <p className="text-sm text-gray-900 mt-1">
                    {new Date(problem.onsetDate).toLocaleDateString('en-US', { 
                      month: 'long', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
                {problem.resolvedDate && (
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase">Resolved Date</label>
                    <p className="text-sm text-gray-900 mt-1">
                      {new Date(problem.resolvedDate).toLocaleDateString('en-US', { 
                        month: 'long', 
                        day: 'numeric', 
                        year: 'numeric' 
                      })}
                    </p>
                  </div>
                )}
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase">Diagnosed By</label>
                  <p className="text-sm text-gray-900 mt-1">{problem.diagnosedBy}</p>
                </div>
              </div>

              {/* Notes */}
              {problem.notes && (
                <div className="mt-4 bg-gray-50 rounded-lg p-4">
                  <label className="text-xs font-medium text-gray-500 uppercase block mb-1">Clinical Notes</label>
                  <p className="text-sm text-gray-700">{problem.notes}</p>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredProblems.length === 0 && (
        <div className="bg-gray-50 rounded-lg border border-gray-200 p-12 text-center">
          <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No problems found</h3>
          <p className="text-gray-600">
            {filter === 'all' 
              ? 'Your problem list is empty' 
              : `No ${filter.toLowerCase()} problems found`}
          </p>
        </div>
      )}
    </div>
  );
}
