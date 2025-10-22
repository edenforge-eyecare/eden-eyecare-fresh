'use client';

import { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { linkedDevicesStorage } from '../../../../../lib/localStorage';

type MetricType = 'blood-pressure' | 'visual-acuity' | 'iop' | 'glucose';

export default function HealthTrendChart() {
  const [activeMetric, setActiveMetric] = useState<MetricType>('blood-pressure');
  const [chartData, setChartData] = useState<any[]>([]);

  useEffect(() => {
    const devices = linkedDevicesStorage.getAll();
    
    if (activeMetric === 'blood-pressure') {
      const bpDevice = devices.find(d => d.type === 'bp-monitor');
      if (bpDevice) {
        const bpReadings = bpDevice.readings
          .filter(r => r.type === 'blood-pressure')
          .slice(-7)
          .map(r => ({
            date: new Date(r.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            systolic: r.value.systolic,
            diastolic: r.value.diastolic,
            value: r.value.systolic,
          }));
        setChartData(bpReadings);
      } else {
        setChartData([
          { date: 'Jan 1', systolic: 120, diastolic: 80, value: 120 },
          { date: 'Jan 8', systolic: 118, diastolic: 78, value: 118 },
          { date: 'Jan 15', systolic: 122, diastolic: 82, value: 122 },
          { date: 'Jan 22', systolic: 119, diastolic: 79, value: 119 },
          { date: 'Jan 29', systolic: 121, diastolic: 81, value: 121 },
          { date: 'Feb 5', systolic: 120, diastolic: 80, value: 120 },
          { date: 'Today', systolic: 120, diastolic: 80, value: 120 },
        ]);
      }
    } else if (activeMetric === 'glucose') {
      setChartData([
        { date: 'Jan 1', value: 95 },
        { date: 'Jan 8', value: 102 },
        { date: 'Jan 15', value: 98 },
        { date: 'Jan 22', value: 105 },
        { date: 'Jan 29', value: 100 },
        { date: 'Feb 5', value: 97 },
        { date: 'Today', value: 128 },
      ]);
    } else if (activeMetric === 'visual-acuity') {
      setChartData([
        { date: '6 months ago', value: 20 },
        { date: '5 months ago', value: 20 },
        { date: '4 months ago', value: 22 },
        { date: '3 months ago', value: 22 },
        { date: '2 months ago', value: 24 },
        { date: '1 month ago', value: 25 },
        { date: 'Today', value: 25 },
      ]);
    } else {
      setChartData([
        { date: '6 months ago', value: 14 },
        { date: '5 months ago', value: 15 },
        { date: '4 months ago', value: 14 },
        { date: '3 months ago', value: 15 },
        { date: '2 months ago', value: 14 },
        { date: '1 month ago', value: 15 },
        { date: 'Today', value: 14 },
      ]);
    }
  }, [activeMetric]);

  const metrics = [
    { id: 'blood-pressure' as MetricType, label: 'Blood Pressure', unit: 'mmHg', color: '#10b981' },
    { id: 'visual-acuity' as MetricType, label: 'Visual Acuity', unit: '/20', color: '#6366f1' },
    { id: 'iop' as MetricType, label: 'IOP', unit: 'mmHg', color: '#f59e0b' },
    { id: 'glucose' as MetricType, label: 'Glucose', unit: 'mg/dL', color: '#ef4444' },
  ];

  const activeMetricData = metrics.find(m => m.id === activeMetric);
  const latestValue = chartData.length > 0 ? chartData[chartData.length - 1].value : 0;
  const previousValue = chartData.length > 1 ? chartData[chartData.length - 2].value : latestValue;
  const change = latestValue - previousValue;
  const changePercent = previousValue !== 0 ? ((change / previousValue) * 100).toFixed(1) : '0';

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
          <Activity className="w-5 h-5 text-emerald-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Health Trends</h3>
          <p className="text-sm text-gray-500">Track your vitals</p>
        </div>
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {metrics.map((metric) => (
          <button
            key={metric.id}
            onClick={() => setActiveMetric(metric.id)}
            className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeMetric === metric.id
                ? 'bg-emerald-100 text-emerald-700'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {metric.label}
          </button>
        ))}
      </div>

      <div className="mb-4">
        <div className="flex items-baseline gap-2 mb-1">
          <span className="text-3xl font-bold text-gray-900">
            {activeMetric === 'blood-pressure' && chartData.length > 0
              ? `${chartData[chartData.length - 1].systolic}/${chartData[chartData.length - 1].diastolic}`
              : activeMetric === 'visual-acuity'
              ? `20/${latestValue}`
              : latestValue
            }
          </span>
          <span className="text-sm text-gray-500">{activeMetricData?.unit}</span>
        </div>
        <div className="flex items-center gap-1">
          {change > 0 ? (
            <>
              <TrendingUp className="w-4 h-4 text-red-500" />
              <span className="text-sm text-red-600">+{changePercent}%</span>
            </>
          ) : change < 0 ? (
            <>
              <TrendingDown className="w-4 h-4 text-emerald-500" />
              <span className="text-sm text-emerald-600">{changePercent}%</span>
            </>
          ) : (
            <>
              <Minus className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-600">No change</span>
            </>
          )}
          <span className="text-sm text-gray-500 ml-1">from last reading</span>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <LineChart data={chartData} margin={{ top: 5, right: 5, bottom: 5, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="date" 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#d1d5db"
          />
          <YAxis 
            tick={{ fontSize: 12, fill: '#6b7280' }}
            stroke="#d1d5db"
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#fff', 
              border: '1px solid #e5e7eb', 
              borderRadius: '8px',
              fontSize: '12px'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="value" 
            stroke={activeMetricData?.color} 
            strokeWidth={2}
            dot={{ fill: activeMetricData?.color, r: 4 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-3 gap-3 pt-3 border-t border-gray-100">
        <div>
          <p className="text-xs text-gray-500 mb-1">Recent</p>
          <p className="text-sm font-medium text-gray-900">{latestValue}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Highest</p>
          <p className="text-sm font-medium text-gray-900">
            {Math.max(...chartData.map(d => d.value))}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">Lowest</p>
          <p className="text-sm font-medium text-gray-900">
            {Math.min(...chartData.map(d => d.value))}
          </p>
        </div>
      </div>
    </div>
  );
}
