import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Clock, Cloud, Thermometer, MapPin, AlertTriangle, ArrowRight } from "lucide-react"

export function AlarmPhase({ data, onNext }) {
  // Wir ziehen uns die Daten bequem heraus
  const alarm = data?.alarm || {};
  const env = data?.env || {};

  return (
    <div className="w-full max-w-4xl animate-in slide-in-from-right duration-500 space-y-6">
      
      {/* Oben: Header mit Zurück-Option (bauen wir später) und Phase */}
      <div className="flex justify-between items-center text-slate-500 uppercase text-xs font-bold tracking-widest">
        <span>Szenario: {env.name || "Laufender Einsatz"}</span>
        <span>Phase 1: Alarmierung</span>
      </div>

      {/* Die 3 Info-Kacheln für Wetter/Zeit */}
      <div className="grid grid-cols-3 gap-4">
        {/* Zeit */}
        <Card className="bg-slate-900 border-slate-800 text-white shadow-lg border-b-4 border-b-blue-500">
          <CardContent className="flex flex-col items-center justify-center p-6">
            <div className="flex items-center gap-2 text-blue-400 mb-2">
              <Clock size={20} />
              <span className="text-xs font-bold uppercase">{env.day || "Heute"}, {env.date || "--.--"}</span>
            </div>
            <span className="text-4xl font-mono font-black tracking-tight">{env.time || "00:00"}</span>
            <span className="text-[10px] text-slate-500 uppercase font-bold mt-1">Alarmzeit</span>
          </CardContent>
        </Card>

        {/* Wetter */}
        <Card className="bg-slate-900 border-slate-800 text-white shadow-lg border-b-4 border-b-slate-500">
          <CardContent className="flex flex-col items-center justify-center p-6">
            <Cloud className="text-slate-400 mb-2" size={24} />
            <span className="text-lg font-bold text-center leading-tight">{env.weather || "Keine Daten"}</span>
            <span className="text-[10px] text-slate-500 uppercase font-bold mt-1">Wetterlage</span>
          </CardContent>
        </Card>

        {/* Temperatur */}
        <Card className="bg-slate-900 border-slate-800 text-white shadow-lg border-b-4 border-b-orange-500">
          <CardContent className="flex flex-col items-center justify-center p-6">
            <Thermometer className="text-orange-400 mb-2" size={24} />
            <span className="text-4xl font-black">{env.temp || "--"}</span>
            <span className="text-[10px] text-slate-500 uppercase font-bold mt-1">Temperatur</span>
          </CardContent>
        </Card>
      </div>

      {/* Hauptteil: Die Alarmdepesche */}
      <Card className="bg-white text-slate-900 shadow-2xl overflow-hidden transform rotate-[-1deg] hover:rotate-0 transition-transform duration-500">
        <div className="bg-red-600 text-white text-[10px] font-bold px-4 py-1 flex justify-between items-center">
          <span>DIGITALE ALARMDEPESCHE</span>
          <span>PRIO 1</span>
        </div>
        
        <CardContent className="p-8 space-y-6">
          
          {/* Stichwort & Ort */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Einsatzstichwort</span>
              <div className="text-3xl font-black uppercase text-red-600 leading-none">
                {alarm.stichwort || "Einsatz"}
              </div>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Einsatzort</span>
              <div className="text-xl font-bold flex items-start gap-2">
                <MapPin className="shrink-0 mt-1 text-slate-400" size={18} />
                {alarm.ort || "Musterstadt"}
              </div>
            </div>
          </div>

          <Separator className="bg-slate-200" />

          {/* Info Text */}
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Meldung / Info</span>
            <div className="bg-slate-100 p-4 rounded-lg font-mono text-sm border border-slate-200 flex gap-3">
              <AlertTriangle className="text-orange-500 shrink-0" />
              <p className="uppercase">{alarm.info || "Keine weiteren Informationen."}</p>
            </div>
          </div>

          {/* Einsatzmittel */}
          {alarm.em && (
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Alarmierte Kräfte</span>
              <p className="font-bold text-slate-700">{alarm.em}</p>
            </div>
          )}

        </CardContent>
      </Card>

      {/* Footer Button */}
      <Button 
        onClick={onNext}
        className="w-full h-16 text-lg font-bold uppercase tracking-widest bg-red-600 hover:bg-red-500 shadow-lg shadow-red-900/50 mt-8 rounded-xl flex items-center justify-between px-8 group"
      >
        <span>Einsatz übernehmen</span>
        <ArrowRight className="group-hover:translate-x-1 transition-transform" />
      </Button>

    </div>
  )
}