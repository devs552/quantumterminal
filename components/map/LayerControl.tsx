'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface LayerControlProps {
  visibleLayers: Record<string, boolean>;
  onToggleLayer: (layerId: string) => void;
}

const LAYER_CATEGORIES = {
  Intelligence: [
    { id: 'intel', label: 'Intel Hotspots', icon: '🎯', color: 'cyan' },
    { id: 'conflicts', label: 'Conflict Zones', icon: '⚔', color: 'red' },
    { id: 'military', label: 'Military Bases', icon: '🏛', color: 'amber' },
  ],
  Infrastructure: [
    { id: 'nuclear', label: 'Nuclear Sites', icon: '☢', color: 'red' },
    { id: 'spaceports', label: 'Spaceports', icon: '🚀', color: 'cyan' },
    { id: 'cables', label: 'Undersea Cables', icon: '🔌', color: 'blue' },
    { id: 'pipelines', label: 'Pipelines', icon: '🛢', color: 'orange' },
    { id: 'datacenters', label: 'AI Data Centers', icon: '🖥', color: 'cyan' },
  ],
  Transportation: [
    { id: 'shipping', label: 'Ship Traffic', icon: '🚢', color: 'blue' },
    { id: 'flights', label: 'Flight Activity', icon: '✈', color: 'green' },
  ],
  Events: [
    { id: 'protests', label: 'Protests', icon: '📢', color: 'amber' },
    { id: 'displacement', label: 'Displacement', icon: '👥', color: 'red' },
  ],
  Natural: [
    { id: 'weather', label: 'Weather Alerts', icon: '⛈', color: 'green' },
    { id: 'earthquakes', label: 'Earthquakes', icon: '🌋', color: 'red' },
  ],
};

export function LayerControl({ visibleLayers, onToggleLayer }: LayerControlProps) {
  const [expanded, setExpanded] = useState(true);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    Intelligence: true,
    Infrastructure: false,
    Transportation: false,
    Events: false,
    Natural: false,
  });

  const toggleCategory = (category: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [category]: !prev[category],
    }));
  };

  if (!expanded) {
    return (
      <button
        onClick={() => setExpanded(true)}
        className="glass-panel p-2 text-xs font-mono text-primary hover:bg-primary/20 transition-all"
      >
        <ChevronUp className="h-4 w-4" />
      </button>
    );
  }

  return (
    <div className="glass-panel w-48 max-h-96 overflow-y-auto">
      <div className="flex items-center justify-between p-3 border-b border-border/30">
        <span className="text-xs font-mono text-primary">MAP LAYERS</span>
        <button
          onClick={() => setExpanded(false)}
          className="text-muted-foreground hover:text-primary"
        >
          <ChevronDown className="h-3 w-3" />
        </button>
      </div>

      <div className="p-2 space-y-2">
        {Object.entries(LAYER_CATEGORIES).map(([category, layers]) => (
          <div key={category}>
            <button
              onClick={() => toggleCategory(category)}
              className="w-full text-left text-xs font-semibold text-primary px-2 py-1 hover:bg-primary/10 rounded transition-all flex items-center justify-between"
            >
              {category}
              <span className="text-xs">{expandedCategories[category] ? '▼' : '▶'}</span>
            </button>

            {expandedCategories[category] && (
              <div className="ml-2 space-y-1">
                {layers.map((layer) => (
                  <label
                    key={layer.id}
                    className="flex items-center gap-2 px-2 py-1 text-xs cursor-pointer hover:bg-card/50 rounded transition-all"
                  >
                    <input
                      type="checkbox"
                      checked={visibleLayers[layer.id] || false}
                      onChange={() => onToggleLayer(layer.id)}
                      className="w-3 h-3 cursor-pointer"
                    />
                    <span className="text-lg">{layer.icon}</span>
                    <span className="text-muted-foreground">{layer.label}</span>
                  </label>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
