import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Flame, Upload, Loader2 } from "lucide-react"

export function StartScreen({ onScenarioLoaded }) {
  const [isLoading, setIsLoading] = useState(false);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsLoading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        // Hier passiert die Magie: Wir wandeln den Text zurück in echte Daten
        const json = JSON.parse(e.target.result);
        
        // Wir simulieren kurz Ladezeit für das "Profi-Gefühl"
        setTimeout(() => {
          onScenarioLoaded(json); // Daten an die App zurückgeben
          setIsLoading(false);
        }, 800);
      } catch (err) {
        alert("Fehler: Das ist keine gültige Szenario-Datei!");
        setIsLoading(false);
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-8 animate-in fade-in zoom-in duration-500">
      
      {/* Logo Sektion */}
      <div className="relative">
        <div className="absolute inset-0 bg-red-600 blur-2xl opacity-20 animate-pulse rounded-full"></div>
        <div className="bg-gradient-to-br from-red-600 to-red-800 p-8 rounded-full shadow-2xl relative border-4 border-red-900/50">
          <Flame size={64} className="text-white drop-shadow-md" />
        </div>
      </div>

      <div className="space-y-2">
        <h1 className="text-5xl font-black tracking-tighter uppercase italic bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent">
          Planübung BETA
        </h1>
        <p className="text-slate-400 font-medium">Führungssimulation nach FwDV 100 für Gruppenführer</p>
      </div>

      {/* Der Upload Button - Wir tricksen hier: Das hässliche Input-Feld ist versteckt */}
      <div className="pt-8">
        <label className="group relative cursor-pointer">
          <input 
            type="file" 
            accept=".json" 
            onChange={handleFileUpload}
            className="hidden" 
            disabled={isLoading}
          />
          
          <div className="bg-blue-600 hover:bg-blue-500 text-white transition-all hover:scale-105 active:scale-95 font-bold text-xl py-4 px-12 rounded-xl shadow-lg shadow-blue-900/20 flex items-center gap-3 border border-blue-400/20">
            {isLoading ? (
              <>
                <Loader2 className="animate-spin" />
                <span>Lade Szenario...</span>
              </>
            ) : (
              <>
                <Upload />
                <span>Szenario laden</span>
              </>
            )}
          </div>
          
          <p className="mt-4 text-xs text-slate-600 font-mono group-hover:text-slate-500 transition-colors">
            Unterstützt .json Dateien (v036+)
          </p>
        </label>
      </div>
    </div>
  );
}