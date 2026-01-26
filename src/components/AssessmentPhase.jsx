import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox" // Neu: Checkbox statt Switch
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, AlertTriangle, ShieldAlert, Swords, Shield } from "lucide-react"

export function AssessmentPhase({ missionData, onNext, onBack }) {
  const [checks, setChecks] = useState({
    resources: false,
    risk: false,
    humanSafety: false
  });
  
  const [tactic, setTactic] = useState(null);
  const mainDanger = missionData?.mainDanger || "Unbekannt";

  const isReady = Object.values(checks).every(Boolean) && tactic !== null;

  const handleCheckChange = (key, value) => {
    setChecks(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <div className="w-full max-w-4xl animate-in fade-in slide-in-from-right duration-500 space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück zur Matrix
        </Button>
        <div className="text-right">
          <h2 className="text-xl font-black uppercase italic text-white">Beurteilung der Lage</h2>
          <p className="text-xs text-slate-400">Entscheidung treffen</p>
        </div>
      </div>

      {/* Hauptgefahr Anzeige */}
      <div className="bg-red-900/20 border-l-4 border-red-500 p-6 rounded-r-xl shadow-lg flex items-center justify-between">
        <div>
          <p className="text-[10px] text-red-400 font-bold uppercase tracking-widest mb-1">Identifizierte Hauptgefahr</p>
          <h3 className="text-3xl font-black text-white uppercase">{mainDanger}</h3>
        </div>
        <div className="bg-red-500 p-3 rounded-full text-white">
          <AlertTriangle size={32} />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Linke Seite: Checkliste (Jetzt mit Checkboxen!) */}
        <Card className="bg-slate-950 border-slate-800 text-white shadow-xl">
          <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400">
              Sicherheits-Check (Diskutiert im Team)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            
            {/* Punkt 1 */}
            <div className={`flex items-start space-x-3 p-3 rounded-lg border transition-all ${checks.resources ? 'bg-green-950/30 border-green-900' : 'bg-slate-900 border-slate-800'}`}>
              <Checkbox 
                id="r1" 
                checked={checks.resources} 
                onCheckedChange={(v) => handleCheckChange('resources', v)}
                className="border-slate-500 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
              />
              <div className="grid gap-1.5 leading-none">
                <Label htmlFor="r1" className="text-sm font-bold cursor-pointer text-white">
                  Kräfteansatz
                </Label>
                <p className="text-xs text-slate-400">
                  Reichen die eigenen Mittel aus? (Nachalarmierung?)
                </p>
              </div>
            </div>

            {/* Punkt 2 */}
            <div className={`flex items-start space-x-3 p-3 rounded-lg border transition-all ${checks.risk ? 'bg-green-950/30 border-green-900' : 'bg-slate-900 border-slate-800'}`}>
              <Checkbox 
                id="r2" 
                checked={checks.risk} 
                onCheckedChange={(v) => handleCheckChange('risk', v)}
                className="border-slate-500 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
              />
              <div className="grid gap-1.5 leading-none">
                <Label htmlFor="r2" className="text-sm font-bold cursor-pointer text-white">
                  Risiko-Abwägung
                </Label>
                <p className="text-xs text-slate-400">
                  Ist das Risiko für die Mannschaft vertretbar?
                </p>
              </div>
            </div>

            {/* Punkt 3 */}
            <div className={`flex items-start space-x-3 p-3 rounded-lg border transition-all ${checks.humanSafety ? 'bg-green-950/30 border-green-900' : 'bg-slate-900 border-slate-800'}`}>
              <Checkbox 
                id="r3" 
                checked={checks.humanSafety} 
                onCheckedChange={(v) => handleCheckChange('humanSafety', v)}
                className="border-slate-500 data-[state=checked]:bg-green-600 data-[state=checked]:border-green-600"
              />
              <div className="grid gap-1.5 leading-none">
                <Label htmlFor="r3" className="text-sm font-bold cursor-pointer text-white">
                  Menschenrettung
                </Label>
                <p className="text-xs text-slate-400">
                  Sind noch Personen im Gefahrenbereich?
                </p>
              </div>
            </div>

          </CardContent>
        </Card>

        {/* Rechte Seite: Taktik Wahl */}
        <Card className={`border-2 transition-all duration-500 shadow-xl ${tactic ? (tactic === 'offensive' ? 'bg-red-950/30 border-red-600' : 'bg-blue-950/30 border-blue-600') : 'bg-slate-950 border-slate-800'}`}>
          <CardHeader>
            <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <ShieldAlert size={16} />
              Taktische Entscheidung
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-xs text-slate-300 mb-4">
              Wie gehst du vor? Entscheide dich für eine Strategie.
            </p>

            <button 
              onClick={() => setTactic('offensive')}
              className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${tactic === 'offensive' ? 'bg-red-600 border-red-400 text-white shadow-lg scale-105' : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800'}`}
            >
              <div className="bg-black/20 p-2 rounded-full"><Swords size={24} /></div>
              <div className="text-left">
                <span className="block font-black uppercase">Offensiv</span>
                <span className="text-[10px] opacity-80 font-bold">Angriff / Menschenrettung</span>
              </div>
            </button>

            <button 
              onClick={() => setTactic('defensive')}
              className={`w-full p-4 rounded-xl border-2 flex items-center gap-4 transition-all ${tactic === 'defensive' ? 'bg-blue-600 border-blue-400 text-white shadow-lg scale-105' : 'bg-slate-900 border-slate-700 text-slate-400 hover:bg-slate-800'}`}
            >
              <div className="bg-black/20 p-2 rounded-full"><Shield size={24} /></div>
              <div className="text-left">
                <span className="block font-black uppercase">Defensiv</span>
                <span className="text-[10px] opacity-80 font-bold">Riegelstellung / Halten</span>
              </div>
            </button>

          </CardContent>
        </Card>

      </div>

      {/* Footer Button */}
      <Button 
        onClick={() => onNext(tactic)}
        disabled={!isReady}
        className={`w-full h-16 text-lg font-bold transition-all shadow-xl ${isReady ? (tactic === 'offensive' ? 'bg-red-600 hover:bg-red-500 shadow-red-900/20' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/20') : 'bg-slate-800 text-slate-500'}`}
      >
        {isReady ? (
          <span className="flex items-center gap-2">Entscheidung steht: {tactic === 'offensive' ? 'ANGRIFF' : 'VERTEIDIGUNG'} <ArrowRight /></span>
        ) : (
          "Erst Beurteilung abschließen..."
        )}
      </Button>

    </div>
  )
}