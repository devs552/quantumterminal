'use client';

import { create } from 'zustand';

export type AlertSeverity = 'critical' | 'warning' | 'info';
export type AlertCategory = 'market' | 'geopolitical' | 'climate' | 'cyber' | 'infrastructure' | 'intelligence';

export interface Alert {
  id: string;
  severity: AlertSeverity;
  category: AlertCategory;
  title: string;
  description: string;
  timestamp: number;
  source: string;
  read: boolean;
  actionUrl?: string;
}

interface AlertState {
  alerts: Alert[];
  activeAlerts: Alert[];
  notificationsEnabled: boolean;
  soundEnabled: boolean;
  
  addAlert: (alert: Omit<Alert, 'id' | 'timestamp' | 'read'>) => void;
  removeAlert: (id: string) => void;
  markAsRead: (id: string) => void;
  clearAlerts: () => void;
  getCriticalCount: () => number;
  getAlertsByCategory: (category: AlertCategory) => Alert[];
  setNotificationsEnabled: (enabled: boolean) => void;
  setSoundEnabled: (enabled: boolean) => void;
}

export const useAlertStore = create<AlertState>((set, get) => ({
  alerts: [
    {
      id: '1',
      severity: 'critical',
      category: 'market',
      title: 'USD/CHF Divergence',
      description: 'Unusual correlation break detected between USD and CHF',
      timestamp: Date.now(),
      source: 'AI Analysis',
      read: false,
    },
    {
      id: '2',
      severity: 'warning',
      category: 'market',
      title: 'Liquidation Spike',
      description: '$2.3B BTC longs liquidated in 15 minutes',
      timestamp: Date.now() - 300000,
      source: 'Market Data',
      read: false,
    },
    {
      id: '3',
      severity: 'info',
      category: 'geopolitical',
      title: 'Regional Tensions Rise',
      description: 'Military activity detected in key region',
      timestamp: Date.now() - 600000,
      source: 'Intelligence',
      read: true,
    },
  ],
  activeAlerts: [],
  notificationsEnabled: true,
  soundEnabled: true,
  
  addAlert: (alert) =>
    set((state) => {
      const newAlert: Alert = {
        ...alert,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        read: false,
      };
      
      const updatedAlerts = [newAlert, ...state.alerts].slice(0, 100);
      const unreadCritical = updatedAlerts.filter(
        a => !a.read && a.severity === 'critical'
      );
      
      return {
        alerts: updatedAlerts,
        activeAlerts: unreadCritical,
      };
    }),
  
  removeAlert: (id) =>
    set((state) => ({
      alerts: state.alerts.filter((a) => a.id !== id),
      activeAlerts: state.activeAlerts.filter((a) => a.id !== id),
    })),
  
  markAsRead: (id) =>
    set((state) => ({
      alerts: state.alerts.map(a =>
        a.id === id ? { ...a, read: true } : a
      ),
      activeAlerts: state.activeAlerts.filter(a => a.id !== id),
    })),
  
  clearAlerts: () => set({ alerts: [], activeAlerts: [] }),
  
  getCriticalCount: () => {
    return get().alerts.filter((a) => a.severity === 'critical' && !a.read).length;
  },
  
  getAlertsByCategory: (category) => {
    return get().alerts.filter((a) => a.category === category);
  },
  
  setNotificationsEnabled: (enabled) => set({ notificationsEnabled: enabled }),
  setSoundEnabled: (enabled) => set({ soundEnabled: enabled }),
}));
