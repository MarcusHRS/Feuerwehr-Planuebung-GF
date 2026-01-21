import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { MediaDisplay } from "@/components/MediaDisplay"
import { ArrowLeft, ArrowRight, Eye, CheckCircle2, RotateCw, Ban } from "lucide-react"

export function ExplorationPhase({ data, onNext, onBack }) {
  const [exploredItems, setExploredItems] = useState([]);
  
  // ÄNDERUNG 1: Startwert ist leer string "", damit am Anfang alles zugeklappt ist
  const [activeTab, setActiveTab] = useState(""); 
  
  const [rundumView, setRundumView] = useState("rueck");

  const erkundung = data?.erkundung || {};
  const images = data?.images || {};
  const videos = data?.videos || {};

  // Helper: Gibt es das Bild überhaupt?
  const hasImage = (key) => !!images[key] && images[key].length > 0;

  // ÄNDERUNG: Wenn man auf "Rundum" klickt, prüfen wir, welches Bild wir zuerst zeigen
  // Falls "Hinten" fehlt, probieren wir Links oder Rechts.
  useEffect(() => {
    if (activeTab === 'rundum') {
      if (hasImage('lage_rueck')) setRundumView('rueck');
      else if (hasImage('lage_links')) setRundumView('links');
      else if (hasImage('lage_rechts')) setRundumView('rechts');
      else setRundumView('rueck'); // Fallback, auch wenn leer
    }
  }, [activeTab]);

  // --- LOGIK: WELCHES BILD ZEIGEN WIR? ---
  const getCurrentImage = () => {
    switch (activeTab) {
      case "innen":
        return videos.lage_innen_video || images.lage_innen || images.sichtkontakt;
      
      case "rundum":
        if (rundumView === 'links' && hasImage('lage_links')) return images.lage_links;
        if (rundumView === 'rechts' && hasImage('lage_rechts')) return images.lage_rechts;
        if (rundumView === 'rueck' && hasImage('lage_rueck')) return images.lage_rueck;
        // Fallback wenn ausgewähltes Bild fehlt: Frontal
        return images.sichtkontakt;
      
      case "personen":
        return images.sichtkontakt;

      case "frontal":
      default:
        // Standard: Frontal
        return videos.lage1_video || images.sichtkontakt || images.lage_frontal;
    }
  };

  const currentSrc = getCurrentImage();

  const phases = [
    { id: "frontal", title: "1. Frontalansicht", text: erkundung.frontal || "Keine Informationen verfügbar." },
    { id: "rundum", title: "2. Rundumansicht", text: erkundung.rundum || "Keine Informationen verfügbar." },
    { id: "innen", title: "3. Innenansicht", text: erkundung.innen || "Keine Informationen verfügbar." },
    { id: "personen", title: "4. Personen / Befragung", text: erkundung.personen || "Keine Informationen verfügbar." }
  ];

  const handleItemChange = (value) => {
    if (value) {
      setActiveTab(value);
      if (!exploredItems.includes(value)) {
        setExploredItems([...exploredItems, value]);
      }
    } else {
      // Wenn alles zugeklappt wird
      setActiveTab("");
    }
  };

  const isComplete = exploredItems.length === 4;

  return (
    <div className="w-full max-w-6xl animate-in fade-in slide-in-from-right duration-500 grid grid-cols-1 lg:grid-cols-2 gap-8">
      
      {/* LINKE SEITE: BILD / VIDEO */}
      <div className="space-y-4">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 hover:text-white pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück zum Plan
        </Button>
        
        <div className="relative">
            <MediaDisplay 
              src={currentSrc} 
              label={
                activeTab === 'rundum' 
                  ? `Rundum: ${rundumView === 'rueck' ? 'Rückseite' : rundumView === 'links' ? 'Linke Seite' : 'Rechte Seite'}` 
                  : (activeTab === 'innen' ? 'Innenraum' : (activeTab === 'frontal' ? 'Frontalansicht' : 'Lage auf Sicht'))
              } 
            />
            
            {/* ÄNDERUNG 2: Buttons nur aktiv wenn Bild da ist */}
            {activeTab === 'rundum' && (
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 bg-black/80 p-2 rounded-full border border-slate-700 backdrop-blur-sm">
                
                {/* LINKS */}
                <button 
                  onClick={() => hasImage('lage_links') && setRundumView('links')}
                  disabled={!hasImage('lage_links')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1
                    ${rundumView === 'links' ? 'bg-blue-600 text-white shadow-lg' : ''}
                    ${!hasImage('lage_links') ? 'opacity-30 cursor-not-allowed text-slate-500' : 'text-slate-300 hover:text-white hover:bg-slate-700'}
                  `}
                >
                  {!hasImage('lage_links') && <Ban size={10} />} Links
                </button>

                {/* HINTEN */}
                <button 
                  onClick={() => hasImage('lage_rueck') && setRundumView('rueck')}
                  disabled={!hasImage('lage_rueck')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1
                    ${rundumView === 'rueck' ? 'bg-blue-600 text-white shadow-lg' : ''}
                    ${!hasImage('lage_rueck') ? 'opacity-30 cursor-not-allowed text-slate-500' : 'text-slate-300 hover:text-white hover:bg-slate-700'}
                  `}
                >
                  {!hasImage('lage_rueck') && <Ban size={10} />} Hinten
                </button>

                {/* RECHTS */}
                <button 
                  onClick={() => hasImage('lage_rechts') && setRundumView('rechts')}
                  disabled={!hasImage('lage_rechts')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all flex items-center gap-1
                    ${rundumView === 'rechts' ? 'bg-blue-600 text-white shadow-lg' : ''}
                    ${!hasImage('lage_rechts') ? 'opacity-30 cursor-not-allowed text-slate-500' : 'text-slate-300 hover:text-white hover:bg-slate-700'}
                  `}
                >
                  {!hasImage('lage_rechts') && <Ban size={10} />} Rechts
                </button>

              </div>
            )}
        </div>

        {/* Fortschritt */}
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
          <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Fortschritt</span>
          <div className="flex gap-1">
            {phases.map(p => (
              <div 
                key={p.id} 
                className={`w-8 h-2 rounded-full transition-colors ${exploredItems.includes(p.id) ? 'bg-green-500' : 'bg-slate-700'}`} 
              />
            ))}
          </div>
        </div>
      </div>

      {/* RECHTE SEITE */}
      <Card className="bg-slate-950 border-slate-800 text-white shadow-2xl h-fit">
        <CardHeader>
          <CardTitle className="text-2xl font-black uppercase italic flex items-center gap-3">
            <span className="bg-slate-800 p-2 rounded-lg">Phase 5</span>
            4-Phasen Erkundung
          </CardTitle>
          <p className="text-xs text-slate-400 mt-2">
            Öffne die Bereiche, um Bilder und Informationen zu sehen.
          </p>
        </CardHeader>
        
        <CardContent>
          <Accordion type="single" collapsible onValueChange={handleItemChange} value={activeTab}>
            {phases.map((phase) => {
              const isExplored = exploredItems.includes(phase.id);
              const isActive = activeTab === phase.id;
              
              return (
                <AccordionItem key={phase.id} value={phase.id} className="border-slate-800">
                  <AccordionTrigger className={`hover:no-underline px-3 rounded transition-colors ${isActive ? 'bg-slate-900' : 'hover:bg-slate-900/50'}`}>
                    <div className="flex items-center gap-3 text-left">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${isExplored ? 'bg-green-500/20 border-green-500 text-green-500' : 'border-slate-600 text-slate-600'}`}>
                        {isExplored ? <CheckCircle2 size={14} /> : <Eye size={14} />}
                      </div>
                      <span className={isActive ? "text-blue-400 font-bold" : (isExplored ? "text-slate-400" : "text-white font-bold")}>
                        {phase.title}
                      </span>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-3 pt-4 pb-6">
                    
                    {phase.id === 'innen' && hasImage('lage_innen') && (
                       <div className="mb-4 text-xs text-blue-400 flex items-center gap-2 animate-pulse">
                          <Eye size={12} /> Bildanzeige hat gewechselt: Innenraum
                       </div>
                    )}
                    {phase.id === 'rundum' && (
                       <div className="mb-4 text-xs text-blue-400 flex items-center gap-2">
                          <RotateCw size={12} /> Tipp: Wähle die Perspektive unter dem Bild.
                       </div>
                    )}

                    <div className="bg-slate-900 p-4 rounded-lg border-l-4 border-blue-500 text-slate-300 italic text-sm leading-relaxed">
                      "{phase.text}"
                    </div>
                  </AccordionContent>
                </AccordionItem>
              )
            })}
          </Accordion>

          <Button 
            onClick={onNext}
            disabled={!isComplete}
            className={`w-full h-14 text-lg font-bold mt-8 transition-all shadow-lg ${isComplete ? 'bg-green-600 hover:bg-green-500 shadow-green-900/20' : 'bg-slate-800 text-slate-600'}`}
          >
            {isComplete ? (
              <span className="flex items-center gap-2">Erkundung abgeschlossen <ArrowRight /></span>
            ) : (
              "Alle Bereiche erkunden..."
            )}
          </Button>

        </CardContent>
      </Card>
    </div>
  )
}