import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Flame, Edit, Play } from "lucide-react"
import { useNavigate } from "react-router-dom"

export function MainMenu() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6">
      
      <div className="text-center mb-12 animate-in zoom-in duration-700">
        <div className="bg-red-600 p-6 rounded-full inline-block mb-6 shadow-[0_0_50px_rgba(220,38,38,0.4)]">
          <Flame size={64} className="text-white" />
        </div>
        <h1 className="text-5xl font-black text-white uppercase italic tracking-tight mb-2">
          Planübung BETA
        </h1>
        <p className="text-slate-400">Digitale Führungssimulation & Szenario-Editor</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl">
        
        {/* KARTE 1: SIMULATION */}
        <Card 
          onClick={() => navigate("/sim")}
          className="bg-slate-900 border-slate-800 hover:bg-slate-800 hover:border-blue-500 transition-all cursor-pointer group p-8 flex flex-col items-center text-center space-y-4"
        >
          <div className="bg-blue-900/30 p-4 rounded-full text-blue-500 group-hover:scale-110 transition-transform">
            <Play size={48} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white group-hover:text-blue-400">Simulation starten</h2>
            <p className="text-sm text-slate-500 mt-2">
              Lade ein Szenario und führe eine Planübung durch.
            </p>
          </div>
        </Card>

        {/* KARTE 2: EDITOR */}
        <Card 
          onClick={() => navigate("/editor")}
          className="bg-slate-900 border-slate-800 hover:bg-slate-800 hover:border-purple-500 transition-all cursor-pointer group p-8 flex flex-col items-center text-center space-y-4"
        >
          <div className="bg-purple-900/30 p-4 rounded-full text-purple-500 group-hover:scale-110 transition-transform">
            <Edit size={48} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white group-hover:text-purple-400">Szenario Editor</h2>
            <p className="text-sm text-slate-500 mt-2">
              Erstelle neue Übungen oder bearbeite ein bestehendes Sznario.
            </p>
          </div>
        </Card>

      </div>

      <p className="mt-12 text-xs text-slate-600 font-mono">v1.0.0 | System bereit.</p>
    </div>
  )
}