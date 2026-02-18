'use client';

import React, { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

type MacroSubTab = 'summary' | 'fred' | 'yields' | 'centralbanks';

export function MacroTab() {
  const [activeSubTab, setActiveSubTab] = useState<MacroSubTab>('summary');

  const subTabs = [
    { id: 'summary' as MacroSubTab, label: 'Summary', icon: '📊' },
    { id: 'fred' as MacroSubTab, label: 'FRED Data', icon: '📈' },
    { id: 'yields' as MacroSubTab, label: 'Yields', icon: '📉' },
    { id: 'centralbanks' as MacroSubTab, label: 'Central Banks', icon: '🏦' },
  ];

  const macroIndicators = [
    { name: 'CPI (YoY)', value: '3.2%', prev: '3.4%', trend: 'down', color: 'green' },
    { name: 'PPI (YoY)', value: '2.8%', prev: '3.1%', trend: 'down', color: 'green' },
    { name: 'Unemployment', value: '3.7%', prev: '3.8%', trend: 'up', color: 'red' },
    { name: 'Wage Growth', value: '4.2%', prev: '4.0%', trend: 'up', color: 'green' },
    { name: 'GDP Growth', value: '2.8% Q', prev: '2.4% Q', trend: 'up', color: 'green' },
    { name: 'M2 Money', value: '-2.1%', prev: '-2.3%', trend: 'down', color: 'green' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Sub-tabs */}
      <div className="terminal-header px-6 py-3 flex gap-2 overflow-x-auto">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-4 py-2 rounded text-sm font-mono transition-all whitespace-nowrap ${
              activeSubTab === tab.id
                ? 'bg-primary/20 text-primary border border-primary/50'
                : 'text-muted-foreground hover:bg-card/50 border border-border/30'
            }`}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeSubTab === 'summary' && (
          <div className="space-y-6">
            <div className="glass-panel p-6">
              <h3 className="text-lg font-bold text-primary mb-4">Global Macro Indicators</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {macroIndicators.map((indicator, idx) => (
                  <div key={idx} className="p-4 rounded bg-card/50 border border-border/30 hover:border-primary/50 transition-all">
                    <div className="text-xs text-muted-foreground mb-2">{indicator.name}</div>
                    <div className="flex items-end justify-between gap-2">
                      <div className="text-2xl font-bold text-foreground">{indicator.value}</div>
                      <div className="text-xs text-muted-foreground">from {indicator.prev}</div>
                    </div>
                    <div className={`text-xs font-mono mt-2 flex items-center gap-1 ${indicator.color === 'green' ? 'text-green-400' : 'text-red-400'}`}>
                      {indicator.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                      {indicator.trend === 'up' ? 'Increasing' : 'Decreasing'}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Central Bank Rates */}
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">CENTRAL BANK POLICY RATES</h4>
              <div className="space-y-2">
                {[
                  { bank: 'Federal Reserve (Fed Funds)', rate: '5.25-5.50%', prev: '5.25-5.50%', next: 'March 19' },
                  { bank: 'European Central Bank', rate: '4.50%', prev: '4.50%', next: 'March 7' },
                  { bank: 'Bank of England', rate: '5.25%', prev: '5.25%', next: 'March 21' },
                  { bank: 'Bank of Japan', rate: '0.10%', prev: '0.10%', next: 'TBD' },
                ].map((cb, idx) => (
                  <div key={idx} className="p-3 rounded bg-card/50 border border-border/30 flex items-center justify-between">
                    <div>
                      <div className="text-sm font-mono text-foreground">{cb.bank}</div>
                      <div className="text-xs text-muted-foreground">Current | Previous | Next</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono text-cyan-400">{cb.rate}</div>
                      <div className="text-xs text-muted-foreground">{cb.next}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Economic Calendar */}
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">UPCOMING ECONOMIC EVENTS</h4>
              <div className="space-y-2">
                {[
                  { time: '14:00', country: 'US', event: 'PCE Inflation Rate', forecast: '2.8%', previous: '2.9%' },
                  { time: '13:30', country: 'US', event: 'Jobless Claims', forecast: '210K', previous: '224K' },
                  { time: '15:45', country: 'EU', event: 'Consumer Sentiment', forecast: '-25.0', previous: '-24.5' },
                  { time: '10:00', country: 'UK', event: 'Retail Sales', forecast: '0.3%', previous: '-0.8%' },
                ].map((event, idx) => (
                  <div key={idx} className="p-3 rounded bg-card/50 border border-border/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="text-sm font-mono text-foreground">{event.event}</div>
                        <div className="text-xs text-muted-foreground">{event.country}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-mono text-amber-400">{event.time} UTC</div>
                        <div className="text-xs text-muted-foreground">F: {event.forecast} | P: {event.previous}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'fred' && (
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-primary mb-4">FRED Data Series</h3>
            <div className="space-y-4">
              {[
                { series: 'UNRATE', name: 'Unemployment Rate', current: '3.7%' },
                { series: 'CPIAUCSL', name: 'Consumer Price Index', current: '321.52' },
                { series: 'INDPRO', name: 'Industrial Production', current: '106.89' },
                { series: 'MORTGAGE30US', name: '30-Year Mortgage Rate', current: '6.82%' },
              ].map((data, idx) => (
                <div key={idx} className="p-4 rounded bg-card/50 border border-border/30">
                  <div className="flex justify-between mb-2">
                    <div>
                      <div className="text-sm font-mono text-primary">{data.series}</div>
                      <div className="text-xs text-muted-foreground">{data.name}</div>
                    </div>
                    <div className="text-lg font-bold text-foreground">{data.current}</div>
                  </div>
                  <div className="h-24 bg-gradient-to-t from-primary/10 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeSubTab === 'yields' && (
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-primary mb-4">US Treasury Yield Curve</h3>
            <div className="space-y-4">
              <div className="h-96 bg-card/50 rounded border border-border/30 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <div>Yield Curve Visualization (Recharts)</div>
                  <div className="text-xs mt-4">1M | 3M | 6M | 1Y | 2Y | 3Y | 5Y | 7Y | 10Y | 20Y | 30Y</div>
                </div>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[
                  { tenor: '2Y', yield: '4.20%' },
                  { tenor: '5Y', yield: '3.85%' },
                  { tenor: '10Y', yield: '3.52%' },
                  { tenor: '20Y', yield: '3.68%' },
                  { tenor: '30Y', yield: '3.61%' },
                ].map((item, idx) => (
                  <div key={idx} className="p-3 rounded bg-card/50 border border-border/30 text-center">
                    <div className="text-xs text-muted-foreground">{item.tenor}</div>
                    <div className="text-lg font-bold text-cyan-400">{item.yield}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'centralbanks' && (
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-primary mb-4">Central Bank Monitor</h3>
            <div className="space-y-4">
              {[
                {
                  bank: 'Federal Reserve',
                  size: '$7.41T',
                  rate: '5.50%',
                  stance: 'Restrictive',
                  nextMove: 'Potential Rate Cut',
                },
                {
                  bank: 'European Central Bank',
                  size: '$8.23T',
                  rate: '4.50%',
                  stance: 'Restrictive',
                  nextMove: 'Hold',
                },
                {
                  bank: 'Bank of Japan',
                  size: '$5.12T',
                  rate: '0.10%',
                  stance: 'Accommodative',
                  nextMove: 'Monitoring',
                },
              ].map((cb, idx) => (
                <div key={idx} className="p-4 rounded bg-card/50 border border-border/30">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="text-sm font-mono text-primary">{cb.bank}</div>
                      <div className="text-xs text-muted-foreground">Balance Sheet: {cb.size}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-foreground">{cb.rate}</div>
                      <div className="text-xs text-amber-400">{cb.stance}</div>
                    </div>
                  </div>
                  <div className="text-xs text-cyan-400">Next: {cb.nextMove}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
