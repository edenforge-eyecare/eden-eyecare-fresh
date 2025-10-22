"use client";

import { Eye, Activity, Grid3x3, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function VisionTestsPage() {
  const tests = [
    {
      id: 1,
      name: 'Visual Field Test',
      description: 'Peripheral vision testing to detect blind spots and vision loss',
      icon: Grid3x3,
      href: '/dashboard/medical-records/vision-tests/visual-field',
      color: 'emerald',
      available: true
    },
    {
      id: 2,
      name: 'Visual Acuity Test',
      description: 'Standard eye chart testing for clarity of vision at various distances',
      icon: Eye,
      href: '/dashboard/medical-records/vision-tests/visual-acuity',
      color: 'blue',
      available: false
    },
    {
      id: 3,
      name: 'Color Vision Test',
      description: 'Ishihara plates and other tests for color blindness detection',
      icon: Activity,
      href: '/dashboard/medical-records/vision-tests/color-vision',
      color: 'purple',
      available: false
    },
    {
      id: 4,
      name: 'Contrast Sensitivity',
      description: 'Tests ability to distinguish between fine increments of light versus dark',
      icon: TrendingUp,
      href: '/dashboard/medical-records/vision-tests/contrast',
      color: 'orange',
      available: false
    }
  ];

  return (
    <div className="p-6 ">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Vision Tests</h1>
        <p className="text-gray-600">
          View and track your vision test results over time
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {tests.map((test) => {
          const Icon = test.icon;
          const colorClasses = {
            emerald: 'bg-emerald-100 text-emerald-600',
            blue: 'bg-blue-100 text-blue-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600'
          };

          const content = (
            <div className={`bg-white rounded-lg border border-gray-200 p-6 ${test.available ? 'hover:shadow-lg hover:border-emerald-300 cursor-pointer' : 'opacity-60'} transition-all duration-200`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${colorClasses[test.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{test.name}</h3>
                    {!test.available && (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        Coming Soon
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 text-sm">{test.description}</p>
                  {test.available && (
                    <div className="mt-4 text-emerald-600 text-sm font-medium flex items-center gap-2">
                      View Results
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );

          return test.available ? (
            <Link key={test.id} href={test.href}>
              {content}
            </Link>
          ) : (
            <div key={test.id}>{content}</div>
          );
        })}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
        <div className="flex items-start gap-4">
          <div className="bg-blue-100 p-2 rounded-lg">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h4 className="font-semibold text-blue-900 mb-1">About Vision Tests</h4>
            <p className="text-blue-800 text-sm">
              Regular vision testing helps detect changes in your eyesight early. Results are shared with your eye care provider and stored securely in your medical records.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
