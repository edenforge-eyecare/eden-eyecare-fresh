"use client";

import { Camera, Scan, Image, Layers } from 'lucide-react';
import Link from 'next/link';

export default function EyeImagingPage() {
  const imagingTypes = [
    {
      id: 1,
      name: 'OCT Scans',
      description: 'Optical Coherence Tomography - detailed cross-sectional images of retinal layers',
      icon: Layers,
      href: '/dashboard/medical-records/imaging/oct',
      color: 'emerald',
      available: true,
      count: 4
    },
    {
      id: 2,
      name: 'Fundus Photography',
      description: 'Color photographs of the back of your eye including retina and optic nerve',
      icon: Camera,
      href: '/dashboard/medical-records/imaging/fundus',
      color: 'blue',
      available: true,
      count: 8
    },
    {
      id: 3,
      name: 'Corneal Topography',
      description: 'Detailed mapping of the corneal surface curvature and shape',
      icon: Scan,
      href: '/dashboard/medical-records/imaging/topography',
      color: 'purple',
      available: false
    },
    {
      id: 4,
      name: 'Fluorescein Angiography',
      description: 'Imaging of blood vessels in the retina using fluorescent dye',
      icon: Image,
      href: '/dashboard/medical-records/imaging/angiography',
      color: 'orange',
      available: false
    }
  ];

  return (
    <div className="p-6 ">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Eye Imaging</h1>
        <p className="text-gray-600">
          View diagnostic images and scans of your eyes
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {imagingTypes.map((imaging) => {
          const Icon = imaging.icon;
          const colorClasses = {
            emerald: 'bg-emerald-100 text-emerald-600',
            blue: 'bg-blue-100 text-blue-600',
            purple: 'bg-purple-100 text-purple-600',
            orange: 'bg-orange-100 text-orange-600'
          };

          const content = (
            <div className={`bg-white rounded-lg border border-gray-200 p-6 ${imaging.available ? 'hover:shadow-lg hover:border-emerald-300 cursor-pointer' : 'opacity-60'} transition-all duration-200`}>
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${colorClasses[imaging.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{imaging.name}</h3>
                    {imaging.available && imaging.count ? (
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded font-medium">
                        {imaging.count} images
                      </span>
                    ) : !imaging.available ? (
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        Coming Soon
                      </span>
                    ) : null}
                  </div>
                  <p className="text-gray-600 text-sm">{imaging.description}</p>
                  {imaging.available && (
                    <div className="mt-4 text-emerald-600 text-sm font-medium flex items-center gap-2">
                      View Images
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );

          return imaging.available ? (
            <Link key={imaging.id} href={imaging.href}>
              {content}
            </Link>
          ) : (
            <div key={imaging.id}>{content}</div>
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
            <h4 className="font-semibold text-blue-900 mb-1">About Eye Imaging</h4>
            <p className="text-blue-800 text-sm">
              Advanced imaging helps your ophthalmologist diagnose and monitor eye conditions. All images are captured using state-of-the-art equipment and reviewed by certified specialists.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
