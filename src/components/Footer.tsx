import React from 'react';
import { Heart, LineChart, Sparkles } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-8 px-4 mt-12 print:hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
            <LineChart className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-white text-sm">EconMarket Simulasi Pasar</div>
            <div className="text-[11px] text-slate-400">Media Pembelajaran Interaktif Ekonomi SMA</div>
          </div>
        </div>

        <div className="text-center md:text-right space-y-1">
          <p className="font-bold text-emerald-400 tracking-wide text-sm">
            @Copyright by. Pak GuruAI
          </p>
          <p className="text-[11px] text-slate-400">
            Dikembangkan untuk mensimulasikan Hukum Permintaan, Penawaran, dan Keseimbangan Pasar.
          </p>
        </div>
      </div>
    </footer>
  );
};
