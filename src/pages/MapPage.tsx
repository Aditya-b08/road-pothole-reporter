import React, { useState } from 'react';
import MapComponent from '../components/MapComponent';
import { MOCK_REPORTS } from '../constants';
import { AlertTriangle, MapPin, Filter } from 'lucide-react';

const MapPage = () => {
  const [filter, setFilter] = useState<'All' | 'High' | 'Medium' | 'Low'>('All');

  const filteredReports = filter === 'All'
    ? MOCK_REPORTS
    : MOCK_REPORTS.filter(r => r.severity === filter);

  return (
    <div className="h-[calc(100vh-12rem)] md:h-[calc(100vh-8rem)] flex flex-col space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black tracking-tight">POTHOLE MAP</h1>
          <p className="text-neutral-500 font-medium flex items-center gap-1">
            <MapPin size={16} className="text-road-yellow" />
            Showing {filteredReports.length} reported hazards in your area
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-neutral-200 shadow-sm self-start">
          <div className="px-3 py-1.5 text-neutral-400">
            <Filter size={18} />
          </div>
          {(['All', 'High', 'Medium', 'Low'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-xl text-sm font-bold transition-all ${
                filter === f
                  ? 'bg-road-black text-white shadow-md'
                  : 'text-neutral-500 hover:text-road-black'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 relative min-h-[400px]">
        <MapComponent reports={filteredReports} />

        {/* Map Legend */}
        <div className="absolute bottom-6 left-6 z-10 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-neutral-200 shadow-lg space-y-3 hidden sm:block">
          <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400">Severity Legend</p>
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span>High Priority</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span>Medium Priority</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-bold">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span>Low Priority</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapPage;
