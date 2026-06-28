import { useState } from "react";
import { Phone, Video, Loader2, Delete } from "lucide-react";
import { apiPost } from "@/lib/api";
import { toast } from "sonner";
import { DeviceSelector } from "@/components/form/DeviceSelector";

const DIALPAD_KEYS = [
  { key: "1", sub: "" },
  { key: "2", sub: "ABC" },
  { key: "3", sub: "DEF" },
  { key: "4", sub: "GHI" },
  { key: "5", sub: "JKL" },
  { key: "6", sub: "MNO" },
  { key: "7", sub: "PQRS" },
  { key: "8", sub: "TUV" },
  { key: "9", sub: "WXYZ" },
  { key: "*", sub: "" },
  { key: "0", sub: "+" },
  { key: "#", sub: "" },
];

export const Dialer = ({ sid }: { sid: string }) => {
  const [val, setVal] = useState("");
  const [loading, setLoading] = useState(false);

  const start = async (video: boolean) => {
    const num = val.replace(/\D/g, "");
    if (!num) return toast.error("Por favor digite o número primeiro.");
    setLoading(true);
    try {
      await apiPost(`/api/sessions/${sid}/calls`, { phone: num, video });
      setVal("");
    } catch (err: any) {
      toast.error(err.message || "Falha ao iniciar chamada");
    } finally {
        setLoading(false);
    }
  };

  const handleKeyPress = (k: string) => {
    setVal((prev) => prev + k);
  };

  const handleBackspace = () => {
    setVal((prev) => prev.slice(0, -1));
  };

  return (
    <div className="rounded-[24px] border border-border/30 bg-card/20 backdrop-blur-3xl p-6 sm:p-8 shadow-[0_8px_32px_rgba(0,0,0,0.1)] mb-8 max-w-md mx-auto">
      <div className="flex flex-col gap-6 items-center">
        
        {/* Device selects area */}
        <div className="w-full bg-background/30 p-2.5 rounded-[16px] border border-border/40">
           <DeviceSelector />
        </div>

        {/* Display / Input Screen */}
        <div className="w-full relative">
          <input
            type="text"
            className="w-full h-16 bg-background/80 border border-border/60 rounded-[18px] px-6 pr-14 text-center font-mono text-2xl tracking-widest text-foreground focus:ring-2 focus:ring-primary/30 outline-none transition-shadow placeholder:text-muted-foreground/30 shadow-inner"
            placeholder="5511999…"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && start(false)}
          />
          {val && (
            <button 
              onClick={handleBackspace}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-muted-foreground hover:text-rose-500 hover:bg-rose-500/10 rounded-xl transition-colors"
            >
              <Delete className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Numpad Dialpad */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full px-2 sm:px-6">
          {DIALPAD_KEYS.map((bt) => (
            <button
              key={bt.key}
              onClick={() => handleKeyPress(bt.key)}
              className="group flex flex-col items-center justify-center aspect-[5/4] rounded-2xl bg-card border border-border/50 shadow-[0_4px_12px_rgba(0,0,0,0.05)] hover:bg-muted/80 hover:border-border transition-all active:scale-95"
            >
              <span className="text-2xl font-semibold text-foreground group-hover:text-primary transition-colors">{bt.key}</span>
              <span className="text-[9px] font-bold text-muted-foreground/60 h-3 uppercase tracking-widest">{bt.sub}</span>
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="w-full flex gap-3 px-2 sm:px-6 pt-2">
          <button
            onClick={() => start(false)}
            disabled={loading || !val}
            className="flex-1 h-14 flex items-center justify-center gap-2 rounded-2xl bg-emerald-500/10 text-emerald-500 font-bold border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-[0_4px_16px_rgba(16,185,129,0.1)] active:scale-95 disabled:opacity-50 disabled:active:scale-100"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Phone className="h-6 w-6" fill="currentColor" />}
            <span className="text-lg">Ligar</span>
          </button>
          
          <button
            onClick={() => start(true)}
            disabled={loading || !val}
            className="h-14 w-20 flex items-center justify-center rounded-2xl bg-background border border-border/50 text-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300 active:scale-95 disabled:opacity-50 shadow-sm"
            title="Chamada de Vídeo"
          >
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Video className="h-6 w-6" />}
          </button>
        </div>

      </div>
    </div>
  );
};