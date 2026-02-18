'use client';

import React, { useState } from 'react';
import { TerminalLayout } from '@/components/layout/TerminalLayout';
import { GlobalMap } from '@/components/map/GlobalMap';
import { MarketsTab } from '@/components/dashboards/MarketsTab';
import { CryptoTab } from '@/components/dashboards/CryptoTab';
import { MacroTab } from '@/components/dashboards/MacroTab';

type TabType = 'map' | 'markets' | 'crypto' | 'macro' | 'intelligence' | 'risk' | 'ai';

export default function QuantumTerminalPage() {
  const [activeTab, setActiveTab] = useState<TabType>('map');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'map':
        return <GlobalMap />;
      case 'markets':
        return <MarketsTab />;
      case 'crypto':
        return <CryptoTab />;
      case 'macro':
        return <MacroTab />;
      case 'intelligence':
        return <IntelligenceTab />;
      case 'risk':
        return <RiskTab />;
      case 'ai':
        return <AITab />;
      default:
        return <GlobalMap />;
    }
  };

  return (
    <TerminalLayout>
      <div className="h-full w-full">
        {renderTabContent()}
      </div>
    </TerminalLayout>
  );
}

// Placeholder components - will be built in next phases
function IntelligenceTab() {
  return (
    <div className="p-6 h-full">
      <div className="glass-panel p-6">
        <h2 className="text-xl font-bold text-primary mb-4">Intelligence Feed</h2>
        <p className="text-muted-foreground">Coming in Phase 6: News Intelligence & Feed System</p>
      </div>
    </div>
  );
}

function RiskTab() {
  return (
    <div className="p-6 h-full">
      <div className="glass-panel p-6">
        <h2 className="text-xl font-bold text-primary mb-4">Risk Dashboard</h2>
        <p className="text-muted-foreground">Coming in Phase 5: Risk Scoring & Analysis</p>
      </div>
    </div>
  );
}

function AITab() {
  return (
    <div className="p-6 h-full">
      <div className="glass-panel p-6">
        <h2 className="text-xl font-bold text-primary mb-4">AI Analysis</h2>
        <p className="text-muted-foreground">Coming in Phase 7: AI Module & Risk Scoring</p>
      </div>
    </div>
  );
}
