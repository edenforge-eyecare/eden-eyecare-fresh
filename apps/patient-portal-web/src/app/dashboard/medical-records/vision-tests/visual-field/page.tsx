"use client";

import { useState } from "react";
import {
  Calendar,
  Download,
  Printer,
  Share2,
  Info,
  TrendingDown,
  TrendingUp,
  Minus,
  AlertTriangle,
  CheckCircle,
  Eye,
} from "lucide-react";

interface VisualFieldTest {
  id: string;
  date: string;
  eye: "OD" | "OS";
  testType: string;
  strategy: string;
  duration: string;
  reliability: "Excellent" | "Good" | "Fair" | "Poor";
  mdValue: number;
  psdValue: number;
  vfiValue: number;
  fixationLosses: string;
  falsePositives: string;
  falseNegatives: string;
  notes: string;
}

export default function VisualFieldTestPage() {
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [comparisonMode, setComparisonMode] = useState(false);

  const mockTests: VisualFieldTest[] = [
    {
      id: "1",
      date: "2025-10-15",
      eye: "OD",
      testType: "Central 24-2",
      strategy: "SITA Standard",
      duration: "4:32",
      reliability: "Excellent",
      mdValue: -2.45,
      psdValue: 2.12,
      vfiValue: 96,
      fixationLosses: "0/13",
      falsePositives: "1%",
      falseNegatives: "2%",
      notes: "Stable findings compared to previous test",
    },
    {
      id: "2",
      date: "2025-07-10",
      eye: "OD",
      testType: "Central 24-2",
      strategy: "SITA Standard",
      duration: "4:18",
      reliability: "Good",
      mdValue: -2.12,
      psdValue: 2.08,
      vfiValue: 97,
      fixationLosses: "1/14",
      falsePositives: "2%",
      falseNegatives: "1%",
      notes: "Slight improvement in superior field",
    },
    {
      id: "3",
      date: "2025-04-05",
      eye: "OD",
      testType: "Central 24-2",
      strategy: "SITA Standard",
      duration: "4:45",
      reliability: "Good",
      mdValue: -1.98,
      psdValue: 2.05,
      vfiValue: 97,
      fixationLosses: "0/12",
      falsePositives: "0%",
      falseNegatives: "3%",
      notes: "Baseline test - Normal limits",
    },
  ];

  const handleTestSelection = (testId: string) => {
    if (selectedTests.includes(testId)) {
      setSelectedTests(selectedTests.filter((id) => id !== testId));
    } else {
      if (selectedTests.length < 3) {
        setSelectedTests([...selectedTests, testId]);
      }
    }
  };

  const getReliabilityColor = (reliability: string) => {
    switch (reliability) {
      case "Excellent":
        return "bg-green-100 text-green-700 border-green-200";
      case "Good":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "Fair":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Poor":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getTrendIcon = (current: number, previous: number) => {
    if (current < previous) return <TrendingDown className="w-4 h-4 text-red-600" />;
    if (current > previous) return <TrendingUp className="w-4 h-4 text-green-600" />;
    return <Minus className="w-4 h-4 text-gray-600" />;
  };

  const generateVisualFieldPattern = (mdValue: number) => {
    const gridSize = 8;
    const pattern = [];
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const baseValue = 30 + Math.random() * 5;
        const defect = mdValue < -5 ? Math.random() * 15 : 0;
        pattern.push(baseValue - defect);
      }
    }
    return pattern;
  };

  const getValueColor = (value: number) => {
    if (value >= 28) return "bg-white";
    if (value >= 25) return "bg-gray-100";
    if (value >= 20) return "bg-yellow-100";
    if (value >= 15) return "bg-orange-200";
    if (value >= 10) return "bg-red-200";
    return "bg-red-400";
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 lg:p-6">
      <div className="max-w-[1800px] mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Visual Field Test Results</h1>
          <p className="text-gray-600">
            View and compare your visual field test results to monitor progression over time
          </p>
        </div>

        {/* Test Selection */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Your Test History</h2>
            <button
              onClick={() => setComparisonMode(!comparisonMode)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition ${
                comparisonMode
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {comparisonMode ? "Exit Comparison" : "Compare Tests"}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {mockTests.map((test) => (
              <div
                key={test.id}
                onClick={() => comparisonMode && handleTestSelection(test.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedTests.includes(test.id)
                    ? "border-emerald-500 bg-emerald-50"
                    : comparisonMode
                    ? "border-gray-300 hover:border-emerald-300 cursor-pointer"
                    : "border-gray-200"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-semibold text-gray-900">
                    {new Date(test.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </span>
                  <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                    {test.eye}
                  </span>
                </div>
                <div className="space-y-2 mb-3">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Test Type:</span>
                    <span className="font-medium text-gray-900">{test.testType}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Strategy:</span>
                    <span className="font-medium text-gray-900">{test.strategy}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">Duration:</span>
                    <span className="font-medium text-gray-900">{test.duration}</span>
                  </div>
                </div>
                <div
                  className={`px-2 py-1 rounded border text-xs font-medium text-center ${getReliabilityColor(
                    test.reliability
                  )}`}
                >
                  {test.reliability} Reliability
                </div>
              </div>
            ))}
          </div>

          {comparisonMode && selectedTests.length > 0 && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-700">
                <Info className="w-4 h-4 inline mr-1" />
                Selected {selectedTests.length} test{selectedTests.length > 1 ? "s" : ""} for comparison
                (max 3)
              </p>
            </div>
          )}
        </div>

        {/* Side-by-Side Comparison */}
        {selectedTests.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            {selectedTests.map((testId) => {
              const test = mockTests.find((t) => t.id === testId);
              if (!test) return null;

              const pattern = generateVisualFieldPattern(test.mdValue);

              return (
                <div key={test.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">
                        {new Date(test.date).toLocaleDateString()}
                      </h3>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded">
                        {test.eye}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600">{test.testType}</p>
                  </div>

                  {/* Visual Field Pattern */}
                  <div className="mb-4 p-4 bg-black rounded-lg">
                    <div className="grid grid-cols-8 gap-1">
                      {pattern.map((value, index) => (
                        <div
                          key={index}
                          className={`aspect-square ${getValueColor(value)} rounded-sm transition-all`}
                          title={`${Math.round(value)} dB`}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-gray-600">Mean Deviation (MD)</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {test.mdValue} dB
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-emerald-600 h-2 rounded-full"
                          style={{ width: `${Math.max(0, 100 + test.mdValue * 5)}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-gray-600">Pattern St Dev (PSD)</span>
                        <span className="text-sm font-semibold text-gray-900">
                          {test.psdValue} dB
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${Math.min(100, test.psdValue * 20)}%` }}
                        />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs text-gray-600">Visual Field Index (VFI)</span>
                        <span className="text-sm font-semibold text-gray-900">{test.vfiValue}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-purple-600 h-2 rounded-full"
                          style={{ width: `${test.vfiValue}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Reliability Indicators */}
                  <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Fixation Losses:</span>
                      <span className="font-medium text-gray-900">{test.fixationLosses}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">False Positives:</span>
                      <span className="font-medium text-gray-900">{test.falsePositives}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">False Negatives:</span>
                      <span className="font-medium text-gray-900">{test.falseNegatives}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Progression Analysis */}
        {selectedTests.length >= 2 && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-emerald-600" />
              Progression Analysis
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* MD Trend */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Mean Deviation Trend</h3>
                <div className="space-y-2">
                  {selectedTests.map((testId, index) => {
                    const test = mockTests.find((t) => t.id === testId);
                    if (!test) return null;

                    const prevTest =
                      index > 0 ? mockTests.find((t) => t.id === selectedTests[index - 1]) : null;

                    return (
                      <div key={test.id} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-20">
                          {new Date(test.date).toLocaleDateString("en-US", { month: "short", year: "2-digit" })}
                        </span>
                        <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                          <div
                            className="absolute top-0 left-0 h-full bg-emerald-600 rounded-full"
                            style={{ width: `${Math.max(0, 100 + test.mdValue * 5)}%` }}
                          />
                          <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-900">
                            {test.mdValue} dB
                          </span>
                        </div>
                        {prevTest && getTrendIcon(test.mdValue, prevTest.mdValue)}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* VFI Trend */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">Visual Field Index Trend</h3>
                <div className="space-y-2">
                  {selectedTests.map((testId, index) => {
                    const test = mockTests.find((t) => t.id === testId);
                    if (!test) return null;

                    const prevTest =
                      index > 0 ? mockTests.find((t) => t.id === selectedTests[index - 1]) : null;

                    return (
                      <div key={test.id} className="flex items-center gap-2">
                        <span className="text-xs text-gray-500 w-20">
                          {new Date(test.date).toLocaleDateString("en-US", { month: "short", year: "2-digit" })}
                        </span>
                        <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                          <div
                            className="absolute top-0 left-0 h-full bg-purple-600 rounded-full"
                            style={{ width: `${test.vfiValue}%` }}
                          />
                          <span className="absolute inset-0 flex items-center justify-center text-xs font-medium text-gray-900">
                            {test.vfiValue}%
                          </span>
                        </div>
                        {prevTest && getTrendIcon(test.vfiValue, prevTest.vfiValue)}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Overall Assessment */}
              <div className="p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-semibold text-green-900 mb-2">Overall Assessment</h3>
                    <p className="text-xs text-green-700 mb-2">
                      Your visual field tests show stable results with minimal progression.
                    </p>
                    <ul className="text-xs text-green-700 space-y-1">
                      <li>• MD change: -0.47 dB over 6 months</li>
                      <li>• VFI remains stable at 96-97%</li>
                      <li>• No significant sensitivity loss detected</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Patient-Friendly Explanation */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-600" />
            Understanding Your Visual Field Test
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">What is a Visual Field Test?</h3>
              <p className="text-sm text-gray-700 mb-3">
                A visual field test measures your peripheral (side) vision and detects any blind spots or
                areas of vision loss. It's essential for monitoring conditions like glaucoma.
              </p>

              <h3 className="text-sm font-semibold text-gray-900 mb-2">Key Metrics Explained</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>
                  <strong className="text-gray-900">Mean Deviation (MD):</strong> Measures overall
                  sensitivity. Values close to 0 are normal; negative values indicate vision loss.
                </li>
                <li>
                  <strong className="text-gray-900">Visual Field Index (VFI):</strong> Percentage of
                  remaining visual function (100% is perfect, 0% is complete loss).
                </li>
                <li>
                  <strong className="text-gray-900">Pattern Standard Deviation (PSD):</strong> Measures
                  irregularity in your visual field.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-2">Color Pattern Guide</h3>
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white border border-gray-300 rounded" />
                  <span className="text-sm text-gray-700">Normal sensitivity (&gt;28 dB)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 border border-gray-300 rounded" />
                  <span className="text-sm text-gray-700">Mild reduction (25-28 dB)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-100 border border-gray-300 rounded" />
                  <span className="text-sm text-gray-700">Moderate reduction (20-25 dB)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-orange-200 border border-gray-300 rounded" />
                  <span className="text-sm text-gray-700">Significant reduction (15-20 dB)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-red-400 border border-gray-300 rounded" />
                  <span className="text-sm text-gray-700">Severe reduction (&lt;10 dB)</span>
                </div>
              </div>

              <div className="p-3 bg-amber-50 rounded-lg border border-amber-200">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700">
                    Regular visual field testing is crucial for detecting early vision changes. Contact your
                    eye care provider if you notice any sudden changes in your peripheral vision.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 justify-end">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium text-sm">
            <Download className="w-4 h-4" />
            Download Report
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium text-sm">
            <Printer className="w-4 h-4" />
            Print
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition font-medium text-sm">
            <Share2 className="w-4 h-4" />
            Share with Provider
          </button>
        </div>
      </div>
    </div>
  );
}
