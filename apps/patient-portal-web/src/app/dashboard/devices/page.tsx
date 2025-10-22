'use client';

import { useState, useEffect } from 'react';
import { Watch, Activity, Bluetooth, Battery, Calendar, Plus } from 'lucide-react';
import { linkedDevicesStorage } from '../../../../lib/localStorage';
import type { LinkedDevice } from '../../../../lib/mockData';

const deviceIcons: Record<string, typeof Watch> = {
  'smart-watch': Watch,
  'bp-monitor': Activity,
  'glucose-meter': Activity,
  'stethoscope': Activity,
};

export default function DevicesPage() {
  const [devices, setDevices] = useState<LinkedDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<LinkedDevice | null>(null);
  const [showPairModal, setShowPairModal] = useState(false);

  useEffect(() => {
    const allDevices = linkedDevicesStorage.getAll();
    setDevices(allDevices);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    return `${diffDays} days ago`;
  };

  const getBatteryColor = (level?: number) => {
    if (!level) return 'text-gray-600';
    if (level >= 70) return 'text-emerald-600';
    if (level >= 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:flex-items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Linked Devices</h1>
            <p className="text-gray-600">Manage your connected health monitoring devices</p>
          </div>
          <button
            onClick={() => setShowPairModal(true)}
            className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
          >
            <Plus className="w-4 h-4 mr-2" />
            Pair New Device
          </button>
        </div>

        {/* Devices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {devices.length === 0 ? (
            <div className="col-span-full text-center py-12 bg-white rounded-xl border border-gray-200">
              <Bluetooth className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No devices connected</h3>
              <p className="text-gray-600 mb-4">Connect your health devices to track vital signs automatically</p>
              <button
                onClick={() => setShowPairModal(true)}
                className="h-11 px-6 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Pair Your First Device
              </button>
            </div>
          ) : (
            devices.map((device) => {
              const IconComponent = deviceIcons[device.type] || Watch;
              const batteryColor = getBatteryColor(device.batteryLevel);
              
              return (
                <div
                  key={device.id}
                  onClick={() => setSelectedDevice(device)}
                  className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 hover:shadow-md transition-shadow duration-200 cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                      <IconComponent className="w-6 h-6 text-white" />
                    </div>
                    <div className={`flex items-center gap-1 ${batteryColor}`}>
                      <Battery className="w-5 h-5" />
                      <span className="text-xs font-semibold">{device.batteryLevel || 0}%</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-gray-900 mb-1">{device.name}</h3>
                  <p className="text-sm text-gray-600 mb-4">{device.type.replace('-', ' ')}</p>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-gray-700">
                      <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                      Last sync: {formatDate(device.lastSync)}
                    </div>
                    <div className="flex items-center text-gray-700">
                      <Bluetooth className="w-4 h-4 mr-2 text-emerald-600" />
                      {device.status === 'connected' ? 'Connected' : device.status}
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedDevice(device);
                    }}
                    className="w-full mt-4 h-11 px-4 text-base border-2 border-emerald-500 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-all duration-200"
                  >
                    View Details
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Device Detail Modal */}
        {selectedDevice && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">{selectedDevice.name}</h2>
                  <button
                    onClick={() => setSelectedDevice(null)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Device Type:</span>
                    <span className="font-semibold text-gray-900">{selectedDevice.type.replace('-', ' ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Manufacturer:</span>
                    <span className="font-semibold text-gray-900">{selectedDevice.manufacturer}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Model:</span>
                    <span className="font-semibold text-gray-900">{selectedDevice.model}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Battery Level:</span>
                    <span className="font-semibold text-gray-900">{selectedDevice.batteryLevel || 0}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Last Sync:</span>
                    <span className="font-semibold text-gray-900">{formatDate(selectedDevice.lastSync)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className="font-semibold text-gray-900">{selectedDevice.status}</span>
                  </div>
                </div>

                {selectedDevice.readings && selectedDevice.readings.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Latest Reading</h3>
                    <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg p-6 text-white">
                      <p className="text-sm opacity-90 mb-1">Current Reading</p>
                      <p className="text-4xl font-bold">{selectedDevice.readings[0].value} {selectedDevice.readings[0].unit}</p>
                      <p className="text-sm opacity-90 mt-2">
                        Recorded {formatDate(selectedDevice.readings[0].timestamp)}
                      </p>
                    </div>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Recent Readings</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    {selectedDevice.readings && selectedDevice.readings.length > 0 ? (
                      <div className="space-y-2">
                        {selectedDevice.readings.slice(0, 5).map((reading, idx) => (
                          <div key={idx} className="flex justify-between items-center p-2 bg-white rounded">
                            <span className="text-sm text-gray-700">{reading.value} {reading.unit}</span>
                            <span className="text-xs text-gray-500">{formatDate(reading.timestamp)}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-600">
                        No readings available yet. Sync your device to see data.
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200">
                    Sync Now
                  </button>
                  <button className="flex-1 h-11 px-4 text-base border-2 border-red-300 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition-all duration-200">
                    Unpair Device
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Pair Device Modal */}
        {showPairModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
              <div className="border-b border-gray-200 p-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-gray-900">Pair New Device</h2>
                  <button
                    onClick={() => setShowPairModal(false)}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Select Device Type
                  </label>
                  <select className="h-12 w-full px-4 text-base border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:ring-0 transition-colors">
                    <option value="">Choose device type...</option>
                    <option value="smart-watch">Smart Watch</option>
                    <option value="bp-monitor">Blood Pressure Monitor</option>
                    <option value="glucose-meter">Glucose Meter</option>
                    <option value="stethoscope">Digital Stethoscope</option>
                  </select>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-blue-900 mb-2">Pairing Instructions</h3>
                  <ol className="list-decimal list-inside text-sm text-blue-800 space-y-1">
                    <li>Turn on your device's Bluetooth</li>
                    <li>Make your device discoverable</li>
                    <li>Click "Start Pairing" below</li>
                    <li>Follow on-screen instructions</li>
                  </ol>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => setShowPairModal(false)}
                    className="flex-1 h-11 px-4 text-base border-2 border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all duration-200"
                  >
                    Cancel
                  </button>
                  <button className="flex-1 h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center">
                    <Bluetooth className="w-4 h-4 mr-2" />
                    Start Pairing
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
