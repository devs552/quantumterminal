'use client';

import React, { useState } from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { StatCard } from '../ui/StatCard';

type MarketSubTab = 'summary' | 'sectors' | 'heatmap' | 'screener';

export function MarketsTab() {
  const [activeSubTab, setActiveSubTab] = useState<MarketSubTab>('summary');

  const marketData = [
    { symbol: 'SPX', value: 4782.61, change: 1.24, indicator: 'up' },
    { symbol: 'NDX', value: 16384.45, change: 2.15, indicator: 'up' },
    { symbol: 'DXY', value: 104.32, change: -0.58, indicator: 'down' },
    { symbol: 'GOLD', value: 2034.50, change: 0.92, indicator: 'up' },
    { symbol: 'CL', value: 78.45, change: -1.23, indicator: 'down' },
    { symbol: 'VIX', value: 15.32, change: -2.10, indicator: 'down' },
    { symbol: 'BTC', value: 42156.78, change: 3.45, indicator: 'up' },
    { symbol: 'ETH', value: 2234.56, change: 2.89, indicator: 'up' },
  ];

  const subTabs = [
    { id: 'summary' as MarketSubTab, label: 'Summary', icon: '📊' },
    { id: 'sectors' as MarketSubTab, label: 'Sector Map', icon: '🗺️' },
    { id: 'heatmap' as MarketSubTab, label: 'Heatmap', icon: '🔥' },
    { id: 'screener' as MarketSubTab, label: 'Screener', icon: '🔍' },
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
              <h3 className="text-lg font-bold text-primary mb-4">Global Market Summary</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {marketData.map((market, idx) => (
                  <StatCard
                    key={idx}
                    symbol={market.symbol}
                    value={market.value}
                    change={market.change}
                    trend={market.indicator}
                  />
                ))}
              </div>
            </div>

            {/* Yield Curve Section */}
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">YIELD CURVE ANALYSIS</h4>
              <div className="space-y-3">
                <div className="h-32 bg-card/50 rounded border border-border/30 flex items-center justify-center">
                  <div className="text-center text-muted-foreground text-sm">
                    <div>Yield Curve Chart (via Recharts)</div>
                    <div className="text-xs mt-2">2Y: 4.2% | 5Y: 3.8% | 10Y: 3.5% | 30Y: 3.6%</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Correlation Matrix */}
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">ASSET CORRELATION</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-xs text-center">
                  <thead>
                    <tr className="border-b border-border/30">
                      <th className="text-left px-2 py-2 text-muted-foreground">Asset</th>
                      <th className="px-2 py-2">SPX</th>
                      <th className="px-2 py-2">DXY</th>
                      <th className="px-2 py-2">Gold</th>
                      <th className="px-2 py-2">Oil</th>
                      <th className="px-2 py-2">BTC</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { name: 'SPX', vals: ['1.00', '-0.72', '0.15', '0.43', '0.68'] },
                      { name: 'DXY', vals: ['-0.72', '1.00', '-0.45', '-0.38', '-0.52'] },
                      { name: 'Gold', vals: ['0.15', '-0.45', '1.00', '0.62', '0.34'] },
                      { name: 'Oil', vals: ['0.43', '-0.38', '0.62', '1.00', '0.51'] },
                      { name: 'BTC', vals: ['0.68', '-0.52', '0.34', '0.51', '1.00'] },
                    ].map((row, idx) => (
                      <tr key={idx} className="border-b border-border/30 hover:bg-card/30">
                        <td className="text-left px-2 py-2 text-foreground font-mono">{row.name}</td>
                        {row.vals.map((val, i) => (
                          <td
                            key={i}
                            className={`px-2 py-2 ${
                              parseFloat(val) > 0.5
                                ? 'text-green-400'
                                : parseFloat(val) < -0.5
                                  ? 'text-red-400'
                                  : 'text-muted-foreground'
                            }`}
                          >
                            {val}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'sectors' && (
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-primary mb-4">Sector Performance Map</h3>
            <div className="h-96 bg-card/50 rounded border border-border/30 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <div>Sector heatmap will be rendered here (ECharts)</div>
                <div className="text-xs mt-4">Tech | Finance | Healthcare | Energy | Industrial | Consumer</div>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'heatmap' && (
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-primary mb-4">S&P 500 Component Heatmap</h3>
            <div className="h-96 bg-card/50 rounded border border-border/30 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <div>Animated heatmap showing individual stocks performance</div>
                <div className="text-xs mt-2">Green = Gainers | Red = Losers | Intensity = % Change</div>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'screener' && (
          <div className="glass-panel p-6">
            <h3 className="text-lg font-bold text-primary mb-4">Equity Screener</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="Filter by symbol..."
                  className="px-3 py-2 rounded bg-card/50 border border-border/30 text-sm text-foreground placeholder-muted-foreground"
                />
                <select className="px-3 py-2 rounded bg-card/50 border border-border/30 text-sm text-foreground">
                  <option>All Sectors</option>
                  <option>Tech</option>
                  <option>Finance</option>
                  <option>Healthcare</option>
                </select>
                <select className="px-3 py-2 rounded bg-card/50 border border-border/30 text-sm text-foreground">
                  <option>Gainers</option>
                  <option>Losers</option>
                  <option>Most Active</option>
                </select>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border/30">
                    <tr>
                      <th className="text-left px-4 py-3 text-muted-foreground font-mono">Symbol</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-mono">Price</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-mono">Change</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-mono">Volume</th>
                    </tr>
                  </thead>
                  <tbody>
                    {['AAPL', 'MSFT', 'NVDA', 'AMZN', 'TSLA'].map((sym, idx) => (
                      <tr key={idx} className="border-b border-border/30 hover:bg-card/30">
                        <td className="px-4 py-3 text-foreground font-mono">{sym}</td>
                        <td className="text-right px-4 py-3">${(100 + Math.random() * 200).toFixed(2)}</td>
                        <td className="text-right px-4 py-3">
                          <span className="text-green-400 font-mono">
                            +{(Math.random() * 5).toFixed(2)}%
                          </span>
                        </td>
                        <td className="text-right px-4 py-3 text-muted-foreground">
                          {Math.floor(Math.random() * 50)}M
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
