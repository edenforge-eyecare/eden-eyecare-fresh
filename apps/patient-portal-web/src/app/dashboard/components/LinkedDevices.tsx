"use client";

import { Watch, Stethoscope } from "lucide-react";

interface Device {
  id: number;
  name: string;
  model: string;
  icon: string;
}

interface LinkedDevicesProps {
  devices: Device[];
}

const iconMap = {
  watch: Watch,
  stethoscope: Stethoscope,
};

export default function LinkedDevices({ devices }: LinkedDevicesProps) {
  return (
    <div className="bg-white rounded-2xl p-6 mt-6">
      <h2 className="text-lg font-bold text-gray-900 mb-4">Linked Device</h2>

      <div className="space-y-3">
        {devices.map((device) => {
          const Icon = iconMap[device.icon as keyof typeof iconMap];
          
          return (
            <div
              key={device.id}
              className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition cursor-pointer"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-gray-200">
                <Icon className="w-6 h-6 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{device.name}</h3>
                <p className="text-sm text-gray-500">{device.model}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
