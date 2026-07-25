import React, { useState } from 'react';
import { MATERI_MODULES } from '../data/economicsData';
import { ShoppingCart, Package, Scale, ChevronDown, ChevronUp, BookOpen, Lightbulb, Calculator, HelpCircle } from 'lucide-react';

export const MateriSection: React.FC = () => {
  const [openModuleId, setOpenModuleId] = useState<string>('materi-1');

  const iconMap: Record<string, React.ReactNode> = {
    ShoppingCart: <ShoppingCart className="w-5 h-5 text-cyan-400" />,
    Package: <Package className="w-5 h-5 text-emerald-400" />,
    Scale: <Scale className="w-5 h-5 text-amber-400" />,
  };

  return (
    <section className="space-y-6">
      {/* Title Header */}
      <div className="bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Ringkasan Materi Konseptual Ekonomi SMA
            </h2>
            <p className="text-xs text-slate-400">
              Kurikulum Merdeka & K13: Permintaan, Penawaran, Fungsi Linear, dan Keseimbangan Pasar
            </p>
          </div>
        </div>
      </div>

      {/* Accordion List */}
      <div className="space-y-4">
        {MATERI_MODULES.map((mod) => {
          const isOpen = openModuleId === mod.id;
          return (
            <div
              key={mod.id}
              className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                isOpen
                  ? 'bg-slate-800/90 border-emerald-500/50 shadow-xl shadow-emerald-950/20'
                  : 'bg-slate-800/50 border-slate-700/80 hover:bg-slate-800/80'
              }`}
            >
              <button
                onClick={() => setOpenModuleId(isOpen ? '' : mod.id)}
                className="w-full px-6 py-4 flex items-center justify-between text-left space-x-4"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-slate-900 rounded-xl border border-slate-700">
                    {iconMap[mod.icon] || <BookOpen className="w-5 h-5 text-emerald-400" />}
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {mod.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-1 mt-0.5">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                <div className="p-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
                  {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                </div>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-slate-700/60 space-y-5 animate-fadeIn">
                  <div className="p-4 bg-slate-900/80 rounded-xl border border-slate-700/60 text-xs text-slate-300 leading-relaxed italic border-l-4 border-l-emerald-400">
                    💡 <span className="font-semibold text-emerald-300">Ringkasan Utama:</span> {mod.summary}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mod.content.map((item, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-900/60 border border-slate-700/70 p-4 rounded-xl space-y-2 flex flex-col justify-between"
                      >
                        <div>
                          <h4 className="text-sm font-bold text-emerald-300 flex items-center gap-1.5">
                            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
                            {item.subTitle}
                          </h4>
                          <pre className="text-xs text-slate-300 mt-2 whitespace-pre-wrap font-sans leading-relaxed">
                            {item.text}
                          </pre>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Formula & Calculation Quick Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-amber-400 text-sm font-bold">
          <Calculator className="w-5 h-5" />
          <span>Rumus Praktis Keseimbangan Pasar (Equilibrium)</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-center">
          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-700">
            <div className="text-[11px] text-slate-400">Syarat Keseimbangan</div>
            <div className="text-sm font-bold text-emerald-400 font-mono mt-1">Qd = Qs</div>
          </div>
          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-700">
            <div className="text-[11px] text-slate-400">Harga Keseimbangan</div>
            <div className="text-sm font-bold text-cyan-400 font-mono mt-1">Pe = (a + c) / (b + d)</div>
          </div>
          <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-700">
            <div className="text-[11px] text-slate-400">Jumlah Keseimbangan</div>
            <div className="text-sm font-bold text-amber-400 font-mono mt-1">Qe = a - b(Pe)</div>
          </div>
        </div>

        <p className="text-xs text-slate-400 text-center italic">
          Gunakan rumus ini pada Lembar Kerja Peserta Didik (LKPD) untuk menghitung titik potong $P_e$ dan $Q_e$.
        </p>
      </div>
    </section>
  );
};
