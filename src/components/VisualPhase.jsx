import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MediaDisplay } from "@/components/MediaDisplay"
import { ArrowLeft, ArrowRight, AlertTriangle, MessageSquareDashed } from "lucide-react"

export function VisualPhase({ data, previousNotes, onNext, onBack }) {
  const [arrivalNotes, setArrivalNotes] = useState("");
  
  const images = data?.images || {};
  const videos = data?.videos || {};

  // KORREKTUR: Wir prüfen in der gleichen Reihenfolge wie das Original.
  // 1. Gibt es ein explizites Video für die Anfahrt?
  // 2. Gibt es ein Bild/Video unter "anfahrt"?
  // 3. Gibt es ein Bild/Video unter "sichtkontakt"?
  const mediaSrc = 
    videos.anfahrt_video || 
    images.anfahrt || 
    images.sichtkontakt || 
    videos.sicht_video;

  return (
    <div className="w-full max-w-5xl animate-in fade-in slide-in-from-right duration-500 grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* Linke Seite: Das Bild/Video */}
      <div className="space-y-4">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 hover:text-white pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück zur Anfahrt
        </Button>
        
        {/* Wir geben das gefundene Medium weiter */}
        <MediaDisplay src={mediaSrc} label="Sichtkontakt (Eintreffen)" />
        
        {/* Debugging-Hilfe (nur sichtbar, wenn kein Bild gefunden wird) */}
        {!mediaSrc && (
          <div className="text-xs text-red-500 font-mono bg-black p-2 rounded border border-red-900">
            Debug: Keine Medien gefunden in 'anfahrt' oder 'sichtkontakt'.
          </div>
        )}

        {/* Taktischer Hinweis */}
        <div className="bg-yellow-500/10 border border-yellow-500/30 p-4 rounded-xl flex gap-4 items-start">
          <AlertTriangle className="text-yellow-500 shrink-0" />
          <div>
            <h4 className="font-bold text-yellow-500 text-sm uppercase mb-1">Stopp! Kurz nachdenken.</h4>
            <p className="text-xs text-slate-400">
              Stimmt deine Vermutung von der Anfahrt mit dem überein, was du jetzt siehst? 
              Wo stellst du dein Fahrzeug auf (Rauchgrenze)?
            </p>
          </div>
        </div>
      </div>

      {/* Rechte Seite: Abgleich der Gedanken */}
      <Card className="bg-slate-950 border-slate-800 text-white shadow-2xl h-fit">
        <CardHeader>
          <CardTitle className="text-2xl font-black uppercase italic flex items-center gap-3">
            <span className="bg-slate-800 p-2 rounded-lg">Phase 3</span>
            Sichtkontakt
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          
          {/* Rückblick */}
          <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-800">
            <h3 className="text-xs text-slate-500 font-bold uppercase tracking-widest mb-3 flex items-center gap-2">
              <MessageSquareDashed size={14} /> 
              Deine Gedanken auf der Anfahrt
            </h3>
            <p className="text-sm text-slate-300 italic">
              "{previousNotes || "Keine Notizen gemacht."}"
            </p>
          </div>

          {/* Neue Eingabe */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-widest text-blue-400">
              Neue Erkenntnisse?
            </h3>
            <p className="text-xs text-slate-400">
              Hat sich die Lage bestätigt oder musst du umplanen?
            </p>
            <Textarea 
              placeholder="Hat sich durch den Sichtkontakt etwas an deiner Einschätzung geändert?" 
              className="bg-slate-900 border-slate-700 min-h-[100px] text-base focus:border-blue-500"
              value={arrivalNotes}
              onChange={(e) => setArrivalNotes(e.target.value)}
            />
          </div>

          {/* Button */}
          <Button 
            onClick={() => onNext(arrivalNotes)}
            className="w-full h-14 text-lg font-bold bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/20 mt-4"
          >
            Weiter zur Lageerkundung <ArrowRight className="ml-2" />
          </Button>

        </CardContent>
      </Card>
    </div>
  )
}