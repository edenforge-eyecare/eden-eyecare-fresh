'use client';

import { Activity, ChevronRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { labResultsStorage } from '../../../../../lib/localStorage';
import type { LabResult } from '../../../../../lib/mockData';

export default function LabResultsCard() {
  const [recentResults, setRecentResults] = useState<LabResult[]>([]);

  useEffect(() => {
    const results = labResultsStorage.getAll();
    const sorted = [...results].sort((a, b) => 
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    setRecentResults(sorted.slice(0, 3));
  }, []);

  const getStatusIcon = (status: string) => {
    if (status === 'abnormal') {
      return <AlertCircle className="w-5 h-5 text-red-500" />;
    }
    return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      'normal': 'bg-emerald-100 text-emerald-700',
      'abnormal': 'bg-red-100 text-red-700',
      'pending': 'bg-yellow-100 text-yellow-700',
    };
    return colors[status as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
          <Activity className="w-5 h-5 text-blue-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Lab Results</h3>
          <p className="text-sm text-gray-500">Recent tests</p>
        </div>
      </div>

      {recentResults.length > 0 ? (
        <div className="space-y-3">
          {recentResults.map((result) => (
            <div
              key={result.id}
              className="group cursor-pointer p-3 rounded-lg border border-gray-200 hover:border-emerald-300 hover:shadow-sm transition"
            >
              <div className="flex items-start gap-3">
                {getStatusIcon(result.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-medium text-gray-900 text-sm group-hover:text-emerald-600 transition">
                      {result.testName}
                    </p>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${getStatusColor(result.status)}`}>
                      {result.status.charAt(0).toUpperCase() + result.status.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mb-1">{result.category}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-gray-500">{formatDate(result.date)}</p>
                    <p className="text-xs text-gray-600">by {result.orderedBy}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}

          <button className="w-full h-11 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-base rounded-lg hover:bg-emerald-50 transition mt-4">
            View All Results
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <Activity className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm">No lab results yet</p>
        </div>
      )}
    </div>
  );
}
