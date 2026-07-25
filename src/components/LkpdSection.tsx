import React, { useState } from 'react';
import { StudentIdentity, LkpdAnswers, LkpdGrade } from '../types';
import { LKPD_PRACTICE_PROBLEMS } from '../data/economicsData';
import confetti from 'canvas-confetti';
import {
  FileText,
  User,
  School,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Printer,
  Sparkles,
  Award,
  BookOpen,
  RotateCcw,
  Send,
} from 'lucide-react';

interface LkpdSectionProps {
  simulationDataRecord?: { P: number; Qd: number; Qs: number; state: string } | null;
  onGoToSimulation: () => void;
}

export const LkpdSection: React.FC<LkpdSectionProps> = ({ simulationDataRecord, onGoToSimulation }) => {
  const [identity, setIdentity] = useState<StudentIdentity>({
    nama: '',
    kelas: 'XI-1',
    noAbsen: '',
    sekolah: 'SMA Negeri 1',
    kelompok: 'Mandiri',
    tanggal: new Date().toISOString().split('T')[0],
  });

  const [answers, setAnswers] = useState<LkpdAnswers>({
    q1_Pe: '',
    q1_Qe: '',
    q1_explanation: '',
    q2_condition: 'surplus',
    q2_amount: '',
    q2_action: '',
    q3_demandShiftEffect: '',
    q3_supplyShiftEffect: '',
    simP: simulationDataRecord ? `${simulationDataRecord.P}` : '',
    simQd: simulationDataRecord ? `${simulationDataRecord.Qd}` : '',
    simQs: simulationDataRecord ? `${simulationDataRecord.Qs}` : '',
    simState: simulationDataRecord ? simulationDataRecord.state : '',
    reflection1: '',
    reflection2: '',
    conclusion: '',
  });

  const [grade, setGrade] = useState<LkpdGrade | null>(null);
  const [showP1Solution, setShowP1Solution] = useState(false);
  const [showP2Solution, setShowP2Solution] = useState(false);

  // Sync simulation recorded data if updated
  React.useEffect(() => {
    if (simulationDataRecord) {
      setAnswers((prev) => ({
        ...prev,
        simP: `${simulationDataRecord.P}`,
        simQd: `${simulationDataRecord.Qd}`,
        simQs: `${simulationDataRecord.Qs}`,
        simState: simulationDataRecord.state,
      }));
    }
  }, [simulationDataRecord]);

  const handleEvaluate = (e: React.FormEvent) => {
    e.preventDefault();

    let score = 0;
    const maxScore = 100;
    const feedbackList: string[] = [];

    // Problem 1 Check (Pe = 40, Qe = 120) -> 30 pts
    const p1PeClean = answers.q1_Pe.trim();
    const p1QeClean = answers.q1_Qe.trim();

    if (p1PeClean === LKPD_PRACTICE_PROBLEMS.problem1.correctPe) {
      score += 15;
      feedbackList.push('✅ Soal 1 (Pe): Jawaban Harga Keseimbangan TEPAT (Rp 40.000)!');
    } else {
      feedbackList.push(`❌ Soal 1 (Pe): Kurang tepat. Kunci yang benar adalah Pe = ${LKPD_PRACTICE_PROBLEMS.problem1.correctPe}`);
    }

    if (p1QeClean === LKPD_PRACTICE_PROBLEMS.problem1.correctQe) {
      score += 15;
      feedbackList.push('✅ Soal 1 (Qe): Jawaban Kuantitas Keseimbangan TEPAT (120 Unit)!');
    } else {
      feedbackList.push(`❌ Soal 1 (Qe): Kurang tepat. Kunci yang benar adalah Qe = ${LKPD_PRACTICE_PROBLEMS.problem1.correctQe}`);
    }

    // Problem 2 Check (condition = surplus, amount = 60) -> 30 pts
    if (answers.q2_condition.toLowerCase() === LKPD_PRACTICE_PROBLEMS.problem2.correctCondition) {
      score += 15;
      feedbackList.push('✅ Soal 2 (Kondisi): Tepat! Terjadi SURPLUS (Kelebihan Penawaran).');
    } else {
      feedbackList.push('❌ Soal 2 (Kondisi): Jawaban kurang tepat. Saat P=50, Qs (160) > Qd (100) sehingga terjadi Surplus.');
    }

    if (answers.q2_amount.trim() === LKPD_PRACTICE_PROBLEMS.problem2.correctAmount) {
      score += 15;
      feedbackList.push('✅ Soal 2 (Selisih): TEPAT! Besarnya surplus adalah 60 Unit.');
    } else {
      feedbackList.push(`❌ Soal 2 (Selisih): Kurang tepat. Kunci selisihnya adalah ${LKPD_PRACTICE_PROBLEMS.problem2.correctAmount} unit.`);
    }

    // Simulation log recorded -> 20 pts
    if (answers.simP && answers.simQd && answers.simQs) {
      score += 20;
      feedbackList.push('✅ Rekam Data Simulasi: Data eksperimen berhasil direkam!');
    } else {
      feedbackList.push('⚠️ Rekam Data Simulasi: Data simulasi belum diisi.');
    }

    // Conclusion -> 20 pts
    if (answers.conclusion.trim().length >= 10) {
      score += 20;
      feedbackList.push('✅ Kesimpulan Pembelajaran: Argumen analisis cukup memadai.');
    } else {
      feedbackList.push('⚠️ Kesimpulan Pembelajaran: Tulislah kesimpulan minimal 1-2 kalimat.');
    }

    setGrade({
      totalScore: score,
      maxScore,
      feedback: feedbackList,
      isSubmitted: true,
    });

    // Trigger celebration confetti
    if (score >= 60) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (err) {
        // Fallback if confetti blocked
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-800/90 border border-slate-700 rounded-2xl p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full text-xs font-semibold mb-2">
              <FileText className="w-3.5 h-3.5" />
              <span>Lembar Kerja Peserta Didik (LKPD) Terintegrasi</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white">
              LKPD Digital & Evaluasi Mandiri
            </h2>
            <p className="text-xs text-slate-300 mt-1">
              Isi identitas diri, selesaikan latihan perhitungan pasar, rekam data dari lab simulasi, dan cetak LKPD langsung ke format PDF/Kertas.
            </p>
          </div>

          <button
            onClick={handlePrint}
            className="flex items-center justify-center space-x-2 px-5 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl shadow-lg transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>Cetak / Unduh LKPD PDF</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleEvaluate} className="space-y-6">
        {/* 1. Student Identity Section */}
        <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center space-x-2 text-sm font-bold text-emerald-400 border-b border-slate-700 pb-2">
            <User className="w-4 h-4" />
            <span>1. Identitas Peserta Didik / Kelompok</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-300 font-semibold mb-1">Nama Lengkap *</label>
              <input
                type="text"
                required
                placeholder="Contoh: Ahmad Rizky"
                value={identity.nama}
                onChange={(e) => setIdentity({ ...identity, nama: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Kelas *</label>
              <input
                type="text"
                required
                placeholder="Contoh: XI IPA 2"
                value={identity.kelas}
                onChange={(e) => setIdentity({ ...identity, kelas: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Nomor Absen *</label>
              <input
                type="text"
                required
                placeholder="Contoh: 04"
                value={identity.noAbsen}
                onChange={(e) => setIdentity({ ...identity, noAbsen: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Nama Sekolah</label>
              <input
                type="text"
                value={identity.sekolah}
                onChange={(e) => setIdentity({ ...identity, sekolah: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Kelompok / Tanggal</label>
              <input
                type="text"
                value={identity.kelompok}
                onChange={(e) => setIdentity({ ...identity, kelompok: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">Tanggal Pelaksanaan</label>
              <input
                type="date"
                value={identity.tanggal}
                onChange={(e) => setIdentity({ ...identity, tanggal: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2.5 text-white focus:border-emerald-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* 2. Practice Problems Section */}
        <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-5">
          <div className="flex items-center space-x-2 text-sm font-bold text-cyan-400 border-b border-slate-700 pb-2">
            <BookOpen className="w-4 h-4" />
            <span>2. Soal Analisis Matematika Pasar</span>
          </div>

          {/* Problem 1 */}
          <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-700 space-y-4 text-xs">
            <div className="font-bold text-white text-sm">
              {LKPD_PRACTICE_PROBLEMS.problem1.title}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {LKPD_PRACTICE_PROBLEMS.problem1.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Harga Keseimbangan (Pe) dalam Ribuan Rp *
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-slate-400 font-mono">Rp</span>
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 40"
                    value={answers.q1_Pe}
                    onChange={(e) => setAnswers({ ...answers, q1_Pe: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 outline-none"
                  />
                  <span className="text-slate-400 font-mono">.000</span>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Jumlah Keseimbangan (Qe) Unit *
                </label>
                <div className="flex items-center space-x-2">
                  <input
                    type="number"
                    required
                    placeholder="Contoh: 120"
                    value={answers.q1_Qe}
                    onChange={(e) => setAnswers({ ...answers, q1_Qe: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono focus:border-emerald-500 outline-none"
                  />
                  <span className="text-slate-400 font-mono">Unit</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-semibold mb-1">
                Langkah Penyelesaian Singkat:
              </label>
              <textarea
                rows={2}
                placeholder="Tuliskan persamaan Qd = Qs..."
                value={answers.q1_explanation}
                onChange={(e) => setAnswers({ ...answers, q1_explanation: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowP1Solution(!showP1Solution)}
              className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1 font-medium"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showP1Solution ? 'Sembunyikan Pembahasan' : 'Lihat Petunjuk Pembahasan'}</span>
            </button>

            {showP1Solution && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-lg text-emerald-200 font-mono text-[11px] whitespace-pre-wrap">
                {LKPD_PRACTICE_PROBLEMS.problem1.stepByStep}
              </div>
            )}
          </div>

          {/* Problem 2 */}
          <div className="bg-slate-900/80 p-5 rounded-xl border border-slate-700 space-y-4 text-xs">
            <div className="font-bold text-white text-sm">
              {LKPD_PRACTICE_PROBLEMS.problem2.title}
            </div>
            <p className="text-slate-300 leading-relaxed">
              {LKPD_PRACTICE_PROBLEMS.problem2.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">Kondisi Pasar Yang Terjadi *</label>
                <select
                  value={answers.q2_condition}
                  onChange={(e) => setAnswers({ ...answers, q2_condition: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-white font-medium"
                >
                  <option value="surplus">SURPLUS (Kelebihan Penawaran)</option>
                  <option value="shortage">SHORTAGE (Kelebihan Permintaan)</option>
                  <option value="equilibrium">EQUILIBRIUM (Keseimbangan)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">Jumlah Selisih (Unit) *</label>
                <input
                  type="number"
                  required
                  placeholder="Contoh: 60"
                  value={answers.q2_amount}
                  onChange={(e) => setAnswers({ ...answers, q2_amount: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white font-mono outline-none"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowP2Solution(!showP2Solution)}
              className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1 font-medium"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>{showP2Solution ? 'Sembunyikan Pembahasan' : 'Lihat Petunjuk Pembahasan'}</span>
            </button>

            {showP2Solution && (
              <div className="p-3 bg-emerald-950/40 border border-emerald-500/30 rounded-lg text-emerald-200 text-[11px]">
                {LKPD_PRACTICE_PROBLEMS.problem2.explanation}
              </div>
            )}
          </div>
        </div>

        {/* 3. Experiment Data Log */}
        <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-700 pb-2">
            <div className="flex items-center space-x-2 text-sm font-bold text-amber-400">
              <Sparkles className="w-4 h-4" />
              <span>3. Hasil Eksperimen Lab Simulasi Pasar</span>
            </div>

            <button
              type="button"
              onClick={onGoToSimulation}
              className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg text-slate-200 flex items-center gap-1"
            >
              <span>Atur di Lab Simulasi</span>
            </button>
          </div>

          <p className="text-xs text-slate-300">
            Catat data dari pengujian slider di tab Simulasi Pasar Interaktif ke dalam tabel di bawah ini:
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
              <label className="text-slate-400 block mb-1">Harga Pasar (P)</label>
              <input
                type="text"
                placeholder="Contoh: 300.000"
                value={answers.simP}
                onChange={(e) => setAnswers({ ...answers, simP: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-amber-400 font-mono font-bold"
              />
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
              <label className="text-slate-400 block mb-1">Permintaan (Qd)</label>
              <input
                type="text"
                placeholder="Contoh: 300"
                value={answers.simQd}
                onChange={(e) => setAnswers({ ...answers, simQd: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-cyan-400 font-mono font-bold"
              />
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
              <label className="text-slate-400 block mb-1">Penawaran (Qs)</label>
              <input
                type="text"
                placeholder="Contoh: 300"
                value={answers.simQs}
                onChange={(e) => setAnswers({ ...answers, simQs: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-emerald-400 font-mono font-bold"
              />
            </div>

            <div className="p-3 bg-slate-900 rounded-xl border border-slate-700">
              <label className="text-slate-400 block mb-1">Status Pasar</label>
              <input
                type="text"
                placeholder="Equilibrium / Surplus"
                value={answers.simState}
                onChange={(e) => setAnswers({ ...answers, simState: e.target.value })}
                className="w-full bg-slate-950 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-medium"
              />
            </div>
          </div>
        </div>

        {/* 4. Reflection & Conclusion */}
        <div className="bg-slate-800/90 border border-slate-700 p-6 rounded-2xl shadow-xl space-y-4 text-xs">
          <div className="flex items-center space-x-2 text-sm font-bold text-emerald-400 border-b border-slate-700 pb-2">
            <Award className="w-4 h-4" />
            <span>4. Kesimpulan Pembelajaran Peserta Didik</span>
          </div>

          <div>
            <label className="block text-slate-300 font-semibold mb-1">
              Tuliskan Kesimpulan Anda Mengenai Hubungan Harga, Permintaan, Penawaran, dan Terbentuknya Keseimbangan Pasar:
            </label>
            <textarea
              rows={3}
              required
              placeholder="Contoh: Hukum permintaan menyatakan jika harga naik maka permintaan turun. Keseimbangan terjadi saat Qd = Qs..."
              value={answers.conclusion}
              onChange={(e) => setAnswers({ ...answers, conclusion: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-3 text-white outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Action Buttons & Grade Summary */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold rounded-xl shadow-lg flex items-center justify-center space-x-2 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>Kirim & Evaluasi Nilai LKPD</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="w-full sm:w-auto px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold rounded-xl border border-slate-700 flex items-center justify-center space-x-2 transition-all"
          >
            <Printer className="w-4 h-4 text-emerald-400" />
            <span>Cetak / Simpan Sebagai PDF</span>
          </button>
        </div>

        {/* Grade Result Card */}
        {grade && (
          <div className="p-6 bg-slate-900 border-2 border-emerald-500/60 rounded-2xl shadow-2xl space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl border border-emerald-500/30">
                  <Award className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Hasil Evaluasi LKPD Digital</h3>
                  <p className="text-xs text-slate-400">Sistem Penilaian Otomatis EconMarket</p>
                </div>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-400 font-mono uppercase">Skor Perolehan</div>
                <div className="text-3xl font-black text-emerald-400 font-mono">
                  {grade.totalScore} <span className="text-sm font-normal text-slate-500">/ {grade.maxScore}</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
              <div className="font-bold text-slate-300">Rincian Evaluasi:</div>
              <ul className="space-y-1">
                {grade.feedback.map((item, idx) => (
                  <li key={idx} className="text-slate-300 flex items-start space-x-2">
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </form>
    </section>
  );
};
