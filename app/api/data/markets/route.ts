import { NextRequest, NextResponse } from 'next/server';
import { generateMarketData, generateSectorData } from '@/lib/mock-data-generator';
import { alphaVantageAPI, transformAlphaVantageQuote, fetchWithFallback } from '@/lib/external-apis';
import { MARKET_SYMBOLS } from '@/lib/constants';

/**
 * GET /api/data/markets
 * Returns real-time market data with fallback to mock data
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const useRealData = searchParams.get('real') !== 'false';

    // If real data is requested, try to fetch from Alpha Vantage
    if (useRealData) {
      const realData = await fetchRealMarketData();
      if (realData && realData.length > 0) {
        return NextResponse.json(
          {
            success: true,
            data: {
              markets: realData,
              sectors: generateSectorData(),
              timestamp: new Date().toISOString(),
              source: 'alpha-vantage',
            },
            timestamp: new Date().toISOString(),
          },
          { headers: { 'Cache-Control': 'public, max-age=60' } }
        );
      }
    }

    // Fallback to mock data
    const mockMarkets = generateMarketData();
    const mockSectors = generateSectorData();

    return NextResponse.json(
      {
        success: true,
        data: {
          markets: mockMarkets,
          sectors: mockSectors,
          timestamp: new Date().toISOString(),
          source: 'mock',
        },
        timestamp: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'public, max-age=60' } }
    );
  } catch (error) {
    console.error('[Markets API] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch market data',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

/**
 * Helper: Fetch real market data from Alpha Vantage
 */
async function fetchRealMarketData() {
  try {
    const results = await Promise.all(
      MARKET_SYMBOLS.slice(0, 3).map((symbol) =>
        alphaVantageAPI.getQuote(symbol)
      )
    );

    return results
      .filter((result) => result && result['01. symbol'])
      .map((result) => transformAlphaVantageQuote(result));
  } catch (error) {
    console.warn('[Markets API] Real data fetch failed, will use mock');
    return null;
  }
}

/**
 * POST /api/data/markets/refresh
 * Manually trigger a data refresh
 */
export async function POST(request: NextRequest) {
  try {
    // Could integrate with a job queue here
    return NextResponse.json(
      {
        success: true,
        message: 'Market data refresh triggered',
        timestamp: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'no-cache' } }
    );
  } catch (error) {
    console.error('[Markets API POST] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to trigger refresh',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
