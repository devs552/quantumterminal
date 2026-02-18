import { NextRequest, NextResponse } from 'next/server';
import { generateCryptoData } from '@/lib/mock-data-generator';
import { coinGeckoAPI, transformCoinGeckoToCrypto } from '@/lib/external-apis';
import { CRYPTO_SYMBOLS } from '@/lib/constants';

/**
 * GET /api/data/crypto
 * Returns real-time crypto market data with fallback to mock data
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const useRealData = searchParams.get('real') !== 'false';
    const detailed = searchParams.get('detailed') === 'true';

    // Try to fetch real data from CoinGecko (free tier, unlimited)
    if (useRealData) {
      const realData = await fetchRealCryptoData();
      if (realData && realData.length > 0) {
        return NextResponse.json(
          {
            success: true,
            data: {
              cryptos: realData,
              timestamp: new Date().toISOString(),
              source: 'coingecko',
              detailed,
            },
            timestamp: new Date().toISOString(),
          },
          { headers: { 'Cache-Control': 'public, max-age=30' } }
        );
      }
    }

    // Fallback to mock data
    const mockCryptos = generateCryptoData();

    return NextResponse.json(
      {
        success: true,
        data: {
          cryptos: mockCryptos,
          timestamp: new Date().toISOString(),
          source: 'mock',
          detailed,
        },
        timestamp: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'public, max-age=30' } }
    );
  } catch (error) {
    console.error('[Crypto API] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch crypto data',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}

/**
 * Helper: Fetch real crypto data from CoinGecko
 */
async function fetchRealCryptoData() {
  try {
    // CoinGecko free API - unlimited requests
    const data = await coinGeckoAPI.getMarketData('market_cap_desc', 50);
    
    if (!data || data.length === 0) {
      return null;
    }

    return transformCoinGeckoToCrypto(data);
  } catch (error) {
    console.warn('[Crypto API] Real data fetch failed, will use mock');
    return null;
  }
}

/**
 * POST /api/data/crypto/watchlist
 * Create/update a crypto watchlist
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { symbols } = body;

    if (!Array.isArray(symbols)) {
      return NextResponse.json(
        {
          success: false,
          error: 'symbols must be an array',
          timestamp: new Date().toISOString(),
        },
        { status: 400 }
      );
    }

    // Fetch data for specific symbols
    const mockCryptos = generateCryptoData().filter((c) =>
      symbols.includes(c.symbol.toUpperCase())
    );

    return NextResponse.json(
      {
        success: true,
        data: {
          cryptos: mockCryptos,
          watchlist: symbols,
          timestamp: new Date().toISOString(),
        },
        timestamp: new Date().toISOString(),
      },
      { headers: { 'Cache-Control': 'no-cache' } }
    );
  } catch (error) {
    console.error('[Crypto API POST] Error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process request',
        timestamp: new Date().toISOString(),
      },
      { status: 500 }
    );
  }
}
