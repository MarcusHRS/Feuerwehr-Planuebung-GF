import { useState } from 'react'
import { Button } from "@/components/ui/button" // Falls wir Button direkt nutzen
import { ArrowLeft } from "lucide-react"
import { useNavigate } from "react-router-dom"

// Alle Komponenten importieren
import { StartScreen } from "@/components/StartScreen"
import { AlarmPhase } from "@/components/AlarmPhase"
import { ApproachPhase } from "@/components/ApproachPhase"
import { VisualPhase } from "@/components/VisualPhase"
import { ColdPhase } from "@/components/ColdPhase"
import { TacticalMap } from "@/components/TacticalMap"
import { ExplorationPhase } from "@/components/ExplorationPhase"
import { DangerMatrixPhase } from "@/components/DangerMatrixPhase"
import { AssessmentPhase } from "@/components/AssessmentPhase"
import { OrderPhase } from "@/components/OrderPhase"
import { ReportPhase } from "@/components/ReportPhase"
import { FinalReport } from "@/components/FinalReport"

// WICHTIG: "export function" (kein default)
export function Simulation() {
  const navigate = useNavigate(); // Damit wir zurück zum Menü können
  const [phase, setPhase] = useState(1);
  const [scenarioData, setScenarioData] = useState(null);
  
  const [missionData, setMissionData] = useState({
    notesAnfahrt: "",
    notesSicht: "",
    notesKalteLage: "",
    drawnMap: null,
    hazards: [],
    mainDanger: "",
    tactic: "",
    orders: null,
    report: null
  });

  // --- LOGIK (unverändert) ---
  const handleScenarioLoaded = (data) => { setScenarioData(data); setPhase(2); };
  const handleApproachFinished = (notes) => { setMissionData(prev => ({ ...prev, notesAnfahrt: notes })); setPhase(4); };
  const handleVisualFinished = (notes) => { setMissionData(prev => ({ ...prev, notesSicht: notes })); setPhase(5); };
  const handleColdFinished = (notes) => { setMissionData(prev => ({ ...prev, notesKalteLage: notes })); setPhase(6); };
  const handleMapFinished = (mapImageBase64) => { setMissionData(prev => ({ ...prev, drawnMap: mapImageBase64 })); setPhase(7); };
  const handleExplorationFinished = () => { setPhase(8); };
  const handleDangerFinished = (hazards, mainDanger) => { setMissionData(prev => ({ ...prev, hazards, mainDanger })); setPhase(9); };
  const handleAssessmentFinished = (tactic) => { setMissionData(prev => ({ ...prev, tactic })); setPhase(10); };
  const handleOrderFinished = (orders) => { setMissionData(prev => ({ ...prev, orders })); setPhase(11); };
  const handleReportFinished = (reportData) => { setMissionData(prev => ({ ...prev, report: reportData })); setPhase(12); };

  const handleRestart = () => {
    setMissionData({
        notesAnfahrt: "",
        notesSicht: "",
        notesKalteLage: "",
        drawnMap: null,
        hazards: [],
        mainDanger: "",
        tactic: "",
        orders: null,
        report: null
    });
    setPhase(1);
  };

  // --- UI ---

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col font-sans selection:bg-red-500/30">
      
      {/* Kleiner "Zurück zum Menü" Button oben links (nur in Phase 1 sichtbar) */}
      {phase === 1 && (
        <div className="absolute top-4 left-4 z-50">
           <Button variant="ghost" onClick={() => navigate("/")} className="text-slate-500 hover:text-white">
             <ArrowLeft className="mr-2" size={16} /> Hauptmenü
           </Button>
        </div>
      )}

      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-8">
        
        {phase === 1 && <StartScreen onScenarioLoaded={handleScenarioLoaded} />}
        {phase === 2 && <AlarmPhase data={scenarioData} onNext={() => setPhase(3)} />}
        {phase === 3 && <ApproachPhase data={scenarioData} onBack={() => setPhase(2)} onNext={handleApproachFinished} />}
        {phase === 4 && <VisualPhase data={scenarioData} previousNotes={missionData.notesAnfahrt} onBack={() => setPhase(3)} onNext={handleVisualFinished} />}
        {phase === 5 && <ColdPhase data={scenarioData} onBack={() => setPhase(4)} onNext={handleColdFinished} />}
        {phase === 6 && <TacticalMap data={scenarioData} onBack={() => setPhase(5)} onNext={handleMapFinished} />}
        {phase === 7 && <ExplorationPhase data={scenarioData} onBack={() => setPhase(6)} onNext={handleExplorationFinished} />}
        {phase === 8 && <DangerMatrixPhase onBack={() => setPhase(7)} onNext={handleDangerFinished} />}
        {phase === 9 && <AssessmentPhase missionData={missionData} onBack={() => setPhase(8)} onNext={handleAssessmentFinished} />}
        {phase === 10 && <OrderPhase missionData={missionData} onBack={() => setPhase(9)} onNext={handleOrderFinished} />}
        {phase === 11 && <ReportPhase onBack={() => setPhase(10)} onNext={handleReportFinished} />}

        {phase === 12 && (
          <FinalReport 
            scenarioData={scenarioData}
            missionData={missionData}
            onRestart={handleRestart}
          />
        )}

      </main>
    </div>
  )
}