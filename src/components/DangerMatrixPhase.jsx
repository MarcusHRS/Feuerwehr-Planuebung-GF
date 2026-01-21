import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowLeft, ArrowRight, AlertTriangle, Check } from "lucide-react"

export function DangerMatrixPhase({ onNext, onBack }) {
  // Wir speichern, welche Gefahren aktiv sind
  const [activeHazards, setActiveHazards] = useState([]);
  const [mainDanger, setMainDanger] = useState("");

  // Die 9 Standard-Gefahren der Feuerwehr
  const hazardsList = [
    { id: "atemgifte", letter: "A", label: "Atemgifte" },
    { id: "angst", letter: "A", label: "Angstreaktion" },
    { id: "ausbreitung", letter: "A", label: "Ausbreitung" },
    { id: "atomar", letter: "A", label: "Atomare Gefahren" },
    { id: "chemisch", letter: "C", label: "Chemische Stoffe" },
    { id: "erkrankung", letter: "E", label: "Erkrankung / Verletzung" },
    { id: "explosion", letter: "E", label: "Explosion" },
    { id: "einsturz", letter: "E", label: "Einsturz" },
    { id: "elektrik", letter: "E", label: "Elektrizität" },
  ];

  // Klick auf eine Kachel: An oder Aus schalten
  const toggleHazard = (id) => {
    if (activeHazards.includes(id)) {
      // Wenn schon da -> entfernen
      setActiveHazards(activeHazards.filter(h => h !== id));
      // Wenn das zufällig die Hauptgefahr war -> Hauptgefahr resetten
      if (mainDanger === id) setMainDanger("");
    } else {
      // Wenn nicht da -> hinzufügen
      setActiveHazards([...activeHazards, id]);
    }
  };

  // Helper um den schönen Namen zu bekommen (z.B. "atemgifte" -> "Atemgifte")
  const getLabel = (id) => hazardsList.find(h => h.id === id)?.label || id;

  const isReady = mainDanger !== "";

  return (
    <div className="w-full max-w-4xl animate-in fade-in slide-in-from-right duration-500 space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück zur Erkundung
        </Button>
        <div className="text-right">
          <h2 className="text-xl font-black uppercase italic text-white">Gefahrenmatrix</h2>
          <p className="text-xs text-slate-400">1. Gefahren erkennen (Klick)</p>
        </div>
      </div>

      {/* Die 3x3 Matrix */}
      <div className="grid grid-cols-3 gap-3 md:gap-4">
        {hazardsList.map((item) => {
          const isActive = activeHazards.includes(item.id);
          const isMain = mainDanger === item.id;

          // Design-Logik:
          let bgClass = "bg-slate-900 border-slate-700 hover:bg-slate-800";
          let textClass = "text-slate-500";
          
          if (isMain) {
            bgClass = "bg-red-900/40 border-red-500 ring-2 ring-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] z-10 scale-105";
            textClass = "text-red-500";
          } else if (isActive) {
            bgClass = "bg-slate-800 border-slate-500";
            textClass = "text-white";
          }

          return (
            <button
              key={item.id}
              onClick={() => toggleHazard(item.id)}
              className={`relative aspect-square md:aspect-video rounded-xl border-2 flex flex-col items-center justify-center transition-all duration-300 ${bgClass}`}
            >
              <span className={`text-4xl font-black ${textClass} mb-1`}>{item.letter}</span>
              <span className="text-[10px] md:text-sm uppercase font-bold tracking-widest text-slate-400">{item.label}</span>
              
              {/* Stempel-Effekt wenn ausgewählt */}
              {isActive && (
                <div className="absolute top-2 right-2 text-green-500 animate-in zoom-in duration-300">
                  <Check size={20} strokeWidth={3} />
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Auswahl der Hauptgefahr (nur sichtbar wenn Gefahren ausgewählt wurden) */}
      {activeHazards.length > 0 && (
        <Card className="bg-slate-900 border-slate-800 animate-in slide-in-from-bottom fade-in duration-500">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              
              <div className="flex items-center gap-4">
                <div className="bg-slate-800 p-3 rounded-full text-red-500">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm uppercase">2. Hauptgefahr bestimmen</h3>
                  <p className="text-xs text-slate-400">Welche Gefahr bedroht den Einsatzerfolg am meisten?</p>
                </div>
              </div>

              <div className="w-full md:w-64">
                <Select value={mainDanger} onValueChange={setMainDanger}>
                  <SelectTrigger className="w-full bg-slate-950 border-slate-700 text-white">
                    <SelectValue placeholder="-- Bitte wählen --" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-slate-700 text-white">
                    {activeHazards.map(id => (
                      <SelectItem key={id} value={id} className="focus:bg-slate-800 focus:text-white cursor-pointer">
                        {getLabel(id)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

            </div>
          </CardContent>
        </Card>
      )}

      {/* Footer Button */}
      <Button 
        onClick={() => onNext(activeHazards, mainDanger)}
        disabled={!isReady}
        className="w-full h-14 text-lg font-bold bg-green-600 hover:bg-green-500 disabled:bg-slate-800 disabled:text-slate-600 shadow-lg shadow-green-900/20 transition-all"
      >
        {isReady ? (
          <span className="flex items-center gap-2">Gefahrenanalyse abgeschlossen <ArrowRight /></span>
        ) : (
          activeHazards.length === 0 ? "Markiere erkannte Gefahren..." : "Wähle die Hauptgefahr..."
        )}
      </Button>

    </div>
  )
}