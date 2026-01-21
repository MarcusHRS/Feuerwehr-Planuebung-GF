import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, ArrowRight, Mic, Square, Trash2, Radio, Info, Keyboard } from "lucide-react"

export function ReportPhase({ onNext, onBack }) {
  const [mode, setMode] = useState("text"); // 'text' oder 'voice'
  
  // Text-Daten
  const [report, setReport] = useState({
    m: "", e: "", l: "", d: "", en: "", n: ""
  });

  // Audio-Daten
  const [isRecording, setIsRecording] = useState(false);
  const [audioUrl, setAudioUrl] = useState(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // --- AUDIO LOGIK ---
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorderRef.current.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/wav' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
      };

      mediaRecorderRef.current.start();
      setIsRecording(true);
    } catch (err) {
      alert("Mikrofon-Zugriff verweigert oder nicht verfügbar.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const deleteRecording = () => {
    setAudioUrl(null);
  };

  const updateReport = (field, value) => {
    setReport(prev => ({ ...prev, [field]: value }));
  };

  const isTextReady = Object.values(report).every(val => val.trim().length > 0);
  const isAudioReady = audioUrl !== null;
  
  // Je nach Modus prüfen wir, ob wir fertig sind
  const isReady = mode === 'text' ? isTextReady : isAudioReady;

  return (
    <div className="w-full max-w-4xl animate-in fade-in slide-in-from-right duration-500 space-y-6">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück
        </Button>
        <div className="text-right">
          <h2 className="text-xl font-black uppercase italic text-white">Lagemeldung</h2>
          <p className="text-xs text-slate-400">Rückmeldung an Leitstelle</p>
        </div>
      </div>

      {/* HINWEIS: ENTWEDER / ODER */}
      <div className="bg-blue-950/40 border border-blue-500/30 p-4 rounded-xl flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div className="flex items-center gap-3">
          <Info className="text-blue-400 shrink-0" />
          <div>
            <span className="text-blue-400 font-bold uppercase text-xs tracking-widest block">Wähle deinen Weg</span>
            <p className="text-slate-300 text-sm">Entscheide dich: Entweder tippen (Text) <span className="text-white font-bold underline">ODER</span> sprechen (Funk).</p>
          </div>
        </div>
      </div>

      <Tabs defaultValue="text" onValueChange={setMode} className="w-full">
        <TabsList className="grid w-full grid-cols-2 bg-slate-900 p-1 h-14">
          <TabsTrigger value="text" className="data-[state=active]:bg-slate-700 h-full gap-2">
            <Keyboard size={18} /> Texteingabe
          </TabsTrigger>
          <TabsTrigger value="voice" className="data-[state=active]:bg-red-900/50 data-[state=active]:text-red-200 h-full gap-2">
            <Mic size={18} /> Funkspruch
          </TabsTrigger>
        </TabsList>

        {/* --- TAB 1: TEXT --- */}
        <TabsContent value="text" className="mt-6">
          <Card className="bg-slate-950 border-slate-800 shadow-2xl">
            <CardContent className="space-y-4 pt-6">
              <div className="grid gap-4">
                <div className="space-y-1">
                  <Label className="text-blue-400 text-xs font-bold uppercase">M - Meldender</Label>
                  <Input placeholder="Wer ruft?" className="bg-slate-900 border-slate-700 text-white" value={report.m} onChange={e => updateReport('m', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-blue-400 text-xs font-bold uppercase">E - Einsatzstelle</Label>
                  <Input placeholder="Wo sind wir?" className="bg-slate-900 border-slate-700 text-white" value={report.e} onChange={e => updateReport('e', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-blue-400 text-xs font-bold uppercase">L - Lage</Label>
                  <Textarea placeholder="Was sehe ich? (Kurzfassung)" className="bg-slate-900 border-slate-700 text-white min-h-[80px]" value={report.l} onChange={e => updateReport('l', e.target.value)} />
                </div>
                <div className="space-y-1">
                  <Label className="text-blue-400 text-xs font-bold uppercase">D - Durchgeführte Maßnahmen</Label>
                  <Textarea placeholder="Was tun wir bereits?" className="bg-slate-900 border-slate-700 text-white min-h-[60px]" value={report.d} onChange={e => updateReport('d', e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Label className="text-blue-400 text-xs font-bold uppercase">E - Eingesetzte Kräfte</Label>
                    <Input placeholder="Wer ist im Einsatz?" className="bg-slate-900 border-slate-700 text-white" value={report.en} onChange={e => updateReport('en', e.target.value)} />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-blue-400 text-xs font-bold uppercase">N - Nachforderung</Label>
                    <Input placeholder="Was brauche ich noch?" className="bg-slate-900 border-slate-700 text-white" value={report.n} onChange={e => updateReport('n', e.target.value)} />
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* --- TAB 2: SPRACHE (Jetzt mit richtigem Custom Button) --- */}
        <TabsContent value="voice" className="mt-6">
          <Card className="bg-slate-950 border-slate-800 min-h-[450px] flex flex-col justify-center shadow-2xl relative overflow-hidden">
            
            {/* Hintergrund Deko */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black opacity-50 pointer-events-none"></div>

            <CardContent className="flex flex-col items-center justify-center space-y-10 py-8 relative z-10">
              
              {!audioUrl ? (
                <>
                  <div className="text-center space-y-2">
                    <h3 className="text-white font-bold text-xl uppercase tracking-widest">Funkgerät bereit</h3>
                    <p className="text-slate-400 text-sm">Halte dich kurz und präzise.</p>
                  </div>

                  {/* DER RIESIGE CUSTOM BUTTON (Kein Shadcn Button mehr) */}
                  <div 
                    className="relative group cursor-pointer" 
                    onClick={isRecording ? stopRecording : startRecording}
                  >
                    
                    {/* Pulsierender Ring (nur bei Aufnahme) */}
                    {isRecording && (
                      <>
                        <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-60 duration-1000"></div>
                        <div className="absolute -inset-4 bg-red-500/30 rounded-full animate-pulse"></div>
                      </>
                    )}
                    
                    {/* Der Button Körper */}
                    <div className={`
                      relative w-48 h-48 rounded-full flex flex-col items-center justify-center 
                      transition-all duration-300 shadow-[0_0_50px_rgba(0,0,0,0.5)] border-8
                      ${isRecording 
                        ? 'bg-red-600 border-red-800 scale-105 shadow-red-900/50' 
                        : 'bg-slate-800 border-slate-700 hover:border-slate-500 hover:bg-slate-700 hover:scale-105 active:scale-95'}
                    `}>
                      {isRecording ? (
                        <>
                          <Square size={56} className="text-white fill-current mb-3 drop-shadow-md" />
                          <span className="text-sm font-black uppercase tracking-widest text-white animate-pulse">Aufnahme...</span>
                        </>
                      ) : (
                        <>
                          <Mic size={64} className="text-slate-400 mb-3 group-hover:text-white transition-colors drop-shadow-md" />
                          <span className="text-xs font-black uppercase tracking-widest text-slate-500 group-hover:text-white">Drücken</span>
                        </>
                      )}
                    </div>
                  </div>

                </>
              ) : (
                // WIEDERGABE STATUS
                <div className="w-full max-w-md space-y-8 text-center animate-in zoom-in slide-in-from-bottom duration-500">
                  <div className="bg-green-950/30 border border-green-500/30 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
                    <h3 className="text-green-400 font-bold mb-6 flex items-center justify-center gap-3 text-xl uppercase tracking-wider">
                      <Radio size={24} className="animate-pulse" /> Funkspruch erfasst
                    </h3>
                    
                    {/* Custom Audio Player Styling (Browser Default Player aber breit) */}
                    <div className="bg-slate-900/50 p-2 rounded-lg">
                      <audio src={audioUrl} controls className="w-full h-10 accent-green-500" />
                    </div>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    onClick={deleteRecording} 
                    className="border-red-900/30 bg-red-950/10 text-red-500 hover:bg-red-950 hover:text-red-400 hover:border-red-500/50 w-full h-12 uppercase font-bold tracking-widest"
                  >
                    <Trash2 size={18} className="mr-2" /> Neu aufnehmen
                  </Button>
                </div>
              )}

            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* FOOTER BUTTON - Passt sich dem Modus an */}
      <Button 
        onClick={() => onNext({ mode, text: report, audio: audioUrl })}
        disabled={!isReady}
        className={`w-full h-20 text-xl font-black uppercase tracking-widest transition-all shadow-2xl mt-4 rounded-xl ${
          isReady 
            ? 'bg-gradient-to-r from-green-600 to-green-500 hover:from-green-500 hover:to-green-400 shadow-green-900/30 transform hover:-translate-y-1' 
            : 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
        }`}
      >
        {isReady ? (
          <span className="flex items-center gap-3">
            <Radio className="animate-pulse" /> Meldung absetzen & Übung beenden <ArrowRight />
          </span>
        ) : (
          mode === 'text' ? "M-E-L-D-E-N ausfüllen..." : "Funkspruch aufnehmen..."
        )}
      </Button>

    </div>
  )
}