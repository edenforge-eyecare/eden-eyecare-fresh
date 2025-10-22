"use client";

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Dot } from "recharts";
import { ChevronDown } from "lucide-react";

interface BloodPressureData {
  day: string;
  value: number;
  label: string;
}

interface BloodPressureChartProps {
  data: BloodPressureData[];
  stats: {
    recent: { value: string; date: string };
    highest: { value: string; date: string };
    lowest: { value: string; date: string };
  };
}

const CustomDot = (props: any) => {
  const { cx, cy, payload } = props;
  
  if (payload.day === "Wednesday") {
    return (
      <g>
        <circle cx={cx} cy={cy} r={6} fill="#10b981" stroke="#fff" strokeWidth={2} />
        <circle cx={cx} cy={cy} r={10} fill="none" stroke="#10b981" strokeWidth={1} opacity={0.3} />
      </g>
    );
  }
  
  return null;
};

export default function BloodPressureChart({ data, stats }: BloodPressureChartProps) {
  return (
    <div className="bg-white rounded-2xl p-6">
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-gray-900">Blood Pressure History</h2>
          <button className="flex items-center gap-1 px-3 py-1 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition">
            <ChevronDown className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-gray-500">12 - 18 May 2022</p>
      </div>

      <div className="h-64 mb-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
            <XAxis 
              dataKey="label" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#9ca3af', fontSize: 12 }}
              domain={[60, 90]}
              ticks={[60, 70, 80, 90]}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#fff', 
                border: '1px solid #e5e7eb',
                borderRadius: '8px',
                padding: '8px 12px'
              }}
            />
            <Line 
              type="monotone" 
              dataKey="value" 
              stroke="#10b981" 
              strokeWidth={3}
              dot={<CustomDot />}
              activeDot={{ r: 6, fill: '#10b981' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{stats.recent.value}</p>
            <p className="text-xs text-gray-500">{stats.recent.date}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{stats.highest.value}</p>
            <p className="text-xs text-gray-500">{stats.highest.date}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center">
            <div className="w-3 h-3 rounded-full bg-teal-600"></div>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{stats.lowest.value}</p>
            <p className="text-xs text-gray-500">{stats.lowest.date}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
