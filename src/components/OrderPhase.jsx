import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, ArrowRight, ShieldAlert, Swords } from "lucide-react"

export function OrderPhase({ missionData, onNext, onBack }) {
  const [orders, setOrders] = useState({
    at: { auftrag: '', mittel: '', ziel: '', weg: '' },
    wt: { auftrag: '', mittel: '', ziel: '', weg: '' },
    st: { auftrag: '', mittel: '', ziel: '', weg: '' },
    ma: { auftrag: '', mittel: '', ziel: '', weg: '' },
    me: { auftrag: '', mittel: '', ziel: '', weg: '' }
  });

  const units = [
    { id: 'at', label: 'Angriffstrupp', color: 'border-red-500', iconBg: 'bg-red-500' },
    { id: 'wt', label: 'Wassertrupp', color: 'border-blue-500', iconBg: 'bg-blue-500' },
    { id: 'st', label: 'Schlauchtrupp', color: 'border-yellow-500', iconBg: 'bg-yellow-500' },
    { id: 'ma', label: 'Maschinist', color: 'border-purple-500', iconBg: 'bg-purple-500' },
    { id: 'me', label: 'Melder', color: 'border-green-500', iconBg: 'bg-green-500' }
  ];

  const updateOrder = (unitId, field, value) => {
    setOrders(prev => ({
      ...prev,
      [unitId]: {
        ...prev[unitId],
        [field]: value
      }
    }));
  };

  const isReady = orders.at.auftrag.trim().length > 0;

  const tactic = missionData?.tactic || "unbekannt";
  const isOffensive = tactic === 'offensive';

  return (
    <div className="w-full max-w-4xl animate-in fade-in slide-in-from-right duration-500 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück
        </Button>
        
        <div className={`px-4 py-2 rounded-lg border flex items-center gap-3 ${isOffensive ? 'bg-red-950/30 border-red-500/50 text-red-400' : 'bg-blue-950/30 border-blue-500/50 text-blue-400'}`}>
          {isOffensive ? <Swords size={18} /> : <ShieldAlert size={18} />}
          <div>
            <span className="text-[10px] uppercase font-bold tracking-widest block opacity-70">Gewählte Taktik</span>
            <span className="font-black uppercase">{isOffensive ? 'Angriff' : 'Verteidigung'}</span>
          </div>
        </div>
      </div>

      <div className="text-right">
        <h2 className="text-xl font-black uppercase italic text-white">Befehlsgebung</h2>
        <p className="text-xs text-slate-400">Einheit - Auftrag (- Mittel - Ziel - Weg)</p>
      </div>

      {/* Liste der Trupps */}
      <div className="space-y-6">
        {units.map((u) => {
          // Check: Ist es Maschinist oder Melder?
          const isSimpleUnit = u.id === 'ma' || u.id === 'me';

          return (
            <Card key={u.id} className={`bg-slate-950 border-slate-800 border-l-4 ${u.color} shadow-lg`}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg font-bold text-white flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${u.iconBg}`} />
                  An den {u.label}...
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Auftrag (Immer sichtbar) */}
                  <div className="md:col-span-2 space-y-1.5">
                    <Label className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Auftrag</Label>
                    <Input 
                      placeholder={isSimpleUnit ? "z.B. Wasserversorgung herstellen..." : "z.B. zur Menschenrettung vor..."}
                      className="bg-slate-900 border-slate-700 focus:border-blue-500 text-white"
                      value={orders[u.id].auftrag}
                      onChange={(e) => updateOrder(u.id, 'auftrag', e.target.value)}
                    />
                  </div>

                  {/* Mittel, Ziel, Weg - NUR anzeigen, wenn es NICHT Maschinist oder Melder ist */}
                  {!isSimpleUnit && (
                    <>
                      {/* Mittel */}
                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Mittel</Label>
                        <Input 
                          placeholder="z.B. 1. Rohr..." 
                          className="bg-slate-900 border-slate-700 focus:border-blue-500 text-white"
                          value={orders[u.id].mittel}
                          onChange={(e) => updateOrder(u.id, 'mittel', e.target.value)}
                        />
                      </div>

                      {/* Ziel */}
                      <div className="space-y-1.5">
                        <Label className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Ziel</Label>
                        <Input 
                          placeholder="z.B. ins 1. OG..." 
                          className="bg-slate-900 border-slate-700 focus:border-blue-500 text-white"
                          value={orders[u.id].ziel}
                          onChange={(e) => updateOrder(u.id, 'ziel', e.target.value)}
                        />
                      </div>

                      {/* Weg */}
                      <div className="md:col-span-2 space-y-1.5">
                        <Label className="text-[10px] uppercase text-slate-500 font-bold tracking-widest">Weg</Label>
                        <Input 
                          placeholder="z.B. über Treppenraum..." 
                          className="bg-slate-900 border-slate-700 focus:border-blue-500 text-white"
                          value={orders[u.id].weg}
                          onChange={(e) => updateOrder(u.id, 'weg', e.target.value)}
                        />
                      </div>
                    </>
                  )}

                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Button 
        onClick={() => onNext(orders)}
        disabled={!isReady}
        className={`w-full h-16 text-lg font-bold transition-all shadow-xl ${isReady ? 'bg-green-600 hover:bg-green-500 shadow-green-900/20' : 'bg-slate-800 text-slate-500'}`}
      >
        {isReady ? (
          <span className="flex items-center gap-2">Befehle erteilt - Zur Lagemeldung <ArrowRight /></span>
        ) : (
          "Mindestens Angriffstrupp befehlen..."
        )}
      </Button>

    </div>
  )
}