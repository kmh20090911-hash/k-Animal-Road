/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Map } from './components/Map';
import { AnimalCard } from './components/AnimalCard';
import { Encyclopedia, QuestTracker } from './components/Encyclopedia';
import { animals } from './data/animals';
import { Animal } from './types';
import { Globe, BookOpen, Map as MapIcon, Sparkles } from 'lucide-react';

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [activeAnimal, setActiveAnimal] = useState<Animal | null>(null);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('discoveredAnimals');
    return saved ? JSON.parse(saved) : [];
  });

  const handleRegionClick = useCallback((regionId: string) => {
    setSelectedRegion(regionId);
    
    // Logic: Pick an animal from this region, or occasionally a national random one
    const regionAnimals = animals.filter(a => a.region.includes(regionId));
    const nationalAnimals = animals.filter(a => a.region.includes('national'));
    
    // 20% chance to show a national random animal instead of regional one
    let targetAnimal: Animal;
    if (Math.random() < 0.2) {
      targetAnimal = nationalAnimals[Math.floor(Math.random() * nationalAnimals.length)];
    } else {
      targetAnimal = regionAnimals[Math.floor(Math.random() * regionAnimals.length)];
    }

    if (targetAnimal) {
      setActiveAnimal(targetAnimal);
      setDiscoveredIds(prev => {
        if (!prev.includes(targetAnimal.id)) {
          const next = [...prev, targetAnimal.id];
          localStorage.setItem('discoveredAnimals', JSON.stringify(next));
          return next;
        }
        return prev;
      });
    }
  }, []);

  const closeOverlay = () => {
    setActiveAnimal(null);
    setSelectedRegion(null);
  };

  return (
    <div className="min-h-screen bg-sky-50 font-sans text-slate-800 selection:bg-emerald-100">
      {/* Header */}
      <header className="sticky top-6 left-8 right-8 z-40 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500 rounded-2xl shadow-lg flex items-center justify-center text-2xl">
              🐾
            </div>
            <div>
              <h1 className="text-2xl font-black text-emerald-900 leading-none">동물 한국</h1>
              <p className="text-sm font-bold text-emerald-700 opacity-75">토종 동물이 들려주는 우리 지역 이야기</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4 bg-white/80 backdrop-blur-md px-6 py-3 rounded-full border-2 border-emerald-100 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></span>
              <span className="text-sm font-bold text-slate-600 uppercase tracking-wider">진행 중:</span>
              <span className="text-sm font-black text-emerald-600">
                {discoveredIds.length} / {animals.length} 발견
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 pb-32">
        <div className="flex flex-col lg:flex-row w-full gap-8">
          
          {/* Main Map Area */}
          <section className="flex-1 space-y-8">
            <div className="bg-white/40 rounded-[40px] border-4 border-white shadow-2xl p-8 overflow-hidden">
              <div className="mb-8 text-center">
                <h2 className="text-3xl font-black text-emerald-900 mb-2">어디로 떠날까요?</h2>
                <p className="text-emerald-700/70 font-bold">지도의 지역을 클릭하여 숨어있는 친구들을 찾아보세요!</p>
              </div>
              <Map onRegionClick={handleRegionClick} selectedRegion={selectedRegion} />
            </div>
            
            <div id="encyclopedia">
              <Encyclopedia 
                discoveredIds={discoveredIds} 
                allAnimals={animals} 
                onSelect={(animal) => setActiveAnimal(animal)}
              />
            </div>
          </section>

          {/* Sidebar Area */}
          <aside className="w-full lg:w-[380px] space-y-6">
            <QuestTracker discoveredIds={discoveredIds} allAnimals={animals} />
            
            <div className="bg-white rounded-[40px] p-8 border-t-8 border-emerald-500 shadow-2xl overflow-hidden relative">
              <div className="relative z-10">
                <h3 className="text-xl font-black text-slate-900 mb-4">함께 만드는 생태 지도</h3>
                <p className="text-slate-600 text-sm font-medium leading-relaxed mb-6">
                  우리의 작은 관심이 멸종위기 동물을 지킬 수 있습니다.
                </p>
                <div className="flex gap-2">
                  <div className="flex -space-x-2">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                  <span className="text-xs font-black text-emerald-600 self-center">+1,240명 참여 중</span>
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-emerald-50 rounded-full blur-2xl opacity-50" />
            </div>
          </aside>
        </div>
      </main>

      {/* Floating Bottom Nav */}
      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 flex gap-2 p-2 bg-slate-900/90 backdrop-blur-lg rounded-full border-2 border-white/20 shadow-2xl z-40">
        <button className="px-6 py-2.5 rounded-full bg-emerald-500 text-white font-black text-xs md:text-sm flex items-center gap-2">
          <span>🗺️</span> 지도 탐험
        </button>
        <a href="#encyclopedia" className="px-6 py-2.5 rounded-full bg-transparent text-white/70 font-black text-xs md:text-sm flex items-center gap-2 hover:text-white transition-colors">
          <span>📖</span> 동물 도감
        </a>
      </nav>

      {/* Overlays */}
      <AnimatePresence>
        {activeAnimal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeOverlay}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <div className="relative w-full max-w-2xl z-10">
              <AnimalCard 
                animal={activeAnimal} 
                onClose={closeOverlay} 
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

