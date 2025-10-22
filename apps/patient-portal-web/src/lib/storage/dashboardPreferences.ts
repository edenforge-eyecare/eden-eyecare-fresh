export interface WidgetConfig {
  id: string;
  enabled: boolean;
  order: number;
}

export interface DashboardPreferences {
  widgets: WidgetConfig[];
  lastUpdated: string;
}

const STORAGE_KEY = 'dashboard-preferences';

const defaultWidgets: WidgetConfig[] = [
  { id: 'welcome', enabled: true, order: 0 },
  { id: 'messages', enabled: true, order: 1 },
  { id: 'upcoming-appointment', enabled: true, order: 2 },
  { id: 'billing', enabled: true, order: 3 },
  { id: 'lab-results', enabled: true, order: 4 },
  { id: 'prescriptions', enabled: true, order: 5 },
  { id: 'insurance', enabled: true, order: 6 },
  { id: 'health-trend', enabled: true, order: 7 },
  { id: 'pharmacy-orders', enabled: true, order: 8 },
  { id: 'optical-shop', enabled: true, order: 9 },
  { id: 'linked-devices', enabled: true, order: 10 },
  { id: 'education', enabled: true, order: 11 },
];

export const dashboardPreferencesStorage = {
  get(): DashboardPreferences {
    if (typeof window === 'undefined') {
      return { widgets: defaultWidgets, lastUpdated: new Date().toISOString() };
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        return parsed;
      }
    } catch (error) {
      console.error('Error reading dashboard preferences from localStorage:', error);
    }

    return { widgets: defaultWidgets, lastUpdated: new Date().toISOString() };
  },

  save(preferences: DashboardPreferences): void {
    if (typeof window === 'undefined') return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        ...preferences,
        lastUpdated: new Date().toISOString(),
      }));
    } catch (error) {
      console.error('Error saving dashboard preferences to localStorage:', error);
    }
  },

  updateWidgetOrder(widgets: WidgetConfig[]): void {
    const current = this.get();
    this.save({
      widgets,
      lastUpdated: new Date().toISOString(),
    });
  },

  toggleWidget(widgetId: string): void {
    const current = this.get();
    const updatedWidgets = current.widgets.map(widget =>
      widget.id === widgetId
        ? { ...widget, enabled: !widget.enabled }
        : widget
    );
    this.save({
      widgets: updatedWidgets,
      lastUpdated: new Date().toISOString(),
    });
  },

  reset(): void {
    this.save({ widgets: defaultWidgets, lastUpdated: new Date().toISOString() });
  },
};
