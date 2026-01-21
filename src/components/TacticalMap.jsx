import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ArrowLeft, ArrowRight, Eraser, Pen, Flame, Droplet, Truck, Trash2, Check } from "lucide-react"

export function TacticalMap({ data, onNext, onBack }) {
  const canvasRef = useRef(null);
  const [currentTool, setCurrentTool] = useState(null); 
  const [elements, setElements] = useState([]); 
  const [mapImage, setMapImage] = useState(null); 

  const images = data?.images || {};
  const mapSrc = images.karte || images.lage1; 

  // Bild laden
  useEffect(() => {
    if (!mapSrc) return;
    const img = new Image();
    img.src = mapSrc;
    img.onload = () => {
      setMapImage(img);
    };
  }, [mapSrc]);

  // Canvas zeichnen
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !mapImage) return;

    const ctx = canvas.getContext("2d");
    canvas.width = 800;
    canvas.height = 600;

    // Alles sauber machen
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Hintergrund
    ctx.drawImage(mapImage, 0, 0, canvas.width, canvas.height);

    // Elemente zeichnen
    elements.forEach(el => {
      if (el.type === 'line') {
        ctx.beginPath();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 5;
        ctx.strokeStyle = '#000000';
        
        if (el.points.length > 0) {
          ctx.moveTo(el.points[0].x, el.points[0].y);
          for (let i = 1; i < el.points.length; i++) {
            ctx.lineTo(el.points[i].x, el.points[i].y);
          }
        }
        ctx.stroke();
      } 
      else if (el.type === 'icon') {
        ctx.beginPath();
        ctx.arc(el.x, el.y, 20, 0, 2 * Math.PI);
        
        if (el.variant === 'fire') {
          ctx.fillStyle = '#ef4444'; 
          ctx.fill();
          ctx.fillStyle = 'white';
          ctx.font = 'bold 20px sans-serif';
          ctx.fillText('F', el.x - 6, el.y + 7);
        } else if (el.variant === 'water') {
          ctx.fillStyle = '#3b82f6'; 
          ctx.fill();
          ctx.fillStyle = 'white';
          ctx.font = 'bold 20px sans-serif';
          ctx.fillText('W', el.x - 8, el.y + 7);
        } else if (el.variant === 'vehicle') {
          ctx.fillStyle = '#f97316'; 
          ctx.fill();
          ctx.fillStyle = 'black';
          ctx.font = 'bold 12px sans-serif';
          ctx.fillText('Fzg', el.x - 10, el.y + 4);
        }
        
        ctx.lineWidth = 2;
        ctx.strokeStyle = 'white';
        ctx.stroke();
      }
    });

  }, [elements, mapImage]);

  // --- HILFSFUNKTIONEN FÜR KOORDINATEN ---
  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    let clientX = e.clientX;
    let clientY = e.clientY;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  // --- HILFSFUNKTION ZUM LÖSCHEN ---
  // Prüft an Position (x,y), ob dort etwas ist und löscht es
  const eraseAt = (x, y) => {
    setElements(prevElements => prevElements.filter(el => {
      // 1. Icons prüfen (einfacher Radius)
      if (el.type === 'icon') {
        const dist = Math.hypot(el.x - x, el.y - y);
        return dist > 30; // Behalten, wenn weiter weg als 30px
      }
      
      // 2. Linien prüfen (Jeden Punkt der Linie checken)
      if (el.type === 'line') {
        // Prüfen, ob IRGENDEIN Punkt der Linie nah am Radierer ist
        const isHit = el.points.some(p => {
          const dist = Math.hypot(p.x - x, p.y - y);
          return dist < 30; // Treffer-Radius
        });
        return !isHit; // Behalten, wenn KEIN Treffer
      }
      
      return true;
    }));
  };

  // --- EVENTS ---

  const handleStart = (e) => {
    if (!currentTool) return;
    if(e.type === 'touchstart') document.body.style.overflow = 'hidden';

    const { x, y } = getCoords(e);

    if (currentTool === 'pen') {
      setElements([...elements, { type: 'line', points: [{ x, y }] }]);
    } else if (currentTool === 'eraser') {
      eraseAt(x, y); // Löschen auslösen
    } else {
      setElements([...elements, { type: 'icon', variant: currentTool, x, y }]);
    }
  };

  const handleMove = (e) => {
    // Nur weitermachen, wenn Maustaste gedrückt oder Touch aktiv
    const isDrawing = e.buttons === 1 || e.type === 'touchmove';
    if (!isDrawing) return;

    const { x, y } = getCoords(e);

    if (currentTool === 'pen') {
      // Linie weiterzeichnen
      setElements(prev => {
        const last = prev[prev.length - 1];
        if (last && last.type === 'line') {
          const newPoints = [...last.points, { x, y }];
          const newLast = { ...last, points: newPoints };
          return [...prev.slice(0, -1), newLast];
        }
        return prev;
      });
    } else if (currentTool === 'eraser') {
      // "Rubbeln": Auch beim Bewegen löschen
      eraseAt(x, y);
    }
  };

  const handleEnd = () => {
    document.body.style.overflow = 'auto';
  };

  // Validierung & Speichern
  const hasFire = elements.some(e => e.variant === 'fire');
  const hasWater = elements.some(e => e.variant === 'water');
  const hasVehicle = elements.some(e => e.variant === 'vehicle');
  const isReady = hasFire && hasWater && hasVehicle;

  const handleSaveAndNext = () => {
    const canvas = canvasRef.current;
    const dataUrl = canvas.toDataURL("image/png");
    onNext(dataUrl);
  };

  // Button Komponente
  const ToolBtn = ({ id, icon: Icon, label, color, isPlaced }) => {
    const isSelected = currentTool === id;
    
    let containerClass = "bg-slate-900 border-slate-700 hover:bg-slate-800"; 
    let iconBgClass = "bg-slate-800 text-slate-400";
    let textClass = "text-slate-500";

    if (isSelected) {
      containerClass = `bg-${color}-900/50 border-${color}-500 scale-105 shadow-lg`;
      iconBgClass = `bg-${color}-500 text-white`;
      textClass = "text-white";
    } else if (isPlaced) {
      containerClass = "bg-green-900/10 border-green-500";
      iconBgClass = `bg-${color}-500/50 text-white`; 
      textClass = "text-green-500"; 
    }

    return (
      <button
        onClick={() => setCurrentTool(id)}
        className={`relative flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all ${containerClass}`}
      >
        <div className={`p-2 rounded-full transition-colors ${iconBgClass}`}>
          <Icon size={20} />
        </div>
        <span className={`text-[10px] font-bold uppercase tracking-widest ${textClass}`}>
          {label}
        </span>
        
        {isPlaced && !isSelected && (
          <div className="absolute top-1 right-1 bg-green-500 text-black rounded-full p-0.5 w-4 h-4 flex items-center justify-center">
            <Check size={10} strokeWidth={4} />
          </div>
        )}
      </button>
    );
  };

  return (
    <div className="w-full max-w-4xl animate-in fade-in space-y-4">
      
      <div className="flex justify-between items-center">
        <Button variant="ghost" onClick={onBack} className="text-slate-400 pl-0 gap-2">
          <ArrowLeft size={16} /> Zurück
        </Button>
        <div className="text-right">
          <h2 className="text-xl font-black uppercase italic text-white">Taktischer Plan</h2>
          <p className="text-xs text-slate-400">Markiere: Feuer, Wasser & Fahrzeug</p>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2 md:gap-4">
        <ToolBtn id="fire" icon={Flame} label="Feuer" color="red" isPlaced={hasFire} />
        <ToolBtn id="water" icon={Droplet} label="Wasser" color="blue" isPlaced={hasWater} />
        <ToolBtn id="vehicle" icon={Truck} label="Fahrzeug" color="orange" isPlaced={hasVehicle} />
        <ToolBtn id="pen" icon={Pen} label="Stift" color="slate" />
        <ToolBtn id="eraser" icon={Eraser} label="Radierer" color="pink" />
      </div>

      <Card className="p-1 bg-slate-800 border-slate-700 overflow-hidden relative touch-none">
        {!mapImage && <div className="absolute inset-0 flex items-center justify-center text-slate-500">Lade Karte...</div>}
        <canvas
          ref={canvasRef}
          className="w-full h-auto bg-white cursor-crosshair rounded-lg block"
          onMouseDown={handleStart}
          onMouseMove={handleMove}
          onMouseUp={handleEnd}
          onMouseLeave={handleEnd}
          onTouchStart={handleStart}
          onTouchMove={handleMove}
          onTouchEnd={handleEnd}
        />
        
        <button 
          onClick={() => setElements([])}
          className="absolute top-4 right-4 bg-red-900/80 text-white p-2 rounded-full hover:bg-red-800 text-xs flex items-center gap-1 border border-red-500/50"
        >
          <Trash2 size={14} /> Alles löschen
        </button>
      </Card>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800">
        <div className="flex gap-4">
          <span className={`text-xs font-bold uppercase flex items-center gap-2 ${hasFire ? 'text-green-500' : 'text-slate-600'}`}>
            <Flame size={14} /> Feuer
          </span>
          <span className={`text-xs font-bold uppercase flex items-center gap-2 ${hasWater ? 'text-green-500' : 'text-slate-600'}`}>
            <Droplet size={14} /> Wasser
          </span>
          <span className={`text-xs font-bold uppercase flex items-center gap-2 ${hasVehicle ? 'text-green-500' : 'text-slate-600'}`}>
            <Truck size={14} /> Fzg
          </span>
        </div>

        <Button 
          onClick={handleSaveAndNext}
          disabled={!isReady}
          className={`w-full md:w-auto font-bold ${!isReady ? 'bg-slate-800 text-slate-500' : 'bg-green-600 hover:bg-green-500'}`}
        >
          {isReady ? "Plan speichern & Weiter" : "Plan unvollständig..."} <ArrowRight className="ml-2" size={16} />
        </Button>
      </div>

    </div>
  )
}