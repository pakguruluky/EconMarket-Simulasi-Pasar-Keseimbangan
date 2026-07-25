import React, { useState } from 'react';
import { GLOSSARY_ITEMS, REFERENCES_LIST } from '../data/economicsData';
import { BookmarkCheck, BookOpen, Search, Filter, HelpCircle, Lightbulb, ExternalLink } from 'lucide-react';

export const ReferensiSection: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = ['ALL', 'Demand', 'Supply', 'Equilibrium', 'Market Policy'];

  const filteredGlossary = GLOSSARY_ITEMS.filter((item) => {
    const matchesSearch =
      item.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.definition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section className="space-y-6">
      {/* Title Banner */}
      <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400 border border-emerald-500/20">
            <BookmarkCheck className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Glosarium Istilah & Pustaka Referensi Belajar
            </h2>
            <p className="text-xs text-slate-400">
              Kamus istilah ekonomi SMA Kurikulum Merdeka dan daftar literatur acuan pembelajaran.
            </p>
          </div>
        </div>
      </div>

      {/* Glossary Search & Filter */}
      <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              placeholder="Cari istilah (misal: Ceteris Paribus)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:border-emerald-500 outline-none"
            />
          </div>

          <div className="flex items-center space-x-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {cat === 'ALL' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Glossary Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          {filteredGlossary.map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-900/80 border border-slate-700/80 p-4 rounded-xl space-y-2 flex flex-col justify-between hover:border-emerald-500/50 transition-all"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-sm font-bold text-emerald-300">{item.term}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {item.category}
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.definition}</p>
              </div>

              <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 italic">
                💡 <span className="font-semibold text-slate-300">Contoh Praktis:</span> {item.example}
              </div>
            </div>
          ))}

          {filteredGlossary.length === 0 && (
            <div className="col-span-full py-8 text-center text-xs text-slate-400">
              Tidak ada istilah yang cocok dengan pencarian "{searchQuery}".
            </div>
          )}
        </div>
      </div>

      {/* References Textbooks List */}
      <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-sm font-bold text-white">
          <BookOpen className="w-5 h-5 text-emerald-400" />
          <span>Daftar Pustaka & Literatur Pengembang Kurikulum</span>
        </div>

        <div className="space-y-3">
          {REFERENCES_LIST.map((ref, idx) => (
            <div key={idx} className="p-4 bg-slate-900/60 border border-slate-700/80 rounded-xl text-xs space-y-1">
              <div className="font-bold text-white text-sm">{ref.title}</div>
              <div className="text-emerald-400 font-medium">
                {ref.author} ({ref.year}) — {ref.publisher}
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed pt-1">{ref.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
