'use client';

import React, { useState } from 'react';
import {
  Globe,
  TrendingUp,
  DollarSign,
  Zap,
  BookOpen,
  AlertTriangle,
  Settings,
  Cpu,
  Navigation,
  Layers,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useDashboardStore } from '@/store/dashboardStore';
import { useMapStore } from '@/store/mapStore';
import { useAlertStore } from '@/store/alertStore';
import { MAP_LAYERS } from '@/lib/constants';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  description: string;
  badge?: string | number;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  {
    id: 'map',
    label: 'Global Map',
    icon: <Globe className="h-4 w-4" />,
    description: 'Intelligence hotspots & events',
  },
  {
    id: 'markets',
    label: 'Markets & Equities',
    icon: <TrendingUp className="h-4 w-4" />,
    description: 'SPX, NASDAQ, sectors, assets',
    children: [
      { id: 'summary', label: 'Summary', icon: null, description: '' },
      { id: 'sectors', label: 'Sector Map', icon: null, description: '' },
      { id: 'heatmap', label: 'Heatmap', icon: null, description: '' },
      { id: 'screener', label: 'Screener', icon: null, description: '' },
      { id: 'correlation', label: 'Correlation', icon: null, description: '' },
    ],
  },
  {
    id: 'crypto',
    label: 'Digital Assets',
    icon: <Zap className="h-4 w-4" />,
    description: 'BTC, ETH, altcoins, whales',
    children: [
      { id: 'crypto-pro', label: 'Crypto Pro', icon: null, description: '' },
      { id: 'orderflow', label: 'Order Flow', icon: null, description: '' },
    ],
  },
  {
    id: 'macro',
    label: 'Macro & Economics',
    icon: <DollarSign className="h-4 w-4" />,
    description: 'FRED data, central banks, yields',
  },
  {
    id: 'transport',
    label: 'Transport Intel',
    icon: <Navigation className="h-4 w-4" />,
    description: 'Flights, shipping, logistics',
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    icon: <BookOpen className="h-4 w-4" />,
    description: 'News, UCDP, conflicts, displacement',
  },
  {
    id: 'risk',
    label: 'Risk Dashboard',
    icon: <AlertTriangle className="h-4 w-4" />,
    description: 'Cascading risk, instability index',
  },
  {
    id: 'modules',
    label: 'Modules',
    icon: <Layers className="h-4 w-4" />,
    description: 'Advanced intelligence modules',
  },
  {
    id: 'ai',
    label: 'AI Analysis',
    icon: <Cpu className="h-4 w-4" />,
    description: 'AI insights & predictions',
  },
];

export function LeftSidebar() {
  const [expandedItem, setExpandedItem] = useState<string | null>('map');
  const { activeTab, setActiveTab } = useDashboardStore();
  const { getCriticalCount } = useAlertStore();
  const criticalCount = getCriticalCount();

  const toggleExpanded = (id: string) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  return (
    <div className="flex flex-col h-full px-3 py-4 gap-3">
      {/* MALIK Terminal Header */}
      <div className="space-y-2 pb-4 border-b border-[#00D9FF]/20">
        <div className="text-xs font-mono tracking-wider text-[#00D9FF] font-bold">
          ⚡ MALIK TERMINAL
        </div>
        <div className="space-y-1 text-xs font-mono">
          <div className="flex justify-between text-[#B0B9C1]">
            <span>Markets:</span>
            <span className="text-[#0FFF50]">● Active</span>
          </div>
          <div className="flex justify-between text-[#B0B9C1]">
            <span>Feeds:</span>
            <span className="text-[#0FFF50]">● Live</span>
          </div>
          <div className="flex justify-between text-[#B0B9C1]">
            <span>AI:</span>
            <span className="text-[#0FFF50]">● Ready</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <div key={item.id}>
            <button
              onClick={() => {
                setActiveTab(item.id as any);
                if (item.children) {
                  toggleExpanded(item.id);
                }
              }}
              className={`w-full px-3 py-2 rounded text-sm font-medium transition-all text-left group ${
                activeTab === item.id
                  ? 'bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/40 shadow-lg shadow-[#00D9FF]/20'
                  : 'text-[#B0B9C1] hover:bg-[#1A1F3A]/50 border border-transparent hover:border-[#00D9FF]/20'
              }`}
            >
              <div className="flex items-center gap-2">
                <div className={activeTab === item.id ? 'text-[#00D9FF]' : 'text-[#7A8391] group-hover:text-[#00D9FF]'}>
                  {item.icon}
                </div>
                <div className="flex-1 text-left">
                  <div className="font-semibold">{item.label}</div>
                  <div className="text-xs text-[#7A8391]">{item.description}</div>
                </div>
                {item.badge && (
                  <span className="text-xs bg-[#FF1744]/20 text-[#FF1744] px-2 py-1 rounded font-mono">
                    {item.badge}
                  </span>
                )}
                {item.children && (
                  <span className="text-xs text-[#7A8391]">{expandedItem === item.id ? '▼' : '▶'}</span>
                )}
              </div>
            </button>

            {/* Sub Navigation */}
            {item.children && expandedItem === item.id && (
              <div className="ml-2 space-y-1 border-l border-[#00D9FF]/20 pl-2 my-1">
                {item.children.map((child) => (
                  <button
                    key={child.id}
                    className="w-full px-3 py-1 rounded text-xs text-[#7A8391] hover:text-[#00D9FF] hover:bg-[#1A1F3A]/50 border border-transparent text-left transition-all font-mono"
                  >
                    → {child.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Alerts Badge */}
      {criticalCount > 0 && (
        <div className="bg-[#FF1744]/10 border border-[#FF1744]/30 rounded p-2 text-xs">
          <div className="text-[#FF1744] font-mono font-bold">{criticalCount} CRITICAL ALERTS</div>
          <div className="text-[#FFB74D] text-xs mt-1">Action required immediately</div>
        </div>
      )}

      {/* Footer */}
      <div className="border-t border-[#00D9FF]/20 pt-3 space-y-2">
        <Button
          variant="outline"
          size="sm"
          className="w-full text-xs border-[#00D9FF]/20 text-[#00D9FF] hover:bg-[#00D9FF]/10 hover:text-[#00D9FF]"
        >
          <Settings className="h-3 w-3 mr-1" />
          Settings
        </Button>
      </div>
    </div>
  );
}
