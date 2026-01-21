import { Image, Video, FileWarning } from "lucide-react"

export function MediaDisplay({ src, label }) {
  // Wenn gar keine Datei da ist:
  if (!src) {
    return (
      <div className="w-full aspect-square bg-slate-900 border-4 border-slate-800 rounded-xl flex flex-col items-center justify-center text-slate-600">
        <FileWarning size={48} className="mb-4 opacity-50" />
        <span className="text-xs uppercase font-bold tracking-widest">Kein Medium vorhanden</span>
      </div>
    );
  }

  // Wir prüfen grob, ob es ein Video ist (anhand des Dateinamens im Base64 Header)
  const isVideo = src.includes("data:video") || src.endsWith(".mp4");

  return (
    <div className="relative w-full aspect-square bg-black border-4 border-slate-800 rounded-xl overflow-hidden shadow-2xl group">
      
      {/* Das eigentliche Medium */}
      {isVideo ? (
        <video 
          src={src} 
          autoPlay 
          loop 
          muted 
          playsInline 
          className="w-full h-full object-cover"
        />
      ) : (
        <img 
          src={src} 
          alt="Szenario" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
        />
      )}

      {/* Das rote "LIVE" Badge oben links */}
      <div className="absolute top-4 left-4 bg-red-600/90 backdrop-blur text-white text-[10px] font-bold px-3 py-1 rounded shadow-lg flex items-center gap-2">
        {isVideo ? <Video size={12} /> : <Image size={12} />}
        <span>{isVideo ? "LIVE-VIDEO" : "LIVE-BILD"}</span>
      </div>

      {/* Der Text unten rechts (z.B. "Frontalansicht") */}
      {label && (
        <div className="absolute bottom-4 right-4 bg-black/70 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded border border-white/10">
          {label}
        </div>
      )}
    </div>
  )
}