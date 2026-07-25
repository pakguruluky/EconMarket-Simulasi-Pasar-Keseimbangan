import React, { useState, useMemo } from 'react';
import { SimulationParams, ProductPreset } from '../types';
import { PRESET_PRODUCTS } from '../data/economicsData';
import { calculateMarket, generateChartData, generatePriceSchedule } from '../utils/marketMath';
import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
  ReferenceDot,
} from 'recharts';
import {
  Sliders,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  RefreshCw,
  Plus,
  Minus,
  Table as TableIcon,
  Info,
  SendToBack,
} from 'lucide-react';

interface SimulasiSectionProps {
  onSendToLkpd?: (data: { P: number; Qd: number; Qs: number; state: string }) => void;
}

export const SimulasiSection: React.FC<SimulasiSectionProps> = ({ onSendToLkpd }) => {
  const [selectedProductId, setSelectedProductId] = useState<string>('sepatu-sekolah');

  // Custom function inputs
  const [customA, setCustomA] = useState<number>(200);
  const [customB, setCustomB] = useState<number>(2);
  const [customC, setCustomC] = useState<number>(40);
  const [customD, setCustomD] = useState<number>(4);

  const selectedPreset = useMemo(() => {
    return PRESET_PRODUCTS.find((p) => p.id === selectedProductId);
  }, [selectedProductId]);

  const [currentPrice, setCurrentPrice] = useState<number>(
    selectedPreset ? selectedPreset.defaultPrice : 40
  );

  // Shift factors
  const [incomeFactor, setIncomeFactor] = useState<number>(0); // -50 to +50
  const [tasteFactor, setTasteFactor] = useState<number>(0);   // -50 to +50
  const [costFactor, setCostFactor] = useState<number>(0);     // -50 to +50
  const [techFactor, setTechFactor] = useState<number>(0);     // 0 to +50

  // Handle product change
  const handleProductChange = (id: string) => {
    setSelectedProductId(id);
    if (id !== 'custom') {
      const preset = PRESET_PRODUCTS.find((p) => p.id === id);
      if (preset) {
        setCurrentPrice(preset.defaultPrice);
      }
    } else {
      setCurrentPrice(40);
    }
    setIncomeFactor(0);
    setTasteFactor(0);
    setCostFactor(0);
    setTechFactor(0);
  };

  const simParams: SimulationParams = useMemo(() => {
    return {
      productId: selectedProductId,
      customA,
      customB,
      customC,
      customD,
      currentPrice,
      incomeFactor,
      tasteFactor,
      costFactor,
      techFactor,
    };
  }, [
    selectedProductId,
    customA,
    customB,
    customC,
    customD,
    currentPrice,
    incomeFactor,
    tasteFactor,
    costFactor,
    techFactor,
  ]);

  const calc = useMemo(() => {
    return calculateMarket(simParams, selectedPreset);
  }, [simParams, selectedPreset]);

  const chartData = useMemo(() => {
    return generateChartData(simParams, calc, selectedPreset);
  }, [simParams, calc, selectedPreset]);

  const priceSchedule = useMemo(() => {
    return generatePriceSchedule(simParams, calc, selectedPreset);
  }, [simParams, calc, selectedPreset]);

  const handleResetShifts = () => {
    setIncomeFactor(0);
    setTasteFactor(0);
    setCostFactor(0);
    setTechFactor(0);
    if (selectedPreset) {
      setCurrentPrice(selectedPreset.defaultPrice);
    } else {
      setCurrentPrice(calc.Pe);
    }
  };

  const handleSetPriceToEquilibrium = () => {
    setCurrentPrice(calc.Pe);
  };

  const formatRupiah = (val: number) => {
    if (selectedProductId === 'custom') return `Rp ${val}`;
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <section className="space-y-6">
      {/* Top Banner & Scenario Selector */}
      <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold mb-2">
              <Sliders className="w-3.5 h-3.5" />
              <span>Laboratorium Ekonomi Interaktif</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              Simulasi Pasar & Kurva Keseimbangan
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Pilih skenario produk pasar atau buat fungsi kustom Anda sendiri untuk melihat dinamika harga secara real-time.
            </p>
          </div>

          <button
            onClick={handleResetShifts}
            className="flex items-center justify-center space-x-2 px-3.5 py-2 bg-slate-700/80 hover:bg-slate-700 text-xs text-slate-200 font-medium rounded-xl border border-slate-600 transition-all"
          >
            <RefreshCw className="w-3.5 h-3.5 text-emerald-400" />
            <span>Reset Seluruh Pengaturan</span>
          </button>
        </div>

        {/* Product Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 pt-2">
          {PRESET_PRODUCTS.map((p) => {
            const isSel = selectedProductId === p.id;
            return (
              <button
                key={p.id}
                onClick={() => handleProductChange(p.id)}
                className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between ${
                  isSel
                    ? 'bg-emerald-500/20 border-emerald-500 text-white shadow-lg shadow-emerald-950/40'
                    : 'bg-slate-900/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
                }`}
              >
                <div className="text-xs font-bold line-clamp-1">{p.name}</div>
                <div className="text-[10px] text-slate-400 mt-1">{p.unit}</div>
              </button>
            );
          })}

          <button
            onClick={() => handleProductChange('custom')}
            className={`p-3 rounded-xl text-left border transition-all flex flex-col justify-between ${
              selectedProductId === 'custom'
                ? 'bg-cyan-500/20 border-cyan-500 text-white shadow-lg shadow-cyan-950/40'
                : 'bg-slate-900/60 border-slate-700/80 text-slate-300 hover:bg-slate-800'
            }`}
          >
            <div className="text-xs font-bold text-cyan-300">⚙️ Fungsi Kustom</div>
            <div className="text-[10px] text-slate-400 mt-1">Input Qd & Qs Soal</div>
          </button>
        </div>

        {/* Custom Function Input Area */}
        {selectedProductId === 'custom' && (
          <div className="p-4 bg-slate-950/90 rounded-xl border border-cyan-500/40 space-y-3 text-xs">
            <div className="font-bold text-cyan-300 flex items-center gap-1.5">
              <span>Masukkan Koefisien Fungsi Linear Soal:</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <label className="text-slate-400 block mb-1">Qd = a - bP (Konstanta a)</label>
                <input
                  type="number"
                  value={customA}
                  onChange={(e) => setCustomA(Number(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Qd = a - bP (Gradien b)</label>
                <input
                  type="number"
                  step="0.1"
                  value={customB}
                  onChange={(e) => setCustomB(Number(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Qs = -c + dP (Konstanta c)</label>
                <input
                  type="number"
                  value={customC}
                  onChange={(e) => setCustomC(Number(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono"
                />
              </div>
              <div>
                <label className="text-slate-400 block mb-1">Qs = -c + dP (Gradien d)</label>
                <input
                  type="number"
                  step="0.1"
                  value={customD}
                  onChange={(e) => setCustomD(Number(e.target.value) || 0)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-white font-mono"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Main Simulation Panel: Sliders on left, Chart on right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Controls Column */}
        <div className="lg:col-span-5 space-y-5">
          {/* Active Price Slider Card */}
          <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">
                1. Pengaturan Harga Pasar (P)
              </span>
              <button
                onClick={handleSetPriceToEquilibrium}
                className="text-[11px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg hover:bg-emerald-500/30 transition-all font-medium"
              >
                Set Ke Harga Equilibrium ({formatRupiah(calc.Pe)})
              </button>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-xl border border-slate-800 text-center space-y-1">
              <div className="text-xs text-slate-400">Tingkat Harga Pasar Aktif ($P$)</div>
              <div className="text-2xl font-black text-amber-400 font-mono tracking-tight">
                {formatRupiah(currentPrice)}
              </div>
            </div>

            {/* Slider & Quick +/- */}
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <button
                  onClick={() =>
                    setCurrentPrice((prev) =>
                      Math.max(
                        selectedPreset ? selectedPreset.minPrice : 0,
                        prev - (selectedPreset ? selectedPreset.priceStep : 5)
                      )
                    )
                  }
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <input
                  type="range"
                  min={selectedPreset ? selectedPreset.minPrice : 0}
                  max={selectedPreset ? selectedPreset.maxPrice : calc.Pe * 2}
                  step={selectedPreset ? selectedPreset.priceStep : 1}
                  value={currentPrice}
                  onChange={(e) => setCurrentPrice(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-700 rounded-lg"
                />
                <button
                  onClick={() =>
                    setCurrentPrice((prev) =>
                      Math.min(
                        selectedPreset ? selectedPreset.maxPrice : calc.Pe * 2.5,
                        prev + (selectedPreset ? selectedPreset.priceStep : 5)
                      )
                    )
                  }
                  className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg text-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>{formatRupiah(selectedPreset ? selectedPreset.minPrice : 0)}</span>
                <span className="text-emerald-400">Eq: {formatRupiah(calc.Pe)}</span>
                <span>{formatRupiah(selectedPreset ? selectedPreset.maxPrice : calc.Pe * 2)}</span>
              </div>
            </div>
          </div>

          {/* Shift Factors Card */}
          <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl shadow-xl space-y-4">
            <div className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              2. Pergeseran Kurva Non-Harga (Shift Factors)
            </div>

            {/* Demand Shift Factors */}
            <div className="space-y-3 pt-1">
              <div className="text-xs font-semibold text-cyan-300 flex items-center justify-between">
                <span>Kurva Permintaan (Demand)</span>
                <span className="text-[10px] text-slate-400">
                  {incomeFactor + tasteFactor > 0 ? 'Geser Kanan ➡️' : incomeFactor + tasteFactor < 0 ? 'Geser Kiri ⬅️' : 'Tetap'}
                </span>
              </div>

              <div className="space-y-2 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                <div className="flex justify-between text-[11px] text-slate-300">
                  <span>Pendapatan / Selera Konsumen</span>
                  <span className="font-mono text-cyan-400">{incomeFactor > 0 ? `+${incomeFactor}%` : `${incomeFactor}%`}</span>
                </div>
                <input
                  type="range"
                  min="-50"
                  max="50"
                  step="5"
                  value={incomeFactor}
                  onChange={(e) => setIncomeFactor(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
                />
              </div>
            </div>

            {/* Supply Shift Factors */}
            <div className="space-y-3 pt-2">
              <div className="text-xs font-semibold text-emerald-300 flex items-center justify-between">
                <span>Kurva Penawaran (Supply)</span>
                <span className="text-[10px] text-slate-400">
                  {techFactor - costFactor > 0 ? 'Geser Kanan ➡️' : techFactor - costFactor < 0 ? 'Geser Kiri ⬅️' : 'Tetap'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  <div className="flex justify-between text-[10px] text-slate-300">
                    <span>Biaya Bahan Baku</span>
                    <span className="font-mono text-rose-400">{costFactor}%</span>
                  </div>
                  <input
                    type="range"
                    min="-30"
                    max="50"
                    step="5"
                    value={costFactor}
                    onChange={(e) => setCostFactor(Number(e.target.value))}
                    className="w-full accent-rose-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
                  />
                </div>

                <div className="space-y-1 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
                  <div className="flex justify-between text-[10px] text-slate-300">
                    <span>Kemajuan Teknologi</span>
                    <span className="font-mono text-emerald-400">+{techFactor}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    step="5"
                    value={techFactor}
                    onChange={(e) => setTechFactor(Number(e.target.value))}
                    className="w-full accent-emerald-400 cursor-pointer h-1.5 bg-slate-700 rounded-lg"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Quick Record to LKPD Button */}
          {onSendToLkpd && (
            <button
              onClick={() =>
                onSendToLkpd({
                  P: calc.currentP,
                  Qd: calc.currentQd,
                  Qs: calc.currentQs,
                  state: calc.stateLabel,
                })
              }
              className="w-full py-3 bg-gradient-to-r from-emerald-500 to-cyan-500 text-slate-950 font-extrabold rounded-xl shadow-lg hover:brightness-110 flex items-center justify-center space-x-2 transition-all"
            >
              <SendToBack className="w-4 h-4" />
              <span>Salin Data Simulasi ke LKPD Digital</span>
            </button>
          )}
        </div>

        {/* Visualizer & Feedback Column */}
        <div className="lg:col-span-7 space-y-5">
          {/* Status Badge Box */}
          <div
            className={`p-5 rounded-2xl border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
              calc.state === 'EQUILIBRIUM'
                ? 'bg-emerald-950/40 border-emerald-500/60 shadow-xl shadow-emerald-950/30'
                : calc.state === 'SURPLUS'
                ? 'bg-amber-950/40 border-amber-500/60 shadow-xl shadow-amber-950/30'
                : 'bg-rose-950/40 border-rose-500/60 shadow-xl shadow-rose-950/30'
            }`}
          >
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                {calc.state === 'EQUILIBRIUM' && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
                {calc.state === 'SURPLUS' && <AlertTriangle className="w-5 h-5 text-amber-400" />}
                {calc.state === 'SHORTAGE' && <AlertTriangle className="w-5 h-5 text-rose-400" />}
                <span className="text-xs font-mono font-extrabold uppercase tracking-widest text-slate-300">
                  Status Pasar Real-Time
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-white">{calc.stateLabel}</h3>
            </div>

            <div className="flex items-center space-x-4 bg-slate-900/80 px-4 py-2 rounded-xl border border-slate-700/80">
              <div className="text-center">
                <div className="text-[10px] text-cyan-300 font-medium">Permintaan (Qd)</div>
                <div className="text-lg font-extrabold text-cyan-400 font-mono">{calc.currentQd}</div>
              </div>
              <div className="text-slate-600 font-bold">vs</div>
              <div className="text-center">
                <div className="text-[10px] text-emerald-300 font-medium">Penawaran (Qs)</div>
                <div className="text-lg font-extrabold text-emerald-400 font-mono">{calc.currentQs}</div>
              </div>
            </div>
          </div>

          {/* Interactive Recharts Graph */}
          <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl shadow-xl space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span className="font-bold flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Grafik Kurva Permintaan (D) & Penawaran (S)
              </span>
              <div className="flex items-center space-x-3 text-[11px]">
                <span className="flex items-center gap-1 text-cyan-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span> Permintaan (D)
                </span>
                <span className="flex items-center gap-1 text-emerald-400">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Penawaran (S)
                </span>
              </div>
            </div>

            <div className="h-72 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.6} />
                  <XAxis
                    dataKey="price"
                    tickFormatter={(v) => (selectedProductId === 'custom' ? `${v}` : `${Math.round(v / 1000)}k`)}
                    stroke="#94a3b8"
                    fontSize={10}
                    label={{ value: 'Harga Pasar (P)', position: 'insideBottom', offset: -12, fill: '#94a3b8', fontSize: 11 }}
                  />
                  <YAxis
                    stroke="#94a3b8"
                    fontSize={10}
                    label={{ value: 'Kuantitas Unit (Q)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11 }}
                  />
                  <Tooltip
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#475569', borderRadius: '12px', fontSize: '12px' }}
                    formatter={(value: any, name: any) => [
                      `${value} Unit`,
                      name === 'Qd' ? 'Permintaan (Qd)' : 'Penawaran (Qs)',
                    ]}
                    labelFormatter={(label: any) => `Harga (P): ${formatRupiah(Number(label))}`}
                  />

                  {/* Demand Curve */}
                  <Line
                    type="monotone"
                    dataKey="Qd"
                    stroke="#22d3ee"
                    strokeWidth={3}
                    dot={false}
                    name="Qd"
                  />

                  {/* Supply Curve */}
                  <Line
                    type="monotone"
                    dataKey="Qs"
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={false}
                    name="Qs"
                  />

                  {/* Reference Line for Current Active Price */}
                  <ReferenceLine
                    x={calc.currentP}
                    stroke="#f59e0b"
                    strokeWidth={2}
                    strokeDasharray="4 4"
                    label={{
                      value: `P Aktif: ${formatRupiah(calc.currentP)}`,
                      fill: '#f59e0b',
                      fontSize: 10,
                      position: 'top',
                    }}
                  />

                  {/* Reference Dot for Equilibrium Point (Pe, Qe) */}
                  <ReferenceDot
                    x={calc.Pe}
                    y={calc.Qe}
                    r={6}
                    fill="#10b981"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 bg-slate-900/60 p-2.5 rounded-xl border border-slate-800 font-mono">
              <span>
                Titik Keseimbangan (E): <strong className="text-emerald-400">Pe = {formatRupiah(calc.Pe)}</strong> | <strong className="text-emerald-400">Qe = {calc.Qe} unit</strong>
              </span>
              <span>
                Fungsi Aktif: <span className="text-cyan-300">Qd = {Math.round(calc.effectiveA)} - {calc.effectiveB}P</span>
              </span>
            </div>
          </div>

          {/* Educational Feedback Box */}
          <div className="bg-slate-800/90 border border-slate-700 p-5 rounded-2xl shadow-xl space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Info className="w-4 h-4" />
              <span>Analisis Dampak & Umpan Balik Pedagogis</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed bg-slate-950/70 p-4 rounded-xl border border-slate-800">
              {calc.summaryFeedback}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                <span className="font-bold text-cyan-300">Dinamika Pasar:</span>
                <p className="text-slate-300 leading-normal text-[11px]">{calc.detailedAnalysis}</p>
              </div>
              <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                <span className="font-bold text-amber-300">Tindakan Mekanisme Bebas:</span>
                <p className="text-slate-300 leading-normal text-[11px]">{calc.economicAdvice}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Price Schedule Table */}
      <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-sm font-bold text-white">
          <TableIcon className="w-5 h-5 text-emerald-400" />
          <span>Tabel Jadwal Permintaan dan Penawaran (Price Schedule)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900 text-slate-300 uppercase font-mono border-b border-slate-700">
              <tr>
                <th className="px-4 py-3">Tingkat Harga (P)</th>
                <th className="px-4 py-3">Jumlah Permintaan (Qd)</th>
                <th className="px-4 py-3">Jumlah Penawaran (Qs)</th>
                <th className="px-4 py-3">Selisih |Qd - Qs|</th>
                <th className="px-4 py-3">Kondisi Pasar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/60 text-slate-200">
              {priceSchedule.map((row, idx) => {
                const isEquil = row.isEquil;
                const isCurrent = row.isCurrent;
                return (
                  <tr
                    key={idx}
                    className={`transition-colors font-mono ${
                      isEquil
                        ? 'bg-emerald-950/60 text-emerald-200 font-bold'
                        : isCurrent
                        ? 'bg-amber-950/40 text-amber-200'
                        : 'hover:bg-slate-800/80'
                    }`}
                  >
                    <td className="px-4 py-2.5 flex items-center space-x-2">
                      <span>{formatRupiah(row.price)}</span>
                      {isEquil && (
                        <span className="px-1.5 py-0.5 bg-emerald-500/30 text-emerald-300 rounded text-[10px]">
                          E
                        </span>
                      )}
                      {isCurrent && (
                        <span className="px-1.5 py-0.5 bg-amber-500/30 text-amber-300 rounded text-[10px]">
                          Aktif
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-cyan-300">{row.Qd} unit</td>
                    <td className="px-4 py-2.5 text-emerald-300">{row.Qs} unit</td>
                    <td className="px-4 py-2.5">{row.diff} unit</td>
                    <td className="px-4 py-2.5">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          row.status.includes('Keseimbangan')
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : row.status.includes('Surplus')
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
