'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { dashboardPreferencesStorage, DashboardPreferences, WidgetConfig } from '../../../lib/storage/dashboardPreferences';

interface DashboardCustomizationContextType {
  preferences: DashboardPreferences;
  isCustomizing: boolean;
  setIsCustomizing: (value: boolean) => void;
  toggleWidget: (widgetId: string) => void;
  reorderWidgets: (widgets: WidgetConfig[]) => void;
  resetPreferences: () => void;
  getWidgetConfig: (widgetId: string) => WidgetConfig | undefined;
}

const DashboardCustomizationContext = createContext<DashboardCustomizationContextType | undefined>(undefined);

export function DashboardCustomizationProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<DashboardPreferences>(() => dashboardPreferencesStorage.get());
  const [isCustomizing, setIsCustomizing] = useState(false);

  useEffect(() => {
    const stored = dashboardPreferencesStorage.get();
    setPreferences(stored);
  }, []);

  const toggleWidget = (widgetId: string) => {
    dashboardPreferencesStorage.toggleWidget(widgetId);
    setPreferences(dashboardPreferencesStorage.get());
  };

  const reorderWidgets = (widgets: WidgetConfig[]) => {
    dashboardPreferencesStorage.updateWidgetOrder(widgets);
    setPreferences(dashboardPreferencesStorage.get());
  };

  const resetPreferences = () => {
    dashboardPreferencesStorage.reset();
    setPreferences(dashboardPreferencesStorage.get());
  };

  const getWidgetConfig = (widgetId: string) => {
    return preferences.widgets.find((w: WidgetConfig) => w.id === widgetId);
  };

  return (
    <DashboardCustomizationContext.Provider
      value={{
        preferences,
        isCustomizing,
        setIsCustomizing,
        toggleWidget,
        reorderWidgets,
        resetPreferences,
        getWidgetConfig,
      }}
    >
      {children}
    </DashboardCustomizationContext.Provider>
  );
}

export function useDashboardCustomization() {
  const context = useContext(DashboardCustomizationContext);
  if (context === undefined) {
    throw new Error('useDashboardCustomization must be used within a DashboardCustomizationProvider');
  }
  return context;
}
