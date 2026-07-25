import React from 'react';
import { StudentIdentity, LkpdAnswers, LkpdGrade } from '../types';

interface PrintableLkpdProps {
  identity: StudentIdentity;
  answers: LkpdAnswers;
  grade: LkpdGrade | null;
}

export const PrintableLkpd: React.FC<PrintableLkpdProps> = ({ identity, answers, grade }) => {
  return (
    <div className="hidden print:block font-sans text-slate-900 bg-white p-8 max-w-4xl mx-auto space-y-6">
      {/* Header Print */}
      <div className="border-b-2 border-slate-900 pb-4 flex justify-between items-start">
        <div>
          <h1 className="text-xl font-bold uppercase tracking-tight">
            LEMBAR KERJA PESERTA DIDIK (LKPD) DIGITAL
          </h1>
          <h2 className="text-sm font-semibold text-slate-700">
            Materi: Simulasi Pasar, Hukum Permintaan, Penawaran & Equilibrium
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Mata Pelajaran: Ekonomi SMA | Platform: EconMarket Simulasi Interaktif
          </p>
        </div>
        <div className="text-right border-l-2 border-slate-300 pl-4">
          <div className="text-xs font-bold uppercase text-slate-600">NILAI LKPD</div>
          <div className="text-3xl font-black text-slate-900">
            {grade ? `${grade.totalScore} / ${grade.maxScore}` : '___ / 100'}
          </div>
        </div>
      </div>

      {/* Identity Table */}
      <div className="grid grid-cols-2 gap-4 text-xs border border-slate-300 p-4 rounded-lg bg-slate-50">
        <div>
          <p><strong className="w-28 inline-block">Nama Lengkap:</strong> {identity.nama || '_______________________'}</p>
          <p><strong className="w-28 inline-block">Kelas / Absen:</strong> {identity.kelas || '______'} / {identity.noAbsen || '______'}</p>
        </div>
        <div>
          <p><strong className="w-28 inline-block">Sekolah:</strong> {identity.sekolah || '_______________________'}</p>
          <p><strong className="w-28 inline-block">Tanggal / Kelompok:</strong> {identity.tanggal || '______'} / {identity.kelompok || '______'}</p>
        </div>
      </div>

      {/* Bagian A: Perhitungan Keseimbangan */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase border-b border-slate-300 pb-1">
          BAGIAN A: PERHITUNGAN KESEIMBANGAN PASAR
        </h3>

        <div className="text-xs space-y-2">
          <p className="font-semibold">
            Soal 1: Diketahui fungsi permintaan Qd = 200 - 2P dan fungsi penawaran Qs = -40 + 4P. Tentukan Pe dan Qe.
          </p>
          <div className="p-3 bg-slate-100 rounded border border-slate-300 space-y-1">
            <p><strong>Harga Keseimbangan (Pe) Jawaban Murid:</strong> Rp {answers.q1_Pe || '-'}</p>
            <p><strong>Jumlah Keseimbangan (Qe) Jawaban Murid:</strong> {answers.q1_Qe || '-'} unit</p>
            <p><strong>Langkah/Penjelasan Murid:</strong> {answers.q1_explanation || '-'}</p>
          </div>
        </div>

        <div className="text-xs space-y-2 pt-2">
          <p className="font-semibold">
            Soal 2: Jika harga ditetapkan P = 50 (Rp 50.000), tentukan kondisi pasar dan besarnya selisih.
          </p>
          <div className="p-3 bg-slate-100 rounded border border-slate-300 space-y-1">
            <p><strong>Kondisi Pasar:</strong> {answers.q2_condition.toUpperCase() || '-'}</p>
            <p><strong>Besar Selisih:</strong> {answers.q2_amount || '-'} unit</p>
            <p><strong>Langkah Analisis Murid:</strong> {answers.q2_action || '-'}</p>
          </div>
        </div>
      </div>

      {/* Bagian B: Data Rekam Simulasi Pasar */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase border-b border-slate-300 pb-1">
          BAGIAN B: REKAM DATA SIMULASI PASAR (EXPERIMENT LOG)
        </h3>

        <table className="w-full text-xs text-left border-collapse border border-slate-300">
          <thead>
            <tr className="bg-slate-200 border-b border-slate-300">
              <th className="p-2 border-r border-slate-300">Tingkat Harga (P)</th>
              <th className="p-2 border-r border-slate-300">Permintaan (Qd)</th>
              <th className="p-2 border-r border-slate-300">Penawaran (Qs)</th>
              <th className="p-2">Status / Kondisi Pasar</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2 border-r border-b border-slate-300 font-mono">Rp {answers.simP || '-'}</td>
              <td className="p-2 border-r border-b border-slate-300 font-mono">{answers.simQd || '-'} unit</td>
              <td className="p-2 border-r border-b border-slate-300 font-mono">{answers.simQs || '-'} unit</td>
              <td className="p-2 border-b border-slate-300">{answers.simState || '-'}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Bagian C: Refleksi & Kesimpulan */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold uppercase border-b border-slate-300 pb-1">
          BAGIAN C: REFLEKSI & KESIMPULAN PEMBELAJARAN
        </h3>

        <div className="text-xs space-y-2">
          <div>
            <p className="font-semibold">Kesimpulan Hukum Permintaan & Penawaran:</p>
            <p className="p-2.5 bg-slate-50 border border-slate-300 rounded min-h-[60px]">
              {answers.conclusion || '-'}
            </p>
          </div>
        </div>
      </div>

      {/* Tanda Tangan Guru & Catatan */}
      <div className="pt-6 border-t-2 border-slate-300 flex justify-between items-end text-xs">
        <div className="border border-slate-300 p-3 rounded w-1/2">
          <p className="font-bold">Catatan & Umpan Balik Guru:</p>
          <p className="text-slate-400 italic mt-6">_________________________________________________</p>
        </div>

        <div className="text-center space-y-12">
          <p>Guru Mata Pelajaran Ekonomi,</p>
          <p className="font-bold underline">_______________________</p>
        </div>
      </div>

      <div className="text-[10px] text-center text-slate-500 pt-4">
        Dokumen ini dihasilkan secara resmi melalui EconMarket Interaktif | @Copyright by. Pak GuruAI
      </div>
    </div>
  );
};
