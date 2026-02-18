'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { MapLegend } from './MapLegend';
import { LayerControl } from './LayerControl';
import { useMapStore } from '@/store/mapStore';

// Dynamic import for MapLibre GL (client-only)
const MapLibreGLDynamic = dynamic(
  () => import('maplibre-gl').then(mod => ({ default: mod.Map })),
  { ssr: false, loading: () => <MapLoading /> }
);

function MapLoading() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-[#0A0E27]">
      <div className="text-center space-y-3">
        <div className="inline-block p-4 rounded-lg bg-[#0F1432]/50 border border-[#00D9FF]/20">
          <div className="text-sm font-mono text-[#00D9FF]">Initializing MapLibre GL...</div>
        </div>
        <div className="flex justify-center">
          <div className="animate-spin w-8 h-8 border-2 border-[#00D9FF] border-t-transparent rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function GlobalMap() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const [mapReady, setMapReady] = useState(false);
  const { toggleLayer } = useMapStore();

  // Initialize MapLibre GL map
  useEffect(() => {
    if (!mapContainer.current) return;

    const initializeMap = async () => {
      try {
        const maplibregl = await import('maplibre-gl');
        
        const map = new maplibregl.Map({
          container: mapContainer.current!,
          style: {
            version: 8,
            sources: {
              'osm': {
                type: 'raster',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
                tileSize: 256,
              },
            },
            layers: [
              {
                id: 'osm-layer',
                type: 'raster',
                source: 'osm',
              },
            ],
          },
          center: [0, 20],
          zoom: 2.5,
          pitch: 0,
          bearing: 0,
        });

        map.on('load', () => {
          setMapReady(true);
        });

        return () => {
          map.remove();
        };
      } catch (error) {
        console.error('[v0] Failed to initialize map:', error);
        setMapReady(true);
      }
    };

    initializeMap();
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col overflow-hidden">
      {/* Map Container */}
      <div
        ref={mapContainer}
        className="flex-1 relative bg-[#0A0E27]"
        style={{ minHeight: '400px' }}
      >
        {!mapReady && <MapLoading />}

        {/* Map Controls */}
        <div className="absolute top-4 right-4 z-20 space-y-2">
          <LayerControl 
            visibleLayers={{}} 
            onToggleLayer={(layerId) => toggleLayer(layerId)} 
          />
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 z-20">
          <MapLegend />
        </div>

        {/* Top-left Global Status */}
        <div className="absolute top-4 left-4 z-20">
          <div className="bg-[#0F1432]/50 backdrop-blur-md p-4 max-w-sm rounded-lg border border-[#00D9FF]/20">
            <div className="text-xs font-mono text-[#00D9FF] mb-2 tracking-wider">GLOBAL HOTSPOTS</div>
            <div className="space-y-1 text-xs font-mono text-[#B0B9C1]">
              <div className="flex justify-between">
                <span>Active Conflicts:</span>
                <span className="text-[#FF1744]">12</span>
              </div>
              <div className="flex justify-between">
                <span>Military Activity:</span>
                <span className="text-[#FFD700]">24</span>
              </div>
              <div className="flex justify-between">
                <span>Hotspots:</span>
                <span className="text-[#00D9FF]">8</span>
              </div>
              <div className="flex justify-between">
                <span>Anomalies:</span>
                <span className="text-[#0FFF50]">3</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom-right Coordinates & UTC */}
        <div className="absolute bottom-4 right-4 z-20">
          <div className="bg-[#0F1432]/50 backdrop-blur-md p-3 font-mono text-xs rounded-lg border border-[#00D9FF]/20">
            <div className="text-[#B0B9C1]">Lat: 20.0000 | Lon: 0.0000</div>
            <div className="text-[#00D9FF] text-xs mt-1">
              Zoom: 2.5 | UTC: {new Date().toLocaleTimeString('en-US', { hour12: false })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
