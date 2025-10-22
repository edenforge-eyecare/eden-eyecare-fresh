'use client';

import { useState, useEffect } from 'react';
import { FileText, Calendar, AlertCircle, Download, Eye } from 'lucide-react';
import { labResultsStorage } from '../../../../lib/localStorage';
import type { LabResult } from '../../../../lib/mockData';

type FilterType = 'all' | 'recent' | 'abnormal';

const statusColors = {
  normal: 'bg-emerald-100 text-emerald-700 border-emerald-300',
  abnormal: 'bg-red-100 text-red-700 border-red-300',
  pending: 'bg-yellow-100 text-yellow-700 border-yellow-300',
};

export default function LabResultsPage() {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [labResults, setLabResults] = useState<LabResult[]>([]);
  const [selectedResult, setSelectedResult] = useState<LabResult | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const results = labResultsStorage.getAll();
    setLabResults(results);
  }, []);

  const filterResults = (filter: FilterType) => {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    let filtered = labResults;

    // Apply filter
    switch (filter) {
      case 'recent':
        filtered = filtered.filter(result => new Date(result.date) >= thirtyDaysAgo);
        break;
      case 'abnormal':
        filtered = filtered.filter(result => result.status === 'abnormal');
        break;
    }

    // Apply search
    if (searchQuery) {
      filtered = filtered.filter(result =>
        result.testName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        result.orderedBy.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredResults = filterResults(activeFilter);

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
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Lab Results</h1>
          <p className="text-gray-600">View and download your laboratory test results</p>
        </div>

        {/* Search Bar */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6 p-6">
          <div className="relative">
            <FileText className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by test name or doctor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 w-full pl-12 pr-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setActiveFilter('all')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeFilter === 'all'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All Results
              </button>
              <button
                onClick={() => setActiveFilter('recent')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeFilter === 'recent'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Recent (30 days)
              </button>
              <button
                onClick={() => setActiveFilter('abnormal')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeFilter === 'abnormal'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Abnormal
                {labResults.filter(r => r.status === 'abnormal').length > 0 && (
                  <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-red-500 text-white">
                    {labResults.filter(r => r.status === 'abnormal').length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Results List */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-6">
            {filteredResults.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  No lab results found
                </h3>
                <p className="text-gray-600">
                  {activeFilter === 'abnormal'
                    ? "You don't have any abnormal results."
                    : activeFilter === 'recent'
                    ? "You don't have any results from the last 30 days."
                    : "You don't have any lab results yet."}
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredResults.map((result) => (
                  <div
                    key={result.id}
                    className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                    onClick={() => setSelectedResult(result)}
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
                      {/* Left Section */}
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                            result.status === 'abnormal' 
                              ? 'bg-red-100' 
                              : result.status === 'pending'
                              ? 'bg-yellow-100'
                              : 'bg-emerald-100'
                          }`}>
                            {result.status === 'abnormal' ? (
                              <AlertCircle className="w-5 h-5 text-red-600" />
                            ) : (
                              <FileText className={`w-5 h-5 ${
                                result.status === 'pending' ? 'text-yellow-600' : 'text-emerald-600'
                              }`} />
                            )}
                          </div>
                          
                          <div className="flex-1">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">
                              {result.testName}
                            </h3>
                            <p className="text-sm text-gray-600 mb-2">{result.category}</p>
                            
                            <div className="flex items-center gap-2 text-sm text-gray-700">
                              <Calendar className="w-4 h-4 text-gray-400" />
                              {formatDate(result.date)}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Section */}
                      <div className="flex flex-col items-start lg:items-end gap-2">
                        <span
                          className={`px-3 py-1 rounded-lg text-sm font-semibold border ${
                            statusColors[result.status]
                          }`}
                        >
                          {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
                        </span>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedResult(result);
                            }}
                            className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
                          >
                            <Eye className="w-4 h-4 mr-2" />
                            View
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center"
                          >
                            <Download className="w-4 h-4 mr-2" />
                            PDF
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Detail Modal */}
        {selectedResult && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedResult.testName}</h2>
                  <button
                    onClick={() => setSelectedResult(null)}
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
                  <h3 className="text-sm font-semibold text-gray-700 mb-2">Test Information</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Category:</span>
                      <span className="font-semibold text-gray-900">{selectedResult.category}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-semibold text-gray-900">{formatDate(selectedResult.date)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-2 py-1 rounded text-sm font-semibold ${
                        statusColors[selectedResult.status]
                      }`}>
                        {selectedResult.status.charAt(0).toUpperCase() + selectedResult.status.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>

                {selectedResult.status !== 'pending' && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Results</h3>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-600 text-sm">
                        Detailed test results and values would be displayed here in a production environment.
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex gap-3">
                  <button className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </button>
                  {selectedResult.category === 'Imaging' && (
                    <button className="flex-1 h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200 inline-flex items-center justify-center">
                      <Eye className="w-4 h-4 mr-2" />
                      View Imaging
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
