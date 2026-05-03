import { motion } from 'motion/react';

interface MapProps {
  onRegionClick: (regionId: string) => void;
  selectedRegion: string | null;
}

const regions = [
  { id: 'gangwon', name: '강원도', path: 'M 180,50 L 250,50 L 250,150 L 180,150 Z', color: '#fef3c7', activeColor: '#fbbf24' }, // Amber
  { id: 'gyeonggi', name: '경기도/서울', path: 'M 100,60 L 180,60 L 180,130 L 100,130 Z', color: '#dbeafe', activeColor: '#3b82f6' }, // Blue
  { id: 'chungcheong', name: '충청도', path: 'M 100,130 L 180,130 L 180,200 L 100,200 Z', color: '#ecfccb', activeColor: '#84cc16' }, // Lime
  { id: 'jeolla', name: '전라도', path: 'M 80,200 L 160,200 L 160,300 L 80,300 Z', color: '#d1fae5', activeColor: '#10b981' }, // Emerald
  { id: 'gyeongsang', name: '경상도', path: 'M 160,150 L 260,150 L 260,300 L 160,300 Z', color: '#fce7f3', activeColor: '#ec4899' }, // Pink
  { id: 'jeju', name: '제주도', path: 'M 80,350 L 160,350 L 160,380 L 80,380 Z', color: '#ffedd5', activeColor: '#f97316' }, // Orange
];

export function Map({ onRegionClick, selectedRegion }: MapProps) {
  return (
    <div className="relative w-full max-w-lg mx-auto rounded-[40px] p-8 overflow-hidden">
      <svg
        viewBox="0 0 300 400"
        className="w-full h-auto drop-shadow-2xl"
      >
        {regions.map((region) => (
          <motion.path
            key={region.id}
            d={region.path}
            fill={selectedRegion === region.id ? region.activeColor : region.color}
            stroke={selectedRegion === region.id ? 'white' : '#cbd5e1'}
            strokeWidth={selectedRegion === region.id ? '4' : '2'}
            whileHover={{ scale: 1.05, filter: 'brightness(1.1)', transition: { duration: 0.2 } }}
            onClick={() => onRegionClick(region.id)}
            className="cursor-pointer transition-all"
            initial={false}
            style={{ 
              transformOrigin: 'center',
              filter: selectedRegion === region.id ? `drop-shadow(0 0 10px ${region.activeColor}44)` : 'none'
            }}
          />
        ))}

        {/* Labels */}
        {regions.map((region) => {
          const coords = {
            gangwon: { x: 215, y: 100 },
            gyeonggi: { x: 140, y: 95 },
            chungcheong: { x: 140, y: 165 },
            jeolla: { x: 120, y: 250 },
            gyeongsang: { x: 210, y: 225 },
            jeju: { x: 120, y: 370 },
          }[region.id as keyof typeof coords];

          return (
            <text
              key={region.id + '-label'}
              x={coords?.x}
              y={coords?.y}
              className={`text-[12px] font-black pointer-events-none select-none transition-colors ${
                selectedRegion === region.id ? 'fill-white' : 'fill-slate-600'
              }`}
              textAnchor="middle"
            >
              {region.name}
            </text>
          );
        })}
      </svg>
      
      <div className="mt-8 flex justify-center gap-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">위험</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-orange-400"></div>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">취약</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
          <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">안정</span>
        </div>
      </div>
    </div>
  );
}
