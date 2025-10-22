'use client';

import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable, DropResult } from '@hello-pangea/dnd';
import { useDashboardCustomization } from './DashboardCustomizationProvider';
import { WidgetConfig } from '../../../lib/storage/dashboardPreferences';
import { Settings, GripVertical, Eye, EyeOff } from 'lucide-react';
import ComponentSkeleton from './ComponentSkeleton';
import WelcomeProfileCard from './widgets/WelcomeProfileCard';
import UpcomingAppointmentCard from './widgets/UpcomingAppointmentCard';
import LabResultsCard from './widgets/LabResultsCard';
import PrescriptionsCard from './widgets/PrescriptionsCard';
import MessagesCard from './widgets/MessagesCard';
import BillingSnapshotCard from './widgets/BillingSnapshotCard';
import InsuranceSnapshotCard from './widgets/InsuranceSnapshotCard';
import PharmacyOrdersCard from './widgets/PharmacyOrdersCard';
import OpticalShopCard from './widgets/OpticalShopCard';
import LinkedDevicesCard from './widgets/LinkedDevicesCard';
import HealthTrendChart from './widgets/HealthTrendChart';
import EducationCard from './widgets/EducationCard';

const widgetComponents: Record<string, React.ComponentType> = {
  'welcome': WelcomeProfileCard,
  'messages': MessagesCard,
  'upcoming-appointment': UpcomingAppointmentCard,
  'billing': BillingSnapshotCard,
  'lab-results': LabResultsCard,
  'prescriptions': PrescriptionsCard,
  'insurance': InsuranceSnapshotCard,
  'health-trend': HealthTrendChart,
  'pharmacy-orders': PharmacyOrdersCard,
  'optical-shop': OpticalShopCard,
  'linked-devices': LinkedDevicesCard,
  'education': EducationCard,
};

const widgetNames: Record<string, string> = {
  'welcome': 'Welcome',
  'messages': 'Messages',
  'upcoming-appointment': 'Upcoming Appointments',
  'billing': 'Billing Summary',
  'lab-results': 'Lab Results',
  'prescriptions': 'Prescriptions',
  'insurance': 'Insurance',
  'health-trend': 'Health Trends',
  'pharmacy-orders': 'Pharmacy Orders',
  'optical-shop': 'Optical Shop',
  'linked-devices': 'Linked Devices',
  'education': 'Health Education',
};

export default function CustomizableDashboardContent() {
  const { preferences, isCustomizing, setIsCustomizing, toggleWidget, reorderWidgets, resetPreferences } = useDashboardCustomization();
  const [orderedWidgets, setOrderedWidgets] = useState<WidgetConfig[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const sorted = [...preferences.widgets].sort((a, b) => a.order - b.order);
    setOrderedWidgets(sorted);
  }, [preferences]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const items = Array.from(orderedWidgets);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    const updatedWidgets = items.map((widget, index) => ({
      ...widget,
      order: index,
    }));

    setOrderedWidgets(updatedWidgets);
    reorderWidgets(updatedWidgets);
  };

  const visibleWidgets = orderedWidgets.filter(w => w.enabled);

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Customization Header */}
      <div className="flex items-center justify-between bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
        <div>
          <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-600 mt-0.5">
            {isCustomizing ? 'Drag widgets to reorder, toggle visibility' : `Welcome to your personalized health portal`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          {isCustomizing && (
            <button
              onClick={resetPreferences}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition"
            >
              Reset to Default
            </button>
          )}
          <button
            onClick={() => setIsCustomizing(!isCustomizing)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition ${
              isCustomizing
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            <Settings className="w-4 h-4" />
            {isCustomizing ? 'Done Customizing' : 'Customize Dashboard'}
          </button>
        </div>
      </div>

      {!mounted ? (
        /* Loading skeletons while mounting */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {[...Array(12)].map((_, i) => (
            <ComponentSkeleton key={i} />
          ))}
        </div>
      ) : isCustomizing ? (
        /* Customization Mode - Grid Layout with Toggle Controls */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {orderedWidgets.map((widget) => {
            const WidgetComponent = widgetComponents[widget.id];
            if (!WidgetComponent) return null;

            return (
              <div key={widget.id} className="relative">
                <div className={`relative rounded-xl border-2 transition ${
                  widget.enabled 
                    ? 'border-emerald-300 bg-white' 
                    : 'border-gray-200 bg-gray-50 opacity-50'
                }`}>
                  {/* Widget Control Header */}
                  <div className="absolute top-2 right-2 z-10 flex items-center gap-2">
                    <button
                      onClick={() => toggleWidget(widget.id)}
                      className={`p-2 rounded-lg transition ${
                        widget.enabled
                          ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                          : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                      }`}
                      title={widget.enabled ? 'Hide widget' : 'Show widget'}
                    >
                      {widget.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Widget Content */}
                  <div className={widget.enabled ? '' : 'pointer-events-none'}>
                    <WidgetComponent />
                  </div>

                  {/* Widget Name Label */}
                  <div className="absolute bottom-2 left-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg border border-gray-200">
                    <p className="text-xs font-semibold text-gray-700">{widgetNames[widget.id]}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Normal Mode - Simple Grid (Drag & Drop temporarily disabled) */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {visibleWidgets.map((widget) => {
            const WidgetComponent = widgetComponents[widget.id];
            if (!WidgetComponent) return null;

            return (
              <div key={widget.id} className="group">
                <WidgetComponent />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
