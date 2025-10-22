import React from 'react';

interface ProgressBarProps {
  currentStep: number;
  totalSteps: number;
}

export default function ProgressBar({ currentStep, totalSteps }: ProgressBarProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="flex items-center gap-3 mb-8 w-full max-w-2xl mx-auto">
      <div className="flex-1 bg-gray-200 rounded-full h-4">
        <div
          className="h-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 transition-all duration-300 ease-out"
          style={{ 
            width: `${progress}%`
          }}
        />
      </div>
      <p className="text-xs text-gray-500 whitespace-nowrap min-w-[2rem] text-right">
        {currentStep}/{totalSteps}
      </p>
    </div>
  );
}
