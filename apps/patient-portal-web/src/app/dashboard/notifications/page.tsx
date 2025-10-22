'use client';

import { useState, useEffect } from 'react';
import { Bell, Calendar, FileText, DollarSign, Pill, ShoppingCart, CheckCheck } from 'lucide-react';
import { notificationsStorage } from '../../../../lib/localStorage';
import type { Notification } from '../../../../lib/mockData';

type CategoryType = 'all' | 'appointments' | 'messages' | 'billing' | 'lab-results' | 'pharmacy' | 'optical';

const categoryIcons = {
  appointment: Calendar,
  message: FileText,
  billing: DollarSign,
  'lab-result': FileText,
  prescription: Pill,
  pharmacy: ShoppingCart,
  optical: ShoppingCart,
};

export default function NotificationsPage() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    const allNotifications = notificationsStorage.getAll();
    setNotifications(allNotifications);
  }, []);

  const filterNotifications = (category: CategoryType) => {
    if (category === 'all') return notifications;
    if (category === 'appointments') return notifications.filter(n => n.category === 'appointment');
    if (category === 'messages') return notifications.filter(n => n.category === 'message');
    if (category === 'billing') return notifications.filter(n => n.category === 'billing');
    if (category === 'lab-results') return notifications.filter(n => n.category === 'lab-result');
    if (category === 'pharmacy') return notifications.filter(n => n.category === 'pharmacy');
    if (category === 'optical') return notifications.filter(n => n.category === 'optical');
    return notifications;
  };

  const filteredNotifications = filterNotifications(activeCategory).sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const markAsRead = (id: string) => {
    notificationsStorage.markAsRead(id);
    setNotifications(notificationsStorage.getAll());
  };

  const markAllAsRead = () => {
    notificationsStorage.markAllAsRead();
    setNotifications(notificationsStorage.getAll());
  };

  return (
    <div className="flex-1 overflow-auto">
      <div className="p-4 md:p-6 ">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Notifications</h1>
            <p className="text-gray-600">
              {unreadCount > 0 ? `You have ${unreadCount} unread notification${unreadCount !== 1 ? 's' : ''}` : 'You\'re all caught up!'}
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="h-11 px-4 text-base bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-200 inline-flex items-center justify-center"
            >
              <CheckCheck className="w-4 h-4 mr-2" />
              Mark All as Read
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-6">
          <div className="p-6">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveCategory('all')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'all'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setActiveCategory('appointments')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'appointments'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Appointments
              </button>
              <button
                onClick={() => setActiveCategory('messages')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'messages'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Messages
              </button>
              <button
                onClick={() => setActiveCategory('billing')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'billing'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Billing
              </button>
              <button
                onClick={() => setActiveCategory('lab-results')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'lab-results'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Lab Results
              </button>
              <button
                onClick={() => setActiveCategory('pharmacy')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'pharmacy'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Pharmacy
              </button>
              <button
                onClick={() => setActiveCategory('optical')}
                className={`px-4 py-2 rounded-lg font-semibold text-base transition-all duration-200 ${
                  activeCategory === 'optical'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                Optical
              </button>
            </div>
          </div>
        </div>

        {/* Notifications List */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-6">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12">
                <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No notifications</h3>
                <p className="text-gray-600">
                  {activeCategory === 'all'
                    ? "You don't have any notifications."
                    : `You don't have any ${activeCategory} notifications.`}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {filteredNotifications.map((notification) => {
                  const IconComponent = categoryIcons[notification.category as keyof typeof categoryIcons] || Bell;
                  
                  return (
                    <div
                      key={notification.id}
                      onClick={() => !notification.read && markAsRead(notification.id)}
                      className={`border rounded-xl p-4 transition-all duration-200 cursor-pointer ${
                        notification.read
                          ? 'border-gray-200 bg-white hover:shadow-md'
                          : 'border-emerald-200 bg-emerald-50 hover:shadow-md'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          notification.read ? 'bg-gray-100' : 'bg-gradient-to-br from-emerald-500 to-teal-600'
                        }`}>
                          <IconComponent className={`w-5 h-5 ${notification.read ? 'text-gray-600' : 'text-white'}`} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className={`text-base font-semibold ${
                              notification.read ? 'text-gray-900' : 'text-gray-900'
                            }`}>
                              {notification.title}
                            </h3>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-emerald-500 rounded-full flex-shrink-0 mt-2" />
                            )}
                          </div>
                          <p className={`text-sm mb-2 ${notification.read ? 'text-gray-600' : 'text-gray-700'}`}>
                            {notification.message}
                          </p>
                          <p className="text-xs text-gray-500">{formatTimestamp(notification.timestamp)}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
