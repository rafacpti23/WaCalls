import { useState } from "react";
import { Phone, Video, Loader2 } from "lucide-react";
import { apiPost } from "@/lib/api";
import { toast } from "sonner";
import { DeviceSelector } from "@/components/form/DeviceSelector";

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

  return (
    <div className="rounded-[24px] border border-border/30 bg-card/20 backdrop-blur-3xl p-8 shadow-[0_8px_32px_rgba(0,0,0,0.1)] mb-8">
      <div className="flex flex-col gap-6">
        {/* Device selects area */}
        <div className="w-full bg-background/30 p-3 rounded-[16px] border border-border/40">
           <DeviceSelector />
        </div>

        {/* Dialer and Buttons */}
        <div className="w-full flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            className="flex-1 h-12 bg-background/80 border border-border/60 rounded-[14px] px-4 text-center font-mono text-lg text-foreground focus:ring-2 focus:ring-primary/30 outline-none transition-shadow placeholder:text-muted-foreground/40 shadow-inner"
            placeholder="551199999999"
            value={val}
            onChange={(e) => setVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && start(false)}
          />
          <div className="flex gap-2">
            <button
              onClick={() => start(false)}
              disabled={loading}
              className="h-12 px-6 flex items-center justify-center gap-2 rounded-[14px] bg-emerald-500/10 text-emerald-500 font-semibold border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all duration-300 shadow-[0_4px_16px_rgba(16,185,129,0.1)] shadow-emerald-500/10 active:scale-95 disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Phone className="h-5 w-5" />}
              <span className="hidden lg:inline">Chamar</span>
            </button>
            <button
              onClick={() => start(true)}
              disabled={loading}
              className="h-12 w-12 flex items-center justify-center rounded-[14px] bg-background border border-border/50 text-foreground hover:bg-primary/20 hover:text-primary transition-all duration-300 active:scale-95 disabled:opacity-50"
              title="Chamada de Vídeo"
            >
              <Video className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
