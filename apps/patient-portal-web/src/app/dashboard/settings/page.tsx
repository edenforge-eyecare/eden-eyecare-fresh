'use client';

import { useState, useEffect } from 'react';
import { Bell, Moon, Sun, FileText, Shield } from 'lucide-react';

interface NotificationPreferences {
  appointments: { email: boolean; sms: boolean };
  messages: { email: boolean; sms: boolean };
  billing: { email: boolean; sms: boolean };
  labResults: { email: boolean; sms: boolean };
  pharmacy: { email: boolean; sms: boolean };
  optical: { email: boolean; sms: boolean };
}

export default function SettingsPage() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [notifications, setNotifications] = useState<NotificationPreferences>({
    appointments: { email: true, sms: true },
    messages: { email: true, sms: false },
    billing: { email: true, sms: false },
    labResults: { email: true, sms: true },
    pharmacy: { email: false, sms: false },
    optical: { email: false, sms: false },
  });

  const [consents, setConsents] = useState({
    dataSharing: true,
    marketing: false,
    research: false,
  });

  const toggleNotification = (category: keyof NotificationPreferences, type: 'email' | 'sms') => {
    setNotifications(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [type]: !prev[category][type]
      }
    }));
  };

  const toggleConsent = (type: keyof typeof consents) => {
    setConsents(prev => ({
      ...prev,
      [type]: !prev[type]
    }));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('notification-preferences', JSON.stringify(notifications));
    localStorage.setItem('consents', JSON.stringify(consents));
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  };

  useEffect(() => {
    const savedPreferences = localStorage.getItem('notification-preferences');
    const savedConsents = localStorage.getItem('consents');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedPreferences) setNotifications(JSON.parse(savedPreferences));
    if (savedConsents) setConsents(JSON.parse(savedConsents));
    if (savedTheme) setIsDarkMode(savedTheme === 'dark');
  }, []);

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Settings</h1>
          <p className="text-gray-600">Manage your preferences and account settings</p>
        </div>

        {/* Theme Settings */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              {isDarkMode ? <Moon className="w-5 h-5 mr-2" /> : <Sun className="w-5 h-5 mr-2" />}
              Appearance
            </h2>
            
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
              <div>
                <h3 className="font-semibold text-gray-900">Dark Mode</h3>
                <p className="text-sm text-gray-600">Use dark theme throughout the portal</p>
              </div>
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                  isDarkMode ? 'bg-emerald-600' : 'bg-gray-300'
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                    isDarkMode ? 'translate-x-7' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* Notification Preferences */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Bell className="w-5 h-5 mr-2" />
              Notification Preferences
            </h2>
            <p className="text-sm text-gray-600 mb-6">Choose how you want to be notified</p>

            <div className="space-y-4">
              {/* Appointments */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">Appointments</h3>
                    <p className="text-sm text-gray-600">Reminders and confirmations</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.appointments.email}
                      onChange={() => toggleNotification('appointments', 'email')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.appointments.sms}
                      onChange={() => toggleNotification('appointments', 'sms')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">SMS</span>
                  </label>
                </div>
              </div>

              {/* Messages */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">Messages</h3>
                    <p className="text-sm text-gray-600">New messages from providers</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.messages.email}
                      onChange={() => toggleNotification('messages', 'email')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.messages.sms}
                      onChange={() => toggleNotification('messages', 'sms')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">SMS</span>
                  </label>
                </div>
              </div>

              {/* Billing */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">Billing</h3>
                    <p className="text-sm text-gray-600">Invoices and payment reminders</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.billing.email}
                      onChange={() => toggleNotification('billing', 'email')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.billing.sms}
                      onChange={() => toggleNotification('billing', 'sms')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">SMS</span>
                  </label>
                </div>
              </div>

              {/* Lab Results */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">Lab Results</h3>
                    <p className="text-sm text-gray-600">When test results are available</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.labResults.email}
                      onChange={() => toggleNotification('labResults', 'email')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.labResults.sms}
                      onChange={() => toggleNotification('labResults', 'sms')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">SMS</span>
                  </label>
                </div>
              </div>

              {/* Pharmacy */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">Pharmacy Orders</h3>
                    <p className="text-sm text-gray-600">Order updates and tracking</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.pharmacy.email}
                      onChange={() => toggleNotification('pharmacy', 'email')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.pharmacy.sms}
                      onChange={() => toggleNotification('pharmacy', 'sms')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">SMS</span>
                  </label>
                </div>
              </div>

              {/* Optical Shop */}
              <div className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">Optical Shop Orders</h3>
                    <p className="text-sm text-gray-600">Eyewear order updates</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.optical.email}
                      onChange={() => toggleNotification('optical', 'email')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">Email</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={notifications.optical.sms}
                      onChange={() => toggleNotification('optical', 'sms')}
                      className="w-5 h-5 text-emerald-600 rounded"
                    />
                    <span className="text-sm text-gray-700">SMS</span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Consent Management */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Shield className="w-5 h-5 mr-2" />
              Privacy & Consents
            </h2>
            <p className="text-sm text-gray-600 mb-6">Manage your data sharing preferences</p>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Data Sharing for Treatment</h3>
                  <p className="text-sm text-gray-600">Share medical data with healthcare providers for treatment purposes</p>
                  <p className="text-xs text-gray-500 mt-1">Last updated: Jan 15, 2025</p>
                </div>
                <button
                  onClick={() => toggleConsent('dataSharing')}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    consents.dataSharing ? 'bg-emerald-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      consents.dataSharing ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Marketing Communications</h3>
                  <p className="text-sm text-gray-600">Receive promotional offers and health tips</p>
                  <p className="text-xs text-gray-500 mt-1">Last updated: Never</p>
                </div>
                <button
                  onClick={() => toggleConsent('marketing')}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    consents.marketing ? 'bg-emerald-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      consents.marketing ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">Research Participation</h3>
                  <p className="text-sm text-gray-600">Allow use of anonymized data for medical research</p>
                  <p className="text-xs text-gray-500 mt-1">Last updated: Never</p>
                </div>
                <button
                  onClick={() => toggleConsent('research')}
                  className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                    consents.research ? 'bg-emerald-600' : 'bg-gray-300'
                  }`}
                >
                  <span
                    className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                      consents.research ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <div className="flex justify-end">
            <button
              onClick={handleSavePreferences}
              className="h-11 px-6 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200"
            >
              Save All Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
