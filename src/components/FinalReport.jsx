import { Button } from "@/components/ui/button"
import { Printer, RotateCcw, Map, Radio, Clock, Cloud, MapPin, Thermometer, Info } from "lucide-react"

export function FinalReport({ scenarioData, missionData, onRestart }) {
  
  const handlePrint = () => {
    window.print();
  };

  const report = missionData.report || {};
  const env = scenarioData?.env || {};
  const alarm = scenarioData?.alarm || {};
  const erkundung = scenarioData?.erkundung || {};

  return (
    <div className="w-full max-w-5xl animate-in zoom-in duration-500 space-y-8 pb-12">
      
      {/* HEADER BUTTONS (Nicht sichtbar beim Drucken) */}
      <div className="flex justify-between items-center print:hidden">
        <h2 className="text-2xl font-black uppercase italic text-white">Einsatzbericht</h2>
        <div className="flex gap-2">
          <Button variant="outline" onClick={onRestart} className="border-slate-700 text-slate-400 hover:text-white">
            <RotateCcw size={16} className="mr-2" /> Neustart
          </Button>
          <Button onClick={handlePrint} className="bg-blue-600 hover:bg-blue-500">
            <Printer size={16} className="mr-2" /> Protokoll drucken
          </Button>
        </div>
      </div>

      {/* DAS DOKUMENT */}
      <div className="bg-white text-slate-900 rounded-xl shadow-2xl overflow-hidden print:shadow-none print:rounded-none">
        
        {/* 1. ALARMIERUNG & KOPFZEILE */}
        <div className="bg-slate-100 border-b-4 border-red-600 p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-4xl font-black uppercase tracking-tight text-slate-900">Einsatzbericht</h1>
              <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Digitale Planübung FwDV 100</p>
            </div>
            <div className="text-right">
              <div className="bg-red-600 text-white px-4 py-2 rounded font-black text-2xl uppercase shadow-lg inline-block">
                {alarm.stichwort || "EINSATZ"}
              </div>
            </div>
          </div>

          {/* Grid für Alarm-Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
            <div className="flex items-center gap-3">
              <Clock className="text-slate-400" />
              <div>
                <span className="block font-bold text-slate-700">Zeitpunkt</span>
                <span>{env.time} Uhr ({env.day})</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Cloud className="text-slate-400" />
              <div>
                <span className="block font-bold text-slate-700">Wetter</span>
                <span>{env.weather}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Thermometer className="text-slate-400" />
              <div>
                <span className="block font-bold text-slate-700">Temperatur</span>
                <span>{env.temp}</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-slate-400" />
              <div>
                <span className="block font-bold text-slate-700">Ort</span>
                <span>{alarm.ort}</span>
              </div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t border-slate-200 flex gap-3 text-slate-600 bg-white p-4 rounded border border-slate-200">
             <Info className="shrink-0 text-blue-500" />
             <p className="italic font-mono text-sm">{alarm.info || "Keine weiteren Informationen."}</p>
          </div>
        </div>

        <div className="p-8 space-y-10">

          {/* 2. LAGEKARTE (SKIZZE) */}
          <section className="break-inside-avoid">
            <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest border-b-2 border-slate-900 pb-2 mb-4 flex items-center gap-2">
              <Map size={18} /> Taktische Lagekarte
            </h3>
            {missionData.drawnMap ? (
              <div className="border-2 border-slate-900 rounded-lg overflow-hidden bg-slate-50">
                <img src={missionData.drawnMap} alt="Taktische Zeichnung" className="w-full h-auto object-contain max-h-[500px]" />
              </div>
            ) : (
              <p className="text-slate-400 italic">Keine Skizze angefertigt.</p>
            )}
          </section>

          {/* 3. ERKUNDUNG & NOTIZEN (Zweigeteilt) */}
          <section>
            <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest border-b-2 border-slate-900 pb-2 mb-4">
              Lagefeststellung & Erkundung
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Links: Deine Notizen */}
              <div className="space-y-4">
                <h4 className="font-bold text-blue-600 uppercase text-xs">Eigene Wahrnehmung (Notizen)</h4>
                <div className="bg-slate-50 p-4 rounded border border-slate-200 space-y-3 text-sm">
                  <div>
                    <span className="font-bold block text-slate-700">Auf der Anfahrt:</span>
                    <p className="italic text-slate-600">{missionData.notesAnfahrt || "-"}</p>
                  </div>
                  <div>
                    <span className="font-bold block text-slate-700">Beim Eintreffen (Sicht):</span>
                    <p className="italic text-slate-600">{missionData.notesSicht || "-"}</p>
                  </div>
                  <div>
                    <span className="font-bold block text-slate-700">Kalte Lage (Gebäude):</span>
                    <p className="italic text-slate-600">{missionData.notesKalteLage || "-"}</p>
                  </div>
                </div>
              </div>

              {/* Rechts: Die 4 Phasen Infos */}
              <div className="space-y-4">
                <h4 className="font-bold text-green-600 uppercase text-xs">Erkundungs-Ergebnisse (4 Phasen)</h4>
                <ul className="text-sm space-y-2 border-l-2 border-green-200 pl-4">
                  <li className="pb-2">
                    <span className="font-bold text-slate-900 block">1. Frontal:</span>
                    <span className="text-slate-600">{erkundung.frontal || "Keine Info"}</span>
                  </li>
                  <li className="pb-2">
                    <span className="font-bold text-slate-900 block">2. Rundum/Seite:</span>
                    <span className="text-slate-600">{erkundung.rundum || "Keine Info"}</span>
                  </li>
                  <li className="pb-2">
                    <span className="font-bold text-slate-900 block">3. Innenraum:</span>
                    <span className="text-slate-600">{erkundung.innen || "Keine Info"}</span>
                  </li>
                  <li>
                    <span className="font-bold text-slate-900 block">4. Personen/Befragung:</span>
                    <span className="text-slate-600">{erkundung.personen || "Keine Info"}</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 4. BEFEHLSGEBUNG */}
          <section className="break-inside-avoid">
            <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest border-b-2 border-slate-900 pb-2 mb-4">
              Entschluss & Befehle
            </h3>
            
            {/* Entscheidung kurz zusammengefasst */}
            <div className="mb-4 flex gap-4 text-sm">
               <div className="bg-slate-100 px-3 py-1 rounded border border-slate-300">
                  <span className="font-bold text-slate-500 mr-2">Taktik:</span> 
                  <span className="font-black uppercase">{missionData.tactic === 'offensive' ? 'Angriff' : 'Verteidigung'}</span>
               </div>
               <div className="bg-slate-100 px-3 py-1 rounded border border-slate-300">
                  <span className="font-bold text-slate-500 mr-2">Hauptgefahr:</span> 
                  <span className="font-black uppercase text-red-600">{missionData.mainDanger || "-"}</span>
               </div>
            </div>

            {missionData.orders ? (
              <div className="overflow-hidden rounded border border-slate-300">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-800 text-white font-bold uppercase text-xs">
                    <tr>
                      <th className="p-3 w-1/6">Einheit</th>
                      <th className="p-3 w-1/3">Auftrag</th>
                      <th className="p-3">Mittel</th>
                      <th className="p-3">Ziel</th>
                      <th className="p-3">Weg</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    <tr className="bg-white">
                      <td className="p-3 font-bold border-l-4 border-red-500">Angriffstrupp</td>
                      <td className="p-3 font-medium">{missionData.orders.at.auftrag}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.at.mittel}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.at.ziel}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.at.weg}</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="p-3 font-bold border-l-4 border-blue-500">Wassertrupp</td>
                      <td className="p-3 font-medium">{missionData.orders.wt.auftrag}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.wt.mittel}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.wt.ziel}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.wt.weg}</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-3 font-bold border-l-4 border-yellow-500">Schlauchtrupp</td>
                      <td className="p-3 font-medium">{missionData.orders.st.auftrag}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.st.mittel}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.st.ziel}</td>
                      <td className="p-3 text-slate-500">{missionData.orders.st.weg}</td>
                    </tr>
                    <tr className="bg-slate-50">
                      <td className="p-3 font-bold border-l-4 border-purple-500">Maschinist</td>
                      <td className="p-3 text-slate-700 italic" colSpan="4">{missionData.orders.ma.auftrag}</td>
                    </tr>
                    <tr className="bg-white">
                      <td className="p-3 font-bold border-l-4 border-green-500">Melder</td>
                      <td className="p-3 text-slate-700 italic" colSpan="4">{missionData.orders.me.auftrag}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-slate-400 italic">Keine Befehle erteilt.</p>
            )}
          </section>

          {/* 5. LAGEMELDUNG */}
          <section className="break-inside-avoid">
            <h3 className="text-sm font-black uppercase text-slate-900 tracking-widest border-b-2 border-slate-900 pb-2 mb-4 flex items-center gap-2">
              <Radio size={18} /> Lagemeldung
            </h3>
            
            {report.mode === 'voice' && report.audio ? (
              <div className="bg-slate-100 p-6 rounded-lg flex items-center gap-6 border border-slate-200">
                 <div className="bg-red-600 text-white p-4 rounded-full shadow-md">
                    <Radio size={32} />
                 </div>
                 <div className="flex-1">
                    <span className="font-bold text-slate-900 block mb-2 uppercase text-xs tracking-wider">Gespeicherter Funkspruch</span>
                    <audio src={report.audio} controls className="w-full h-10 accent-red-600" />
                 </div>
              </div>
            ) : (
              <div className="bg-white border-2 border-slate-200 rounded-lg p-0 overflow-hidden">
                <div className="bg-slate-100 p-2 border-b border-slate-200 font-bold text-slate-500 text-xs uppercase text-center">Schema M-E-L-D-E-N</div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200">
                    <div className="bg-white p-3"><span className="text-red-600 font-bold text-xs block">Meldender</span> {report.text?.m}</div>
                    <div className="bg-white p-3"><span className="text-red-600 font-bold text-xs block">Einsatzstelle</span> {report.text?.e}</div>
                    <div className="bg-white p-3 col-span-1 md:col-span-2"><span className="text-red-600 font-bold text-xs block">Lage</span> {report.text?.l}</div>
                    <div className="bg-white p-3 col-span-1 md:col-span-2"><span className="text-red-600 font-bold text-xs block">Durchgeführte Maßnahmen</span> {report.text?.d}</div>
                    <div className="bg-white p-3"><span className="text-red-600 font-bold text-xs block">Eingesetzte Kräfte</span> {report.text?.en}</div>
                    <div className="bg-white p-3"><span className="text-red-600 font-bold text-xs block">Nachforderung</span> {report.text?.n}</div>
                </div>
              </div>
            )}
          </section>

        </div>
        
        {/* Footer */}
        <div className="bg-slate-900 text-slate-400 p-4 text-center text-xs print:text-black print:bg-white print:border-t">
          Ausbildungsnachweis | Erstellt mit Planübung 2.0
        </div>

      </div>
    </div>
  )
}