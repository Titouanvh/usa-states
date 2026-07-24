'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import L from 'leaflet';
import * as topojson from 'topojson-client';
import type { StateData } from '@/types/state';
import { cn } from '@/lib/utils';

const GEOJSON_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

interface UsMapProps {
  states: StateData[];
  metric?: 'taxBurden' | 'costOfLiving' | 'engineerScore';
  onStateHover?: (state: StateData | null) => void;
  onStateClick?: (slug: string) => void;
  selectedStateId?: string | null;
  className?: string;
}

function getPoliticalColor(lean: string): string {
  switch (lean) {
    case 'Strongly Republican': return '#b91c1c';
    case 'Leaning Republican': return '#ef4444';
    case 'Swing': return '#6b7280';
    case 'Leaning Democratic': return '#3b82f6';
    case 'Strongly Democratic': return '#1d4ed8';
    default: return '#6b7280';
  }
}

function getPoliticalLabel(lean: string): string {
  switch (lean) {
    case 'Strongly Republican': return 'Rép. fort';
    case 'Leaning Republican': return 'Rép. modéré';
    case 'Swing': return 'Swing';
    case 'Leaning Democratic': return 'Dém. modéré';
    case 'Strongly Democratic': return 'Dém. fort';
    default: return lean;
  }
}

function FitBoundsOnLoad({ geoData }: { geoData: any }) {
  useEffect(() => {
    if (geoData) {
      try {
        const bounds = L.geoJSON(geoData).getBounds();
        const map = document.querySelector('.leaflet-container') as any;
        if (map && map._leaflet_id) {
          const leafletMap = (L as any).DomUtil.get(map);
          // Fit bounds with some padding, then disable interactions
        }
      } catch {}
    }
  }, [geoData]);
  return null;
}

const stateAbbrToId: Record<string, string> = {
  '01': 'AL', '02': 'AK', '04': 'AZ', '05': 'AR', '06': 'CA',
  '08': 'CO', '09': 'CT', '10': 'DE', '11': 'DC', '12': 'FL',
  '13': 'GA', '15': 'HI', '16': 'ID', '17': 'IL', '18': 'IN',
  '19': 'IA', '20': 'KS', '21': 'KY', '22': 'LA', '23': 'ME',
  '24': 'MD', '25': 'MA', '26': 'MI', '27': 'MN', '28': 'MS',
  '29': 'MO', '30': 'MT', '31': 'NE', '32': 'NV', '33': 'NH',
  '34': 'NJ', '35': 'NM', '36': 'NY', '37': 'NC', '38': 'ND',
  '39': 'OH', '40': 'OK', '41': 'OR', '42': 'PA', '44': 'RI',
  '45': 'SC', '46': 'SD', '47': 'TN', '48': 'TX', '49': 'UT',
  '50': 'VT', '51': 'VA', '53': 'WA', '54': 'WV', '55': 'WI',
  '56': 'WY',
};

const stateNames: Record<string, string> = {
  '01': 'Alabama', '02': 'Alaska', '04': 'Arizona', '05': 'Arkansas',
  '06': 'California', '08': 'Colorado', '09': 'Connecticut', '10': 'Delaware',
  '11': 'District of Columbia', '12': 'Florida', '13': 'Georgia',
  '15': 'Hawaii', '16': 'Idaho', '17': 'Illinois', '18': 'Indiana',
  '19': 'Iowa', '20': 'Kansas', '21': 'Kentucky', '22': 'Louisiana',
  '23': 'Maine', '24': 'Maryland', '25': 'Massachusetts', '26': 'Michigan',
  '27': 'Minnesota', '28': 'Mississippi', '29': 'Missouri', '30': 'Montana',
  '31': 'Nebraska', '32': 'Nevada', '33': 'New Hampshire', '34': 'New Jersey',
  '35': 'New Mexico', '36': 'New York', '37': 'North Carolina', '38': 'North Dakota',
  '39': 'Ohio', '40': 'Oklahoma', '41': 'Oregon', '42': 'Pennsylvania',
  '44': 'Rhode Island', '45': 'South Carolina', '46': 'South Dakota',
  '47': 'Tennessee', '48': 'Texas', '49': 'Utah', '50': 'Vermont',
  '51': 'Virginia', '53': 'Washington', '54': 'West Virginia',
  '55': 'Wisconsin', '56': 'Wyoming',
};

export function UsMap({
  states,
  onStateHover,
  onStateClick,
  selectedStateId,
  className,
}: UsMapProps) {
  const [geoData, setGeoData] = useState<any>(null);
  const geoJsonKey = useRef(0);
  const statesMap = useRef<Map<string, StateData>>(new Map());
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  useEffect(() => {
    const map = new Map<string, StateData>();
    states.forEach(s => map.set(s.name, s));
    statesMap.current = map;
  }, [states]);

  useEffect(() => {
    fetch(GEOJSON_URL)
      .then(r => r.json())
      .then(data => {
        const geojson = topojson.feature(data, data.objects.states);
        setGeoData(geojson);
        geoJsonKey.current += 1;
      })
      .catch(() => {});
  }, []);

  const onEachFeature = useCallback(
    (feature: any, layer: L.Layer) => {
      const stateName = feature.properties.name;
      const stateData = statesMap.current.get(stateName);

      const pathLayer = layer as L.Path;
      pathLayer.on({
        mouseover: () => {
          setHoveredState(stateName);
          if (onStateHover && stateData) onStateHover(stateData);
          pathLayer.setStyle({ fillOpacity: 0.85, weight: 2 });
        },
        mouseout: () => {
          setHoveredState(null);
          if (onStateHover) onStateHover(null);
          pathLayer.setStyle({ fillOpacity: 0.65, weight: 0.5 });
        },
        click: () => {
          const stateData = statesMap.current.get(stateName);
          if (onStateClick && stateData) onStateClick(stateData.slug);
        },
      });
    },
    [onStateHover, onStateClick],
  );

  const style = useCallback(
    (feature: any) => {
      const stateData = statesMap.current.get(feature.properties.name);
      const lean = stateData?.cultureAndPolitics.politicalLean ?? 'Swing';
      const fillColor = getPoliticalColor(lean);
      const isSelected = selectedStateId && stateData?.id === selectedStateId;
      const isHovered = feature.properties.name === hoveredState;

      return {
        fillColor,
        weight: isSelected || isHovered ? 2 : 0.5,
        opacity: 1,
        color: isSelected ? '#fbbf24' : isHovered ? '#fef3c7' : '#1e293b',
        fillOpacity: isSelected ? 0.85 : isHovered ? 0.8 : 0.65,
      };
    },
    [selectedStateId, hoveredState],
  );

  if (typeof window === 'undefined') return null;

  return (
    <div className={cn('h-[500px] w-full rounded-xl overflow-hidden border border-slate-700/50 relative', className)}>
      <div className="absolute top-3 right-3 z-[1000] rounded-lg border border-slate-700 bg-slate-900/90 backdrop-blur-sm px-3 py-2 text-xs shadow-xl">
        <p className="text-slate-400 font-medium mb-1.5">Orientation politique</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="text-red-400">● Rép.</span>
          <span className="text-blue-400">● Dém.</span>
          <span className="text-slate-400">● Swing</span>
        </div>
      </div>

      <div className="absolute bottom-3 left-3 z-[1000] rounded-lg border border-slate-700 bg-slate-900/80 backdrop-blur-sm px-2.5 py-1.5 text-xs text-slate-500 shadow-xl">
        Carte fixe — survolez un État pour les détails
      </div>

      <MapContainer
        center={[37.5, -96]}
        zoom={3.8}
        className="h-full w-full"
        zoomControl={false}
        attributionControl={false}
        dragging={false}
        scrollWheelZoom={false}
        doubleClickZoom={false}
        touchZoom={false}
        keyboard={false}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />
        {geoData && (
          <GeoJSON
            key={geoJsonKey.current}
            data={geoData}
            style={style}
            onEachFeature={onEachFeature}
          />
        )}
      </MapContainer>
    </div>
  );
}
