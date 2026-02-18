'use client';

import React, { useState } from 'react';
import { Zap, TrendingUp, TrendingDown } from 'lucide-react';

type CryptoSubTab = 'pro' | 'flow';

export function CryptoTab() {
  const [activeSubTab, setActiveSubTab] = useState<CryptoSubTab>('pro');

  const cryptoData = [
    { symbol: 'BTC', price: 42156.78, change: 3.45, volume: '28.5B', dominance: '48.2%' },
    { symbol: 'ETH', price: 2234.56, change: 2.89, volume: '12.3B', dominance: '18.5%' },
    { symbol: 'SOL', price: 142.34, change: 5.12, volume: '2.1B', dominance: '2.3%' },
    { symbol: 'XRP', price: 2.48, change: 1.23, volume: '1.8B', dominance: '1.9%' },
  ];

  const subTabs = [
    { id: 'pro' as CryptoSubTab, label: 'Crypto Pro', icon: '⚡' },
    { id: 'flow' as CryptoSubTab, label: 'Order Flow & CVD', icon: '🌊' },
  ];

  return (
    <div className="h-full flex flex-col">
      {/* Sub-tabs */}
      <div className="terminal-header px-6 py-3 flex gap-2">
        {subTabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveSubTab(tab.id)}
            className={`px-4 py-2 rounded text-sm font-mono transition-all ${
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
        {activeSubTab === 'pro' && (
          <div className="space-y-6">
            {/* Main Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* BTC Dominance Chart */}
              <div className="glass-panel p-6">
                <h4 className="text-sm font-bold text-primary mb-4">BTC / TOTAL CAP RATIO</h4>
                <div className="h-48 bg-card/50 rounded border border-border/30 flex items-center justify-center">
                  <div className="text-center text-muted-foreground text-sm">
                    <Zap className="h-6 w-6 mx-auto mb-2 text-primary" />
                    BTC Dominance: 48.2%
                  </div>
                </div>
              </div>

              {/* Stablecoin Flows */}
              <div className="glass-panel p-6">
                <h4 className="text-sm font-bold text-primary mb-4">STABLECOIN FLOWS</h4>
                <div className="h-48 bg-card/50 rounded border border-border/30 flex items-center justify-center">
                  <div className="text-center text-muted-foreground text-sm">
                    <div className="space-y-2">
                      <div>USDT: $8.2B</div>
                      <div>USDC: $3.1B</div>
                      <div>DAI: $1.2B</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Market Overview */}
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">CRYPTO MARKET OVERVIEW</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="border-b border-border/30">
                    <tr>
                      <th className="text-left px-4 py-3 text-muted-foreground font-mono">Asset</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-mono">Price</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-mono">24h %</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-mono">Volume</th>
                      <th className="text-right px-4 py-3 text-muted-foreground font-mono">Dominance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cryptoData.map((crypto, idx) => (
                      <tr key={idx} className="border-b border-border/30 hover:bg-card/30">
                        <td className="px-4 py-3 text-foreground font-mono">{crypto.symbol}</td>
                        <td className="text-right px-4 py-3">${crypto.price.toFixed(2)}</td>
                        <td className={`text-right px-4 py-3 font-mono ${crypto.change > 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {crypto.change > 0 ? '+' : ''}{crypto.change.toFixed(2)}%
                        </td>
                        <td className="text-right px-4 py-3 text-muted-foreground">{crypto.volume}</td>
                        <td className="text-right px-4 py-3 text-cyan-400">{crypto.dominance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Liquidation Heatmap */}
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">LIQUIDATION HEATMAP (24H)</h4>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { price: '35K', longs: 45, shorts: 23 },
                  { price: '40K', longs: 78, shorts: 34 },
                  { price: '42K', longs: 156, shorts: 89 },
                  { price: '45K', longs: 67, shorts: 45 },
                  { price: '48K', longs: 34, shorts: 12 },
                  { price: '50K', longs: 12, shorts: 23 },
                  { price: '52K', longs: 8, shorts: 5 },
                  { price: '55K', longs: 3, shorts: 2 },
                ].map((item, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="text-xs text-muted-foreground text-center">{item.price}</div>
                    <div className="space-y-1">
                      <div className="h-6 bg-gradient-to-r from-red-600 to-red-500 rounded text-xs text-white flex items-center justify-center">
                        {item.longs}M
                      </div>
                      <div className="h-6 bg-gradient-to-r from-green-600 to-green-500 rounded text-xs text-white flex items-center justify-center">
                        {item.shorts}M
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Whale Tracker */}
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">WHALE TRACKER</h4>
              <div className="space-y-2">
                <div className="p-3 rounded bg-red-500/10 border border-red-500/30">
                  <div className="text-xs font-mono text-red-400">Large Sell: 2,500 BTC</div>
                  <div className="text-xs text-muted-foreground mt-1">Moved from exchange wallet</div>
                </div>
                <div className="p-3 rounded bg-green-500/10 border border-green-500/30">
                  <div className="text-xs font-mono text-green-400">Large Buy: 1,800 BTC</div>
                  <div className="text-xs text-muted-foreground mt-1">Accumulated at $41,200</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSubTab === 'flow' && (
          <div className="space-y-6">
            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">ORDER FLOW & CUMULATIVE VOLUME DELTA</h4>
              <div className="h-96 bg-card/50 rounded border border-border/30 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                  <div>Order Flow Chart (Lightweight Charts - TradingView style)</div>
                  <div className="text-xs mt-4">Cumulative Volume Delta analysis in real-time</div>
                </div>
              </div>
            </div>

            <div className="glass-panel p-6">
              <h4 className="text-sm font-bold text-primary mb-4">BTC ETF TRACKER</h4>
              <div className="space-y-3">
                {['IBIT', 'FBTC', 'ARKB', 'GBTC'].map((etf, idx) => (
                  <div key={idx} className="flex items-center justify-between p-3 rounded bg-card/50 border border-border/30">
                    <div>
                      <div className="text-sm font-mono text-foreground">{etf}</div>
                      <div className="text-xs text-muted-foreground">Bitcoin ETF</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-mono text-green-400">+{(Math.random() * 5).toFixed(2)}%</div>
                      <div className="text-xs text-muted-foreground">${(100 + Math.random() * 200).toFixed(2)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
