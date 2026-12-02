import { useState } from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { MINING_OPERATIONS } from '../data/fresnilloData';
import { MineOperation } from '../types';
import { ResilientImage } from './ResilientImage';

type MapFilter = 'all' | 'operations' | 'pipeline';

export function MexicoOperationsMap() {
  const [filter, setFilter] = useState<MapFilter>('all');
  const [selectedMineId, setSelectedMineId] = useState<string>('fresnillo');

  const visibleMines = MINING_OPERATIONS.filter((m) => {
    if (filter === 'operations') {
      return m.type === 'Underground' || m.type === 'Open-Pit';
    }
    if (filter === 'pipeline') {
      return m.type === 'Development Project' || m.type === 'Exploration Project';
    }
    return true;
  });

  const selectedMine: MineOperation =
    visibleMines.find((m) => m.id === selectedMineId) ||
    visibleMines[0] ||
    MINING_OPERATIONS[0];

  const getPinColor = (mine: MineOperation) => {
    if (mine.status === 'Suspended') return '#64748B';
    if (mine.status === 'Closure Phase') return '#94A3B8';
    if (mine.type === 'Development Project' || mine.type === 'Exploration Project') {
      return '#B69A5A';
    }
    return '#102D45';
  };

  return (
    <div className="bg-white border border-[#AEB8BF]/45">
      {/* Map Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#AEB8BF]/35 px-6 py-4 bg-[#F3F5F6]">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] text-[#B69A5A] uppercase">
            Interactive Portfolio Map
          </p>
          <h3 className="font-[family-name:var(--font-heading)] text-base sm:text-lg font-bold text-[#102D45]">
            Operations & Exploration Footprint Across Mexico
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-white p-1 border border-[#AEB8BF]/40">
          {(
            [
              { id: 'all', label: 'All Assets (12)' },
              { id: 'operations', label: 'Mine Units (8)' },
              { id: 'pipeline', label: 'Projects (4)' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                const firstMatch = MINING_OPERATIONS.find((m) =>
                  tab.id === 'all'
                    ? true
                    : tab.id === 'operations'
                      ? m.type === 'Underground' || m.type === 'Open-Pit'
                      : m.type === 'Development Project' || m.type === 'Exploration Project'
                );
                if (firstMatch) setSelectedMineId(firstMatch.id);
              }}
              className={`px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                filter === tab.id
                  ? 'bg-[#102D45] text-white'
                  : 'text-[#20272C]/75 hover:text-[#102D45]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Map + Detail Panel Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Map Canvas */}
        <div className="lg:col-span-7 relative bg-[#E9EEF2] min-h-[380px] sm:min-h-[460px] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
          <div className="relative w-full h-full min-h-[340px] flex items-center justify-center">
            {/* Stylized Geographic Silhouette of Mexico */}
            <svg
              viewBox="0 0 800 560"
              className="w-full h-auto max-h-[420px] select-none"
              role="img"
              aria-label="Map of Mexico displaying Fresnillo plc mining operations and exploration projects"
            >
              {/* Subtle Coordinate Grid */}
              <g stroke="#CBD5E1" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.7">
                <line x1="0" y1="140" x2="800" y2="140" />
                <line x1="0" y1="280" x2="800" y2="280" />
                <line x1="0" y1="420" x2="800" y2="420" />
                <line x1="200" y1="0" x2="200" y2="560" />
                <line x1="400" y1="0" x2="400" y2="560" />
                <line x1="600" y1="0" x2="600" y2="560" />
              </g>

              {/* Mexico Mainland & Baja California Peninsula */}
              <path
                d="M95,70 L175,65 L245,82 L315,72 L365,120 L405,180 L438,205 L465,245 L475,285 L505,335 L542,372 L595,388 L645,355 L698,352 L725,385 L685,435 L635,438 L595,478 L540,468 L475,442 L410,418 L355,392 L318,358 L272,308 L235,245 L188,185 L162,140 L125,95 Z"
                fill="#FFFFFF"
                stroke="#94A3B8"
                strokeWidth="2"
              />
              {/* Baja California Peninsula */}
              <path
                d="M95,70 L118,88 L128,132 L145,172 L162,215 L178,248 L168,255 L145,222 L125,178 L108,135 L88,90 Z"
                fill="#FFFFFF"
                stroke="#94A3B8"
                strokeWidth="2"
              />

              {/* Regional Mining Belt Labels */}
              <text x="165" y="102" fill="#64748B" fontSize="11" fontWeight="600" letterSpacing="1">
                SONORA
              </text>
              <text x="275" y="168" fill="#64748B" fontSize="11" fontWeight="600" letterSpacing="1">
                CHIHUAHUA
              </text>
              <text x="315" y="242" fill="#64748B" fontSize="11" fontWeight="600" letterSpacing="1">
                DURANGO
              </text>
              <text x="368" y="302" fill="#64748B" fontSize="11" fontWeight="600" letterSpacing="1">
                ZACATECAS
              </text>
              <text x="415" y="352" fill="#64748B" fontSize="10" fontWeight="600" letterSpacing="1">
                GUANAJUATO
              </text>
              <text x="455" y="395" fill="#64748B" fontSize="10" fontWeight="600" letterSpacing="1">
                MEXICO CITY (HQ)
              </text>

              {/* Mexico City HQ Marker */}
              <g transform="translate(442, 386)">
                <rect x="-4" y="-4" width="8" height="8" fill="#20272C" />
              </g>
            </svg>

            {/* Interactive Mine & Project Pins */}
            {visibleMines.map((mine) => {
              const isSelected = selectedMine.id === mine.id;
              const pinColor = getPinColor(mine);

              return (
                <button
                  key={mine.id}
                  type="button"
                  onClick={() => setSelectedMineId(mine.id)}
                  aria-label={`Select ${mine.name} in ${mine.state}`}
                  aria-pressed={isSelected}
                  style={{
                    left: `${mine.coordinates.x}%`,
                    top: `${mine.coordinates.y}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#102D45] z-10"
                >
                  <span
                    className={`flex items-center justify-center rounded-full border-2 border-white shadow-md transition-transform duration-150 ${
                      isSelected ? 'h-6 w-6 scale-125 ring-2 ring-[#B69A5A]' : 'h-4 w-4 group-hover:scale-125'
                    }`}
                    style={{ backgroundColor: pinColor }}
                  />
                  <span
                    className={`pointer-events-none absolute left-1/2 -translate-x-1/2 bottom-full mb-1.5 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap shadow-sm transition-opacity ${
                      isSelected
                        ? 'bg-[#102D45] text-white opacity-100 z-20'
                        : 'bg-white/95 text-[#20272C] opacity-0 group-hover:opacity-100 border border-[#AEB8BF]/50'
                    }`}
                  >
                    {mine.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Map Legend */}
          <div className="mt-4 pt-3 border-t border-[#AEB8BF]/40 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#20272C]/80">
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#102D45] inline-block" aria-hidden="true" />
              Operating Mine
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#B69A5A] inline-block" aria-hidden="true" />
              Development / Exploration
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#64748B] inline-block" aria-hidden="true" />
              Suspended / Closure Phase
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 bg-[#20272C] inline-block" aria-hidden="true" />
              Mexico City HQ
            </span>
          </div>
        </div>

        {/* Right: Selected Asset Panel + Quick Asset Selector */}
        <div className="lg:col-span-5 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#AEB8BF]/40 bg-white">
          <div>
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#102D45]">
              <ResilientImage
                src={selectedMine.image}
                alt={selectedMine.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#20272C]/70 font-medium">
                <span className="inline-flex items-center gap-1 text-[#102D45] font-semibold">
                  <MapPin className="h-3.5 w-3.5 text-[#B69A5A]" aria-hidden="true" />
                  {selectedMine.state}
                </span>
                <span aria-hidden="true">·</span>
                <span>{selectedMine.type}</span>
                <span aria-hidden="true">·</span>
                <span
                  className={
                    selectedMine.status === 'Suspended'
                      ? 'text-amber-700 font-semibold'
                      : 'text-[#102D45] font-semibold'
                  }
                >
                  {selectedMine.status}
                </span>
              </div>

              <div>
                <h4 className="font-[family-name:var(--font-heading)] text-xl font-bold text-[#102D45]">
                  {selectedMine.name}
                </h4>
                <p className="mt-1 text-xs font-semibold tracking-wide text-[#B69A5A]">
                  Primary Output: {selectedMine.metals}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-[#20272C]/85">
                {selectedMine.description}
              </p>

              <ul className="space-y-1.5 pt-1 text-xs text-[#20272C]/80">
                {selectedMine.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B69A5A]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <a
                  href={selectedMine.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#102D45] hover:text-[#B69A5A] transition-colors"
                >
                  View Official Asset Disclosures
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Asset Switcher List */}
          <div className="border-t border-[#AEB8BF]/35 bg-[#F3F5F6] p-4">
            <p className="text-[11px] font-semibold tracking-wider text-[#20272C]/65 uppercase mb-2.5">
              Select Location ({visibleMines.length})
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {visibleMines.map((mine) => (
                <button
                  key={mine.id}
                  type="button"
                  onClick={() => setSelectedMineId(mine.id)}
                  className={`px-2.5 py-1.5 text-left text-xs font-medium truncate transition-colors ${
                    selectedMine.id === mine.id
                      ? 'bg-[#102D45] text-white'
                      : 'bg-white text-[#20272C] hover:bg-[#102D45]/10 border border-[#AEB8BF]/30'
                  }`}
                >
                  {mine.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
