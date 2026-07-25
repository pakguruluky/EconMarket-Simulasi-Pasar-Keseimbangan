import { SimulationParams, MarketCalculation, ChartDataPoint, ProductPreset } from '../types';
import { PRESET_PRODUCTS } from '../data/economicsData';

export function calculateMarket(params: SimulationParams, selectedPreset?: ProductPreset): MarketCalculation {
  // Base parameters
  let baseA = params.customA;
  let baseB = params.customB;
  let baseC = params.customC;
  let baseD = params.customD;

  if (params.productId !== 'custom' && selectedPreset) {
    baseA = selectedPreset.baseDemand.a;
    baseB = selectedPreset.baseDemand.b;
    baseC = selectedPreset.baseSupply.c;
    baseD = selectedPreset.baseSupply.d;
  }

  // Demand Shift Multiplier (Income + Taste)
  const demandShiftPercent = params.incomeFactor + params.tasteFactor;
  const demandMultiplier = Math.max(0.2, 1 + demandShiftPercent / 100);
  const effectiveA = baseA * demandMultiplier;
  const effectiveB = baseB; // slope stays proportional

  // Supply Shift Multiplier (Tech - Cost)
  const supplyShiftPercent = params.techFactor - params.costFactor;
  const supplyMultiplier = Math.max(0.2, 1 + supplyShiftPercent / 100);
  const effectiveC = baseC * supplyMultiplier;
  const effectiveD = baseD;

  // Equilibrium Calculation:
  // Qd = a' - b'P, Qs = -c' + d'P
  // Qd = Qs => a' - b'P = -c' + d'P => (b' + d')P = a' + c'
  const denominator = effectiveB + effectiveD;
  let Pe = denominator > 0 ? (effectiveA + effectiveC) / denominator : 0;
  let Qe = effectiveA - effectiveB * Pe;

  if (Pe < 0) Pe = 0;
  if (Qe < 0) Qe = 0;

  // Current Price Market States
  const currentP = params.currentPrice;
  const rawQd = effectiveA - effectiveB * currentP;
  const rawQs = -effectiveC + effectiveD * currentP;

  const currentQd = Math.max(0, Math.round(rawQd));
  const currentQs = Math.max(0, Math.round(rawQs));
  const difference = Math.abs(currentQd - currentQs);

  let state: 'EQUILIBRIUM' | 'SURPLUS' | 'SHORTAGE' = 'EQUILIBRIUM';
  let stateLabel = 'KESEIMBANGAN PASAR (EQUILIBRIUM)';
  let summaryFeedback = '';
  let detailedAnalysis = '';
  let economicAdvice = '';

  const formatRupiah = (val: number) =>
    new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);

  const priceDiffThreshold = Pe * 0.015; // 1.5% tolerance
  if (Math.abs(currentP - Pe) <= priceDiffThreshold || difference <= 1) {
    state = 'EQUILIBRIUM';
    stateLabel = 'KESEIMBANGAN PASAR (EQUILIBRIUM)';
    summaryFeedback = `Pasar berada pada kondisi stabil! Pada harga ${formatRupiah(currentP)}, jumlah barang yang diminta (${currentQd} unit) TEPAT SAMA dengan jumlah barang yang ditawarkan (${currentQs} unit).`;
    detailedAnalysis = `Tidak ada barang yang bersisa di gudang produsen, dan tidak ada konsumen yang kehabisan barang. Mekanisme pasar bekerja sempurna tanpa alokasi barang yang terbuang.`;
    economicAdvice = `Produsen dan konsumen puas. Tidak ada tekanan internal dari pembeli maupun penjual untuk mengubah harga pasar saat ini.`;
  } else if (currentP > Pe) {
    state = 'SURPLUS';
    stateLabel = `SURPLUS (Kelebihan Penawaran +${difference} unit)`;
    summaryFeedback = `Harga pasar ${formatRupiah(currentP)} berada DI ATAS harga keseimbangan (${formatRupiah(Pe)}). Jumlah barang yang ditawarkan produsen (${currentQs} unit) LEBIH BANYAK daripada yang diminta konsumen (${currentQd} unit).`;
    detailedAnalysis = `Terjadi penumpukan stok barang berlebih di gudang sebesar ${difference} unit. Konsumen enggan membeli karena harga terlalu tinggi, sementara produsen antusias memproduksi banyak.`;
    economicAdvice = `Untuk mengatasi stok yang tidak laku, penjual akan dipaksa MENURUNKAN HARGA secara bertahap menuju harga keseimbangan ${formatRupiah(Pe)}.`;
  } else {
    state = 'SHORTAGE';
    stateLabel = `SHORTAGE (Kelebihan Permintaan / Kelangkaan +${difference} unit)`;
    summaryFeedback = `Harga pasar ${formatRupiah(currentP)} berada DI BAWAH harga keseimbangan (${formatRupiah(Pe)}). Jumlah barang yang diminta konsumen (${currentQd} unit) JAUH LEBIH BANYAK daripada yang diproduksi penjual (${currentQs} unit).`;
    detailedAnalysis = `Terjadi kelangkaan sebesar ${difference} unit. Banyak pembeli mengantre dan tidak mendapatkan barang karena harga dianggap sangat murah oleh konsumen, namun tidak menguntungkan bagi produsen.`;
    economicAdvice = `Konsumen yang sangat membutuhkan barang bersedia membayar lebih mahal. Persaingan di antara pembeli ini akan MENDORONG HARGA NAIK secara alami menuju harga keseimbangan ${formatRupiah(Pe)}.`;
  }

  return {
    Pe: Math.round(Pe),
    Qe: Math.round(Qe),
    effectiveA,
    effectiveB,
    effectiveC,
    effectiveD,
    currentP,
    currentQd,
    currentQs,
    difference,
    state,
    stateLabel,
    summaryFeedback,
    detailedAnalysis,
    economicAdvice,
  };
}

export function generateChartData(params: SimulationParams, calc: MarketCalculation, preset?: ProductPreset): ChartDataPoint[] {
  let minP = 0;
  let maxP = calc.Pe * 2;
  
  if (preset) {
    minP = preset.minPrice;
    maxP = preset.maxPrice;
  }

  if (maxP <= minP) maxP = minP + 100000;

  const pointsCount = 15;
  const step = (maxP - minP) / pointsCount;
  const points: ChartDataPoint[] = [];

  for (let i = 0; i <= pointsCount; i++) {
    const p = Math.round(minP + i * step);
    const qd = Math.max(0, Math.round(calc.effectiveA - calc.effectiveB * p));
    const qs = Math.max(0, Math.round(-calc.effectiveC + calc.effectiveD * p));

    points.push({
      price: p,
      Qd: qd,
      Qs: qs,
    });
  }

  // Ensure exact equilibrium point is injected for sharp visualization
  const eqIndex = points.findIndex(pt => pt.price >= calc.Pe);
  if (eqIndex !== -1 && points[eqIndex].price !== calc.Pe) {
    points.splice(eqIndex, 0, {
      price: calc.Pe,
      Qd: calc.Qe,
      Qs: calc.Qe,
      isEquilibrium: true,
    });
  }

  return points;
}

export function generatePriceSchedule(params: SimulationParams, calc: MarketCalculation, preset?: ProductPreset) {
  let minP = preset ? preset.minPrice : Math.max(0, calc.Pe - 100000);
  let maxP = preset ? preset.maxPrice : calc.Pe + 100000;
  const steps = 7;
  const interval = (maxP - minP) / (steps - 1);

  const rows = [];
  for (let i = 0; i < steps; i++) {
    const p = Math.round(minP + i * interval);
    const qd = Math.max(0, Math.round(calc.effectiveA - calc.effectiveB * p));
    const qs = Math.max(0, Math.round(-calc.effectiveC + calc.effectiveD * p));
    const diff = Math.abs(qd - qs);

    let status = 'Keseimbangan';
    if (qd > qs) status = 'Shortage (Kelangkaan)';
    else if (qs > qd) status = 'Surplus (Kelebihan)';

    const isCurrent = Math.abs(p - params.currentPrice) < interval / 2;
    const isEquil = Math.abs(p - calc.Pe) < interval / 2;

    rows.push({
      price: p,
      Qd: qd,
      Qs: qs,
      diff,
      status,
      isCurrent,
      isEquil,
    });
  }
  return rows;
}
