// Risk Scoring Algorithm for Quantum Terminal
// Analyzes multiple data sources to generate comprehensive risk assessment

export interface RiskFactors {
  marketVolatility: number; // 0-10
  geopoliticalTension: number; // 0-10
  macroEconomic: number; // 0-10
  cryptoLiquidity: number; // 0-10
  technicalBreakdown: number; // 0-10
  liquidationRisk: number; // 0-10
}

export interface RiskAssessment {
  overallScore: number; // 0-10
  level: 'LOW' | 'MODERATE' | 'ELEVATED' | 'CRITICAL';
  factors: RiskFactors;
  cascadingRisks: string[];
  recommendations: string[];
  timestamp: number;
}

export function calculateRiskScore(factors: RiskFactors): RiskAssessment {
  // Weighted calculation
  const weights = {
    marketVolatility: 0.25,
    geopoliticalTension: 0.20,
    macroEconomic: 0.20,
    cryptoLiquidity: 0.15,
    technicalBreakdown: 0.15,
    liquidationRisk: 0.05,
  };

  const overallScore =
    factors.marketVolatility * weights.marketVolatility +
    factors.geopoliticalTension * weights.geopoliticalTension +
    factors.macroEconomic * weights.macroEconomic +
    factors.cryptoLiquidity * weights.cryptoLiquidity +
    factors.technicalBreakdown * weights.technicalBreakdown +
    factors.liquidationRisk * weights.liquidationRisk;

  let level: 'LOW' | 'MODERATE' | 'ELEVATED' | 'CRITICAL';
  if (overallScore < 3) level = 'LOW';
  else if (overallScore < 5) level = 'MODERATE';
  else if (overallScore < 7.5) level = 'ELEVATED';
  else level = 'CRITICAL';

  const cascadingRisks = identifyCascadingRisks(factors);
  const recommendations = generateRecommendations(factors, level);

  return {
    overallScore: Math.round(overallScore * 10) / 10,
    level,
    factors,
    cascadingRisks,
    recommendations,
    timestamp: Date.now(),
  };
}

function identifyCascadingRisks(factors: RiskFactors): string[] {
  const risks: string[] = [];

  if (factors.marketVolatility > 7) {
    risks.push('High market volatility may trigger stop-loss cascades');
  }

  if (factors.liquidationRisk > 6) {
    risks.push('Liquidation cascade risk detected in crypto markets');
  }

  if (factors.geopoliticalTension > 7 && factors.macroEconomic > 6) {
    risks.push('Geopolitical tensions + macro weakness = multiplier effect');
  }

  if (factors.technicalBreakdown > 7) {
    risks.push('Technical breakdown may accelerate selling pressure');
  }

  if (factors.cryptoLiquidity < 3) {
    risks.push('Low crypto liquidity reduces emergency exit options');
  }

  return risks;
}

function generateRecommendations(factors: RiskFactors, level: string): string[] {
  const recommendations: string[] = [];

  if (level === 'CRITICAL') {
    recommendations.push('ALERT: Consider reducing exposure immediately');
    recommendations.push('Increase hedging positions');
    recommendations.push('Monitor real-time feeds for escalation');
  } else if (level === 'ELEVATED') {
    recommendations.push('Review position sizing');
    recommendations.push('Tighten stop losses');
    recommendations.push('Increase monitoring frequency');
  }

  if (factors.marketVolatility > 7) {
    recommendations.push('Use limit orders instead of market orders');
  }

  if (factors.cryptoLiquidity < 4) {
    recommendations.push('Reduce size on illiquid altcoins');
  }

  if (factors.geopoliticalTension > 6) {
    recommendations.push('Diversify to uncorrelated assets');
  }

  return recommendations;
}

// Real-time risk factor provider
export function getRealTimeRiskFactors(): RiskFactors {
  // In production, these would be calculated from real market data
  return {
    marketVolatility: 5.2 + Math.random() * 2,
    geopoliticalTension: 4.5 + Math.random() * 2,
    macroEconomic: 4.8 + Math.random() * 2,
    cryptoLiquidity: 6.2 + Math.random() * 2,
    technicalBreakdown: 4.1 + Math.random() * 2,
    liquidationRisk: 3.2 + Math.random() * 2,
  };
}
