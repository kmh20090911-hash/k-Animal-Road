import { motion } from 'motion/react';
import { Book, CheckCircle2 } from 'lucide-react';
import { Animal, EndangeredStatus } from '../types';

interface EncyclopediaProps {
  discoveredIds: string[];
  allAnimals: Animal[];
  onSelect: (animal: Animal) => void;
}

const statusColorMap: Record<EndangeredStatus, string> = {
  stable: 'bg-green-500',
  vulnerable: 'bg-orange-500',
  endangered: 'bg-red-500',
};

export function Encyclopedia({ discoveredIds, allAnimals, onSelect }: EncyclopediaProps) {
  return (
    <div className="bg-white rounded-[40px] border-4 border-white p-8 shadow-2xl flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 shadow-inner">
            <Book size={24} />
          </div>
          <div>
            <h3 className="text-xl font-black text-slate-800 leading-tight">동물 도감</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Collection</p>
          </div>
        </div>
        <div className="px-5 py-2 bg-emerald-500 rounded-full border-2 border-emerald-400 shadow-lg shadow-emerald-200">
          <span className="text-xs font-black text-white">
            {discoveredIds.length} / {allAnimals.length} 발견
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7 gap-4">
        {allAnimals.map((animal) => {
          const isDiscovered = discoveredIds.includes(animal.id);
          
          return (
            <motion.button
              key={animal.id}
              whileHover={isDiscovered ? { scale: 1.05, y: -5 } : {}}
              whileTap={isDiscovered ? { scale: 0.95 } : {}}
              onClick={() => isDiscovered && onSelect(animal)}
              className={`relative aspect-square rounded-3xl overflow-hidden group border-4 transition-all duration-300 ${
                isDiscovered 
                  ? 'border-emerald-100 hover:border-emerald-400 cursor-pointer shadow-md' 
                  : 'border-slate-100 bg-slate-50 cursor-not-allowed'
              }`}
            >
              {isDiscovered ? (
                <>
                  <img
                    src={animal.image}
                    alt={animal.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-emerald-900/80 to-transparent p-2">
                    <p className="text-[10px] text-white font-black text-center truncate">{animal.name}</p>
                  </div>
                  <div className={`absolute top-2 right-2 w-3 h-3 rounded-full ring-2 ring-white shadow-sm ${statusColorMap[animal.status]}`} />
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center grayscale opacity-10">
                  <span className="text-2xl opacity-50">❓</span>
                </div>
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export function QuestTracker({ discoveredIds, allAnimals }: { discoveredIds: string[], allAnimals: Animal[] }) {
  const endangeredAnimals = allAnimals.filter(a => a.status === 'endangered');
  const discoveredEndangered = endangeredAnimals.filter(a => discoveredIds.includes(a.id));
  const progress = (discoveredEndangered.length / endangeredAnimals.length) * 100;

  return (
    <div className="bg-white/80 backdrop-blur-md rounded-[40px] p-8 border-2 border-emerald-100 shadow-2xl overflow-hidden group">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:animate-bounce">
          <CheckCircle2 size={20} />
        </div>
        <div>
          <h3 className="text-lg font-black text-emerald-900 leading-tight">오늘의 퀘스트</h3>
          <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest leading-none">Challenges</p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <div className="flex justify-between items-center mb-3">
            <p className="text-sm font-black text-slate-700">멸종위기 동물 탐험</p>
            <p className="text-xs font-black text-emerald-600 px-3 py-1 bg-emerald-100 rounded-full">
              {discoveredEndangered.length}/{endangeredAnimals.length}
            </p>
          </div>
          <div className="h-4 bg-slate-100 rounded-full overflow-hidden shadow-inner border-2 border-white">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-emerald-500 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.3)]"
            />
          </div>
        </div>
        
        <p className="text-xs font-bold text-slate-500 italic text-center">
          "지도의 따뜻한 색상을 찾아 클릭해보세요!"
        </p>
      </div>
    </div>
  );
}
