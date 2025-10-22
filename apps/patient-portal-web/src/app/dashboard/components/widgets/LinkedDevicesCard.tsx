'use client';

import { Smartphone, Watch, ChevronRight, Activity } from 'lucide-react';
import { useEffect, useState } from 'react';
import { linkedDevicesStorage } from '../../../../../lib/localStorage';

export default function LinkedDevicesCard() {
  const [deviceCount, setDeviceCount] = useState(0);
  const [lastSyncTime, setLastSyncTime] = useState<string | null>(null);

  useEffect(() => {
    const devices = linkedDevicesStorage.getAll();
    setDeviceCount(devices.length);

    if (devices.length > 0) {
      const syncTimes = devices.map(d => new Date(d.lastSync).getTime());
      const mostRecent = Math.max(...syncTimes);
      setLastSyncTime(new Date(mostRecent).toISOString());
    }
  }, []);

  const formatLastSync = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    return `${diffDays}d ago`;
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
          <Smartphone className="w-5 h-5 text-orange-600" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Linked Devices</h3>
          <p className="text-sm text-gray-500">{deviceCount} connected</p>
        </div>
      </div>

      {deviceCount > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-3">
                <Watch className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700">Smart Watch</p>
                  <p className="text-xs text-gray-500">Heart rate, Activity</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              </div>

              <div className="flex items-center gap-3">
                <Activity className="w-5 h-5 text-gray-400" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-700">BP Monitor</p>
                  <p className="text-xs text-gray-500">Blood pressure</p>
                </div>
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              </div>
            </div>
          </div>

          {lastSyncTime && (
            <div className="pt-3 border-t border-gray-100">
              <p className="text-xs text-gray-500">
                Last sync: {formatLastSync(lastSyncTime)}
              </p>
            </div>
          )}

          <button className="w-full h-11 flex items-center justify-center gap-2 text-emerald-600 hover:text-emerald-700 font-medium text-base rounded-lg hover:bg-emerald-50 transition">
            Manage Devices
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <Smartphone className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 text-sm mb-4">No devices linked yet</p>
          <button className="h-11 bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 rounded-lg hover:from-emerald-600 hover:to-teal-700 transition font-medium text-base">
            Pair New Device
          </button>
        </div>
      )}
    </div>
  );
}
