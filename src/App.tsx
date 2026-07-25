import React, { useState } from 'react';
import { Header } from './components/Header';
import { TujuanSection } from './components/TujuanSection';
import { MateriSection } from './components/MateriSection';
import { SimulasiSection } from './components/SimulasiSection';
import { LkpdSection } from './components/LkpdSection';
import { ReferensiSection } from './components/ReferensiSection';
import { PrintableLkpd } from './components/PrintableLkpd';
import { Footer } from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('simulasi');

  // Recorded simulation data to transfer into LKPD
  const [recordedSimData, setRecordedSimData] = useState<{
    P: number;
    Qd: number;
    Qs: number;
    state: string;
  } | null>(null);

  const handleSendToLkpd = (data: { P: number; Qd: number; Qs: number; state: string }) => {
    setRecordedSimData(data);
    setActiveTab('lkpd');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 flex flex-col justify-between">
      {/* Screen View */}
      <div className="print:hidden flex-1">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'tujuan' && (
                <TujuanSection
                  onStartSimulation={() => setActiveTab('simulasi')}
                  onReadTheory={() => setActiveTab('materi')}
                />
              )}

              {activeTab === 'materi' && <MateriSection />}

              {activeTab === 'simulasi' && (
                <SimulasiSection onSendToLkpd={handleSendToLkpd} />
              )}

              {activeTab === 'lkpd' && (
                <LkpdSection
                  simulationDataRecord={recordedSimData}
                  onGoToSimulation={() => setActiveTab('simulasi')}
                />
              )}

              {activeTab === 'referensi' && <ReferensiSection />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Hidden Print Layout (Activated on window.print) */}
      <PrintableLkpd
        identity={{
          nama: '',
          kelas: '',
          noAbsen: '',
          sekolah: '',
          kelompok: '',
          tanggal: '',
        }}
        answers={{
          q1_Pe: '',
          q1_Qe: '',
          q1_explanation: '',
          q2_condition: '',
          q2_amount: '',
          q2_action: '',
          q3_demandShiftEffect: '',
          q3_supplyShiftEffect: '',
          simP: recordedSimData ? `${recordedSimData.P}` : '',
          simQd: recordedSimData ? `${recordedSimData.Qd}` : '',
          simQs: recordedSimData ? `${recordedSimData.Qs}` : '',
          simState: recordedSimData ? recordedSimData.state : '',
          reflection1: '',
          reflection2: '',
          conclusion: '',
        }}
        grade={null}
      />

      <Footer />
    </div>
  );
}
