'use client';

import React, { useMemo } from 'react';
import { X, TrendingUp, AlertCircle, Clock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAlertStore } from '@/store/alertStore';
import { SEVERITY_COLORS } from '@/lib/constants';

interface RightPanelProps {
  onClose: () => void;
}

export function RightPanel({ onClose }: RightPanelProps) {
  const { alerts, getCriticalCount } = useAlertStore();
  const criticalCount = getCriticalCount();
  const recentAlerts = useMemo(() => alerts.slice(0, 5), [alerts]);

  // Calculate risk score from alerts
  const riskScore = useMemo(() => {
    const criticalWeight = criticalCount * 15;
    const warningCount = alerts.filter(a => a.severity === 'warning').length;
    const warningWeight = warningCount * 8;
    return Math.min(100, Math.floor(criticalWeight + warningWeight));
  }, [alerts, criticalCount]);

  const getRiskLevel = (score: number) => {
    if (score >= 80) return { label: 'CRITICAL', color: '#FF1744' };
    if (score >= 60) return { label: 'HIGH', color: '#FFD700' };
    if (score >= 40) return { label: 'MEDIUM', color: '#FFA500' };
    return { label: 'LOW', color: '#0FFF50' };
  };

  const riskLevel = getRiskLevel(riskScore);

  return (
    <div className="flex flex-col h-full bg-[#0F1432]/30">
      {/* Header */}
      <div className="px-4 py-3 flex items-center justify-between border-b border-[#00D9FF]/20 bg-[#0F1432]/50 backdrop-blur-sm">
        <div>
          <h3 className="text-sm font-bold text-[#00D9FF] font-mono">◆ AI INSIGHTS</h3>
          <p className="text-xs text-[#7A8391]">Real-time analysis & alerts</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="text-[#7A8391] hover:text-[#FF1744]"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Risk Score Card */}
        <div className="bg-[#1A1F3A]/50 border border-[#00D9FF]/20 rounded-lg p-4 space-y-3 backdrop-blur-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-[#7A8391] tracking-wider">RISK SCORE</span>
            <span className="text-xs font-bold font-mono px-2 py-1 rounded" style={{ color: riskLevel.color }}>
              {riskLevel.label}
            </span>
          </div>
          <div className="text-4xl font-bold font-mono" style={{ color: riskLevel.color }}>
            {riskScore}
            <span className="text-lg text-[#7A8391]">/100</span>
          </div>
          <div className="w-full bg-[#0A0E27] rounded-full h-2 overflow-hidden border border-[#00D9FF]/10">
            <div
              className="h-full transition-all duration-500"
              style={{
                width: `${riskScore}%`,
                background: `linear-gradient(90deg, #0FFF50 0%, #FFD700 50%, #FF1744 100%)`,
              }}
            />
          </div>
        </div>

        {/* Market Sentiment */}
        <div className="bg-[#1A1F3A]/50 border border-[#00D9FF]/20 rounded-lg p-4 space-y-3 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#0FFF50]" />
            <span className="text-sm font-mono text-[#00D9FF] tracking-wider">MARKET SENTIMENT</span>
          </div>
          <div className="space-y-2 text-sm font-mono">
            <div className="flex justify-between">
              <span className="text-[#7A8391]">Bullish</span>
              <span className="text-[#0FFF50] font-bold">42%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A8391]">Neutral</span>
              <span className="text-[#B0B9C1]">35%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A8391]">Bearish</span>
              <span className="text-[#FF1744] font-bold">23%</span>
            </div>
          </div>
        </div>

        {/* Critical Alerts */}
        <div className="bg-[#1A1F3A]/50 border border-[#FF1744]/20 rounded-lg p-4 space-y-3 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-[#FF1744]" />
            <span className="text-sm font-mono text-[#FF1744] tracking-wider">CRITICAL ALERTS</span>
            {criticalCount > 0 && (
              <span className="ml-auto text-xs bg-[#FF1744]/20 text-[#FF1744] px-2 py-1 rounded font-mono font-bold">
                {criticalCount}
              </span>
            )}
          </div>
          <div className="space-y-2">
            {recentAlerts.length > 0 ? (
              recentAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className="p-2 rounded border transition-all"
                  style={{
                    backgroundColor: `${alert.severity === 'critical' ? '#FF1744' : '#FFD700'}20`,
                    borderColor: `${alert.severity === 'critical' ? '#FF1744' : '#FFD700'}40`,
                  }}
                >
                  <div
                    className="text-xs font-mono font-bold"
                    style={{ color: alert.severity === 'critical' ? '#FF1744' : '#FFD700' }}
                  >
                    {alert.title}
                  </div>
                  <div className="text-xs text-[#B0B9C1] mt-1">{alert.description}</div>
                </div>
              ))
            ) : (
              <div className="text-xs text-[#7A8391] text-center py-4">No critical alerts</div>
            )}
          </div>
        </div>

        {/* Intelligence Feed */}
        <div className="bg-[#1A1F3A]/50 border border-[#00D9FF]/20 rounded-lg p-4 space-y-3 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#00D9FF]" />
            <span className="text-sm font-mono text-[#00D9FF] tracking-wider">LATEST INTEL</span>
          </div>
          <div className="space-y-3 text-xs">
            <div className="pb-2 border-b border-[#00D9FF]/10">
              <div className="text-[#7A8391] font-mono">14:32 UTC</div>
              <div className="text-[#B0B9C1] mt-1">Fed speakers signal pause on rate hikes</div>
            </div>
            <div className="pb-2 border-b border-[#00D9FF]/10">
              <div className="text-[#7A8391] font-mono">14:18 UTC</div>
              <div className="text-[#B0B9C1] mt-1">ECB Lagarde speech - hawkish tone detected</div>
            </div>
            <div>
              <div className="text-[#7A8391] font-mono">13:45 UTC</div>
              <div className="text-[#B0B9C1] mt-1">PMI data beats expectations globally</div>
            </div>
          </div>
        </div>

        {/* Powered by AI */}
        <div className="bg-[#0FFF50]/5 border border-[#0FFF50]/20 rounded-lg p-3 text-xs text-center">
          <div className="flex items-center justify-center gap-1 text-[#0FFF50] font-mono">
            <Zap className="h-3 w-3" />
            <span>Powered by AI Analysis Engine</span>
          </div>
        </div>
      </div>
    </div>
  );
}
