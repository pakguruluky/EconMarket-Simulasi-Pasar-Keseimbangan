import React, { useState } from 'react';
import { LEARNING_OBJECTIVES } from '../data/economicsData';
import { Target, CheckCircle2, Circle, ArrowRight, Lightbulb, Play, BookOpen } from 'lucide-react';

interface TujuanSectionProps {
  onStartSimulation: () => void;
  onReadTheory: () => void;
}

export const TujuanSection: React.FC<TujuanSectionProps> = ({ onStartSimulation, onReadTheory }) => {
  const [completed, setCompleted] = useState<Record<string, boolean>>({});

  const toggleObjective = (id: string) => {
    setCompleted(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(completed).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / LEARNING_OBJECTIVES.length) * 100);

  return (
    <section className="space-y-6">
      {/* Banner Box */}
      <div className="bg-gradient-to-br from-slate-800 via-slate-800/90 to-slate-900 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold">
              <Target className="w-3.5 h-3.5" />
              <span>Capaian Pembelajaran (CP) Ekonomi SMA</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Tujuan Pembelajaran (Learning Objectives)
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Melalui aplikasi <span className="text-emerald-400 font-semibold">EconMarket</span>, siswa diajak memahami mekanisme pasar secara holistik—mulai dari hukum harga, pembentukan titik keseimbangan ($E$), hingga dampak kebijakan pemerintah secara interaktif.
            </p>
          </div>

          {/* Quick Stats / Action */}
          <div className="bg-slate-900/90 border border-slate-700 p-5 rounded-xl text-center md:text-left min-w-[220px] space-y-3">
            <div className="text-xs text-slate-400 font-medium">Progres Pemahaman Anda</div>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold text-white">{completedCount} / {LEARNING_OBJECTIVES.length}</span>
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/60 border border-emerald-800 px-2 py-0.5 rounded-md">
                {progressPercent}%
              </span>
            </div>
            <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
            <p className="text-[11px] text-slate-400 italic">Centang tujuan di bawah setelah Anda memahaminya!</p>
          </div>
        </div>
      </div>

      {/* Objectives Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LEARNING_OBJECTIVES.map((obj) => {
          const isDone = !!completed[obj.id];
          return (
            <div
              key={obj.id}
              onClick={() => toggleObjective(obj.id)}
              className={`cursor-pointer p-5 rounded-xl border transition-all duration-200 flex flex-col justify-between space-y-4 ${
                isDone
                  ? 'bg-emerald-950/20 border-emerald-500/40 shadow-lg shadow-emerald-950/30'
                  : 'bg-slate-800/80 border-slate-700 hover:border-slate-600 hover:bg-slate-800'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-md bg-slate-700/80 text-emerald-300 border border-slate-600">
                    {obj.code}
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs text-slate-400">
                    {isDone ? (
                      <span className="flex items-center text-emerald-400 font-medium text-xs gap-1">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Dipahami
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs">
                        <Circle className="w-4 h-4 text-slate-500" /> Tandai Selesai
                      </span>
                    )}
                  </div>
                </div>

                <h3 className={`text-base font-bold ${isDone ? 'text-emerald-300 line-through/30' : 'text-white'}`}>
                  {obj.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {obj.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-700/50 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1 text-slate-400">
                  <Lightbulb className="w-3.5 h-3.5 text-amber-400" /> Simulasi & LKPD Terintegrasi
                </span>
                <span className="text-emerald-400 font-medium hover:underline flex items-center gap-0.5">
                  Klik untuk centang
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Call To Action Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
        <button
          onClick={onStartSimulation}
          className="w-full sm:w-auto px-6 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl shadow-lg shadow-emerald-950/50 flex items-center justify-center space-x-2 transition-all"
        >
          <Play className="w-4 h-4 fill-slate-950" />
          <span>Mulai Simulasi Pasar Interaktif</span>
        </button>

        <button
          onClick={onReadTheory}
          className="w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 flex items-center justify-center space-x-2 transition-all"
        >
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span>Pelajari Ringkasan Materi Dulu</span>
        </button>
      </div>
    </section>
  );
};
