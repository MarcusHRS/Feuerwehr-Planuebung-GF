import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Save, Upload, Trash2 } from "lucide-react"
import { useNavigate } from "react-router-dom"

export function ScenarioEditor() {
  const navigate = useNavigate();

  const emptyScenario = {
    meta: { title: "Neues Szenario", author: "", version: "1.0" },
    alarm: { 
        stichwort: "F2", 
        ort: "Musterstadt, Hauptstraße 1", 
        info: "Rauchentwicklung aus Gebäude", 
        em: "HLF 20, DLK 23/12, ELW 1" 
    },
    env: { weather: "Sonnig", temp: "20°C", time: "12:00", day: "Samstag", date: "01.05.", name: "" },
    images: {
        anfahrt: "",      
        sichtkontakt: "", 
        karte: "",        
        lage_frontal: "",
        lage_rechts: "",  
        lage_rueck: "",   
        lage_links: "",   
        lage_innen: "",
    },
    erkundung: {
        frontal: "",
        rundum: "",
        innen: "",
        personen: ""
    },
    loesung: {
        text: ""
    }
  };

  const [scenario, setScenario] = useState(emptyScenario);

  const update = (section, key, value) => {
    setScenario(prev => ({
        ...prev,
        [section]: {
            ...prev[section],
            [key]: value
        }
    }));
  };

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const imported = JSON.parse(event.target.result);
            setScenario({ ...emptyScenario, ...imported });
            alert("Szenario geladen!");
        } catch (err) {
            alert("Fehler: " + err.message);
        }
    };
    reader.readAsText(file);
  };

  const handleDownload = () => {
    const exportScenario = {
        ...scenario,
        images: {
            ...scenario.images,
            lage_frontal: scenario.images.sichtkontakt 
        }
    };

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportScenario, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", (scenario.meta.title || "Szenario") + ".json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 p-4 md:p-8 animate-in fade-in">
      
      {/* Header */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate("/")} className="text-slate-400">
                <ArrowLeft className="mr-2" size={20}/> Menü
            </Button>
            <div>
                <h1 className="text-3xl font-black uppercase italic">Szenario Editor</h1>
                <p className="text-slate-400 text-sm">Erstelle oder bearbeite JSON-Dateien</p>
            </div>
        </div>
        
        <div className="flex gap-2">
            <Button variant="outline" className="border-slate-700 text-slate-300 relative">
                <Upload size={16} className="mr-2" /> Import
                <input type="file" onChange={handleUpload} accept=".json" className="absolute inset-0 opacity-0 cursor-pointer" />
            </Button>
            <Button onClick={handleDownload} className="bg-blue-600 hover:bg-blue-500">
                <Save size={16} className="mr-2" /> JSON Speichern
            </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LINKE SPALTE: DATEN */}
        <div className="lg:col-span-1 space-y-6">
            
            <Card className="bg-slate-900 border-slate-800">
                <CardHeader><CardTitle className="text-purple-400">📋 Meta Daten</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label>Titel</Label>
                        <Input value={scenario.meta.title} onChange={e => update('meta', 'title', e.target.value)} className="bg-slate-950 border-slate-700" />
                    </div>
                    <div className="space-y-1">
                        <Label>Autor</Label>
                        <Input value={scenario.meta.author} onChange={e => update('meta', 'author', e.target.value)} className="bg-slate-950 border-slate-700" />
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
                <CardHeader><CardTitle className="text-red-500">🚨 Alarmierung</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label>Stichwort</Label>
                        <Input value={scenario.alarm.stichwort} onChange={e => update('alarm', 'stichwort', e.target.value)} className="bg-slate-950 border-slate-700" />
                    </div>
                    <div className="space-y-1">
                        <Label>Ort</Label>
                        <Input value={scenario.alarm.ort} onChange={e => update('alarm', 'ort', e.target.value)} className="bg-slate-950 border-slate-700" />
                    </div>
                    <div className="space-y-1">
                        <Label>Meldebild (Info)</Label>
                        <Textarea value={scenario.alarm.info} onChange={e => update('alarm', 'info', e.target.value)} className="bg-slate-950 border-slate-700" />
                    </div>
                    <div className="space-y-1">
                        <Label>Einsatzmittel (EM)</Label>
                        <Input value={scenario.alarm.em} onChange={e => update('alarm', 'em', e.target.value)} className="bg-slate-950 border-slate-700" />
                    </div>
                </CardContent>
            </Card>

            <Card className="bg-slate-900 border-slate-800">
                <CardHeader><CardTitle className="text-cyan-500">🌤 Umwelt</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div><Label>Wetter</Label><Input value={scenario.env.weather} onChange={e => update('env', 'weather', e.target.value)} className="bg-slate-950 border-slate-700" /></div>
                        <div><Label>Temp</Label><Input value={scenario.env.temp} onChange={e => update('env', 'temp', e.target.value)} className="bg-slate-950 border-slate-700" /></div>
                        <div><Label>Zeit</Label><Input value={scenario.env.time} onChange={e => update('env', 'time', e.target.value)} type="time" className="bg-slate-950 border-slate-700" /></div>
                        <div><Label>Datum</Label><Input value={scenario.env.date} onChange={e => update('env', 'date', e.target.value)} className="bg-slate-950 border-slate-700" /></div>
                    </div>
                </CardContent>
            </Card>
        </div>

        {/* RECHTE SPALTE: MEDIEN & ERKUNDUNG */}
        <div className="lg:col-span-2 space-y-6">
            
            {/* 1. HAUPTANSICHTEN (Bleibt oben) */}
            <Card className="bg-slate-900 border-slate-800 border-l-4 border-l-yellow-500">
                <CardHeader><CardTitle className="text-yellow-500">Hauptansichten</CardTitle></CardHeader>
                <CardContent className="space-y-6">
                    <MediaInput 
                        label="🚒 Anfahrt (Optional)" 
                        value={scenario.images.anfahrt} 
                        onChange={v => update('images', 'anfahrt', v)} 
                    />
                    <MediaInput 
                        label="👁 Sichtkontakt (Eintreffen)" 
                        value={scenario.images.sichtkontakt} 
                        onChange={v => update('images', 'sichtkontakt', v)} 
                    />
                    <MediaInput 
                        label="🗺 Lagekarte (Canvas Hintergrund)" 
                        value={scenario.images.karte} 
                        onChange={v => update('images', 'karte', v)} 
                    />
                </CardContent>
            </Card>

            {/* 2. TEXTE (Jetzt hier, vor den Bildern) */}
            <Card className="bg-slate-900 border-slate-800 border-l-4 border-l-green-500">
                <CardHeader><CardTitle className="text-green-500">Erkundungs-Ergebnisse (Texte)</CardTitle></CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div><Label>Frontal</Label><Textarea value={scenario.erkundung.frontal} onChange={e => update('erkundung', 'frontal', e.target.value)} className="bg-slate-950 border-slate-700" /></div>
                    <div><Label>Rundum</Label><Textarea value={scenario.erkundung.rundum} onChange={e => update('erkundung', 'rundum', e.target.value)} className="bg-slate-950 border-slate-700" /></div>
                    <div><Label>Innen</Label><Textarea value={scenario.erkundung.innen} onChange={e => update('erkundung', 'innen', e.target.value)} className="bg-slate-950 border-slate-700" /></div>
                    <div><Label>Personen</Label><Textarea value={scenario.erkundung.personen} onChange={e => update('erkundung', 'personen', e.target.value)} className="bg-slate-950 border-slate-700" /></div>
                </CardContent>
            </Card>

            {/* 3. ERKUNDUNGS-BILDER (Jetzt unten) */}
            <Card className="bg-slate-900 border-slate-800 border-l-4 border-l-blue-500">
                <CardHeader><CardTitle className="text-blue-500">360° Erkundung (Bilder/Videos)</CardTitle></CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <MediaInput label="Linke Seite" value={scenario.images.lage_links} onChange={v => update('images', 'lage_links', v)} />
                    <MediaInput label="Rechte Seite" value={scenario.images.lage_rechts} onChange={v => update('images', 'lage_rechts', v)} />
                    <MediaInput label="Rückseite" value={scenario.images.lage_rueck} onChange={v => update('images', 'lage_rueck', v)} />
                    <MediaInput label="Innenraum" value={scenario.images.lage_innen} onChange={v => update('images', 'lage_innen', v)} />
                </CardContent>
            </Card>

        </div>

      </div>
    </div>
  )
}

// Hilfskomponente (unverändert)
function MediaInput({ label, value, onChange }) {
    const fileInputRef = useRef(null);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        if (file.size > 4 * 1024 * 1024) {
             alert("Achtung: Große Datei! Das JSON wird sehr groß werden.");
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            onChange(reader.result);
        };
        reader.readAsDataURL(file);
    };

    const isVideo = value && (value.startsWith('data:video') || value.endsWith('.mp4'));

    return (
        <div className="space-y-2">
            <Label className="text-xs uppercase text-slate-500 font-bold tracking-widest">{label}</Label>
            
            {!value ? (
                <div 
                    onClick={() => fileInputRef.current.click()}
                    className="border-2 border-dashed border-slate-700 rounded-lg p-6 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-900 hover:border-slate-500 transition-all"
                >
                    <div className="bg-slate-800 p-3 rounded-full mb-2">
                        <Upload size={20} className="text-slate-400" />
                    </div>
                    <span className="text-xs text-slate-400">Klicken zum Auswählen</span>
                </div>
            ) : (
                <div className="relative group rounded-lg overflow-hidden border border-slate-700 bg-black">
                    {isVideo ? (
                        <video src={value} className="h-32 w-full object-contain" controls />
                    ) : (
                        <img src={value} className="h-32 w-full object-contain" alt="Preview" />
                    )}
                    
                    <button 
                        onClick={() => onChange("")}
                        className="absolute top-2 right-2 bg-red-600 p-1.5 rounded-full text-white shadow hover:bg-red-500"
                        title="Medium löschen"
                    >
                        <Trash2 size={14} />
                    </button>
                    
                    <div className="absolute bottom-2 left-2 bg-black/60 px-2 py-1 rounded text-[10px] text-white font-mono">
                        {isVideo ? 'VIDEO' : 'BILD'}
                    </div>
                </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*,video/mp4,video/webm" className="hidden" />
        </div>
    )
}