import { motion, AnimatePresence } from 'motion/react';
import { X, Heart, Shield, Droplets, MapPin, Info } from 'lucide-react';
import { Animal, EndangeredStatus } from '../types';

interface AnimalCardProps {
  animal: Animal;
  onClose: () => void;
}

const statusColors: Record<EndangeredStatus, string> = {
  stable: 'bg-green-100 text-green-700 border-green-200',
  vulnerable: 'bg-orange-100 text-orange-700 border-orange-200',
  endangered: 'bg-red-100 text-red-700 border-red-200',
};

const statusLabels: Record<EndangeredStatus, string> = {
  stable: '안정',
  vulnerable: '취약',
  endangered: '위험',
};

export function AnimalCard({ animal, onClose }: AnimalCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 50, scale: 0.9 }}
      className="fixed inset-x-4 bottom-8 md:relative md:inset-x-0 md:bottom-0 bg-white rounded-[40px] shadow-2xl border-t-8 border-emerald-500 overflow-hidden z-50 flex flex-col md:flex-row max-w-2xl mx-auto"
    >
      <div className="relative w-full md:w-[45%] aspect-square md:aspect-auto p-8">
        <div className="w-full h-full bg-emerald-50 rounded-full relative flex items-center justify-center border-4 border-dashed border-emerald-200 overflow-hidden shadow-inner">
          <img
            src={animal.image}
            alt={animal.name}
            className="w-full h-full object-cover mix-blend-multiply opacity-90 scale-110"
          />
          <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2">
            <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border-2 ${statusColors[animal.status]}`}>
              {statusLabels[animal.status]}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors text-slate-500 md:hidden"
        >
          <X size={20} />
        </button>
      </div>

      <div className="p-8 md:pl-0 flex-1 flex flex-col gap-6">
        <div className="hidden md:flex justify-between items-start">
          <div className="text-center md:text-left">
            <h2 className="text-3xl font-black text-slate-900">{animal.name}</h2>
            <p className="text-sm font-bold text-emerald-600 italic">{animal.species}</p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400"
          >
            <X size={24} />
          </button>
        </div>

        <div className="md:hidden text-center">
          <h2 className="text-2xl font-black text-slate-900">{animal.name}</h2>
          <p className="text-xs font-bold text-emerald-600 italic">{animal.species}</p>
        </div>

        {/* Speech Bubble */}
        <motion.div
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="relative bg-slate-100 p-6 rounded-3xl rounded-tr-none"
        >
          <p className="text-slate-700 font-medium italic leading-relaxed">
            "{animal.intro}"
          </p>
          <div className="absolute -right-3 top-0 w-6 h-6 bg-slate-100 rotate-45 transform translate-x-1/2 hidden md:block" />
        </motion.div>

        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">서식지</span>
            <span className="text-sm font-bold text-slate-700">{animal.habitat}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-slate-100">
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">특징</span>
            <span className="text-sm font-bold text-slate-700">{animal.features}</span>
          </div>
        </div>

        <div className="mt-auto">
          <p className="text-xs font-bold text-emerald-600 bg-emerald-50 p-4 rounded-2xl border border-emerald-100 leading-relaxed shadow-sm">
            🌿 "{animal.environmentalMessage}"
          </p>
        </div>
      </div>
    </motion.div>
  );
}
