import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { ArrowLeft, ArrowRight, MapPin, AlertTriangle, Users, BrainCircuit } from "lucide-react"

export function ApproachPhase({ data, onNext, onBack }) {
  const [notes, setNotes] = useState("");
  const [checks, setChecks] = useState({
    location: false,
    danger: false,
    resources: false
  });

  const alarm = data?.alarm || {};
  const env = data?.env || {};

  // Die Regel: Man darf erst weiter, wenn etwas notiert wurde
  const isReady = notes.trim().length > 5;

  return (
    <div className="w-full max-w-5xl animate-in fade-in slide-in-from-right duration-500 grid grid-cols-1 md:grid-cols-3 gap-6">
      
      {/* Linke Spalte: Infos (Mini-Depesche) */}
      <div className="md:col-span-1 space-y-4">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 hover:text-white pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück
        </Button>

        <Card className="bg-slate-900 border-l-4 border-l-red-600 border-slate-800 text-slate-300">
          <CardHeader className="pb-2">
            <CardTitle className="text-xs uppercase font-bold tracking-widest text-slate-500">Alarm-Info</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm font-mono">
            <div>
              <span className="block text-white font-bold text-lg">{alarm.stichwort}</span>
              <span>{alarm.ort}</span>
            </div>
            <Separator className="bg-slate-700" />
            <div>
              <span className="text-xs text-slate-500 block">Zeit & Wetter</span>
              <span className="text-white">{env.time} Uhr | {env.weather}</span>
            </div>
          </CardContent>
        </Card>

        <div className="bg-blue-900/20 border border-blue-800 p-4 rounded-lg">
          <div className="flex items-center gap-2 text-blue-400 mb-2 font-bold text-sm uppercase">
            <BrainCircuit size={16} />
            <span>Tipp</span>
          </div>
          <p className="text-xs text-blue-200 leading-relaxed">
            Nutze die Anfahrt! Lies die Depesche genau. Hast du alle Infos für den Einsatz? Was sind diene ersten Befehle?
          </p>
        </div>
      </div>

      {/* Rechte Spalte: Arbeit */}
      <Card className="md:col-span-2 bg-slate-950 border-slate-800 text-white shadow-2xl">
        <CardHeader>
          <CardTitle className="text-2xl font-black uppercase italic flex items-center gap-3">
            <span className="bg-slate-800 p-2 rounded-lg">Phase 2</span>
            Auf der Anfahrt
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-8">
          
          {/* Checkliste */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-2">Checkliste</h3>
            
            <div className="grid gap-4">
              <div className={`flex items-start space-x-3 p-3 rounded-lg border transition-all ${checks.location ? 'bg-green-950/30 border-green-900' : 'bg-slate-900 border-slate-800'}`}>
                <Checkbox id="chk1" checked={checks.location} onCheckedChange={(v) => setChecks({...checks, location: v})} />
                <div className="grid gap-1.5 leading-none">
                  <Label htmlFor="chk1" className="text-base font-bold cursor-pointer flex items-center gap-2">
                    <MapPin size={16} className="text-blue-500" /> Wo ist es genau?
                  </Label>
                  <p className="text-xs text-slate-400">Einsatzort, Zufahrt, Hydranten.</p>
                </div>
              </div>

              <div className={`flex items-start space-x-3 p-3 rounded-lg border transition-all ${checks.danger ? 'bg-green-950/30 border-green-900' : 'bg-slate-900 border-slate-800'}`}>
                <Checkbox id="chk2" checked={checks.danger} onCheckedChange={(v) => setChecks({...checks, danger: v})} />
                <div className="grid gap-1.5 leading-none">
                  <Label htmlFor="chk2" className="text-base font-bold cursor-pointer flex items-center gap-2">
                    <AlertTriangle size={16} className="text-orange-500" /> Welche Gefahren drohen?
                  </Label>
                  <p className="text-xs text-slate-400">Menschenleben? Ausbreitung? Wetter?</p>
                </div>
              </div>

              <div className={`flex items-start space-x-3 p-3 rounded-lg border transition-all ${checks.resources ? 'bg-green-950/30 border-green-900' : 'bg-slate-900 border-slate-800'}`}>
                <Checkbox id="chk3" checked={checks.resources} onCheckedChange={(v) => setChecks({...checks, resources: v})} />
                <div className="grid gap-1.5 leading-none">
                  <Label htmlFor="chk3" className="text-base font-bold cursor-pointer flex items-center gap-2">
                    <Users size={16} className="text-purple-500" /> Aufgaben der Mannschaft?
                  </Label>
                  <p className="text-xs text-slate-400">Wer rüstet sich aus? Wasserversorgung?</p>
                </div>
              </div>
            </div>
          </div>

          {/* Notizen */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 border-b border-slate-800 pb-2">
              Deine Gedanken <span className="text-red-500">*</span>
            </h3>
            <Textarea 
              placeholder="Notiere hier deine ersten Überlegungen (Pflichtfeld)... 
              z.b. AGT Ausrüsten lassen, Anfahrt über Umgehungsstraße, etc." 
              className="bg-slate-900 border-slate-700 min-h-[120px] text-base focus:border-blue-500"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            {!isReady && (
              <p className="text-xs text-red-500 font-bold animate-pulse text-right">
                Bitte mache dir ein paar Notizen, bevor du ankommst.
              </p>
            )}
          </div>

          {/* Footer Button */}
          <Button 
            onClick={() => onNext(notes)}
            disabled={!isReady}
            className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 transition-all mt-4"
          >
            {isReady ? (
              <span className="flex items-center gap-2">Eintreffen an der Einsatzstelle <ArrowRight /></span>
            ) : (
              "Erst Notizen machen..."
            )}
          </Button>

        </CardContent>
      </Card>
    </div>
  )
}