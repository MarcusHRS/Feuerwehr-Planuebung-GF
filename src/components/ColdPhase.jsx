import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MediaDisplay } from "@/components/MediaDisplay"
import { ArrowLeft, ArrowRight, Info, Building2 } from "lucide-react"

export function ColdPhase({ data, onNext, onBack }) {
  const [notes, setNotes] = useState("");
  
  const images = data?.images || {};
  const videos = data?.videos || {};

  // Wir suchen das Bild für die Lageerkundung (Lage 1 oder Frontal)
  const mediaSrc = 
    videos.lage1_video || 
    images.lage_frontal || 
    images.lage1;

  // Pflichtfeld-Logik
  const isReady = notes.trim().length > 5;

  return (
    <div className="w-full max-w-5xl animate-in fade-in slide-in-from-right duration-500 grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* Linke Seite: Das Bild/Video */}
      <div className="space-y-4">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 hover:text-white pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück zum Sichtkontakt
        </Button>
        
        <MediaDisplay src={mediaSrc} label="Erkundung (Lage auf Sicht)" />
        
        {/* Info-Box: Was ist die Kalte Lage? */}
        <div className="bg-blue-900/20 border border-blue-800 p-4 rounded-xl flex gap-4 items-start">
          <Info className="text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-blue-400 text-sm uppercase mb-1">Erkundungs-Auftrag</h4>
            <ul className="text-xs text-slate-300 list-disc list-inside space-y-1">
              <li>Um was für ein Gebäude handelt es sich?</li>
              <li>Bauliche Gegebenheiten (Dachform, Etagen)?</li>
              <li>Umgebung (Nachbarn, Gefahren)?</li>
              <li>Gelände (Hanglage, Zufahrt)?</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Rechte Seite: Eingabe */}
      <Card className="bg-slate-950 border-slate-800 text-white shadow-2xl h-fit">
        <CardHeader>
          <CardTitle className="text-2xl font-black uppercase italic flex items-center gap-3">
            <span className="bg-slate-800 p-2 rounded-lg">Phase 4</span>
            Die Kalte Lage
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          
          <div className="space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
              <Building2 size={16} />
              Gebäudebeschreibung <span className="text-red-500">*</span>
            </h3>
            <p className="text-xs text-slate-500 mb-2">
              Beschreibe das Objekt unabhängig vom Brandereignis.
            </p>
            
            <Textarea 
              placeholder="z.B. Einfamilienhaus, 2 Geschosse, eng bebaut, Ziegeldach..." 
              className="bg-slate-900 border-slate-700 min-h-[200px] text-base focus:border-blue-500 font-mono"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
            
            {!isReady && (
              <p className="text-xs text-red-500 font-bold text-right animate-pulse">
                Pflichtfeld: Bitte beschreibe das Gebäude / die Einsatzstelle.
              </p>
            )}
          </div>

          <Button 
            onClick={() => onNext(notes)}
            disabled={!isReady}
            className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 disabled:text-slate-600 shadow-lg shadow-blue-900/20 mt-4 transition-all"
          >
            {isReady ? (
              <span className="flex items-center gap-2">Weiter zum Taktikplan <ArrowRight /></span>
            ) : (
              "Bitte Beschreibung eingeben..."
            )}
          </Button>

        </CardContent>
      </Card>
    </div>
  )
}