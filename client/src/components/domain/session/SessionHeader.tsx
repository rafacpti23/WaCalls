import { useState } from "react";
import { Loader2, Power, QrCode, Settings2, X } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { logoutSession, pairSession, updateSessionConfig } from "@/services/sessions";
import type { SessionInfo, SessionState } from "@/types/session";
import * as Dialog from "@radix-ui/react-dialog";

const statusLabel: Record<SessionState, string> = {
  open: "Connected",
  qr: "Scan QR",
  connecting: "Connecting...",
  logged_out: "Disconnected",
};

const statusVariant: Record<SessionState, "success" | "secondary" | "muted" | "destructive"> = {
  open: "success",
  qr: "secondary",
  connecting: "muted",
  logged_out: "destructive",
};

export const SessionHeader = ({ session }: { session: SessionInfo }) => {
  const [busy, setBusy] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  
  // Edit Form State
  const [fName, setFName] = useState(session.name);
  const [fClient, setFClient] = useState(session.client_id || "");
  const [fUser, setFUser] = useState(session.sip_user || "");
  const [fPass, setFPass] = useState(session.sip_pass || "");
  const [fUrl, setFUrl] = useState(session.sip_url || "");

  const run = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setEditing(true);
    try {
      await updateSessionConfig(session.id, {
        name: fName,
        client_id: fClient,
        sip_user: fUser,
        sip_pass: fPass,
        sip_url: fUrl,
      });
      toast.success("Configurações atualizadas!");
      setEditOpen(false);
    } catch (err: any) {
      toast.error(err.message || "Erro ao salvar");
    } finally {
      setEditing(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-wrap items-center justify-between gap-3 bg-card/20 backdrop-blur-2xl px-6 py-4 rounded-[24px] border border-border/30 shadow-[0_4px_24px_rgba(0,0,0,0.05)]">
      <div className="flex min-w-0 items-center justify-center gap-4">
        <div className="h-12 w-12 rounded-[16px] bg-gradient-to-br from-emerald-400 to-primary shadow-lg shadow-primary/20 flex flex-col items-center justify-center text-white overflow-hidden">
          {session.avatar ? (
            <img src={session.avatar} alt="Profile" className="h-full w-full object-cover" />
          ) : (
            <span className="text-xl font-bold">{session.name.charAt(0).toUpperCase()}</span>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <h1 className="truncate text-2xl font-bold tracking-tight text-foreground">{session.name}</h1>
          <div className="flex items-center gap-2">
            <Badge variant={statusVariant[session.state]} className="px-2 font-mono text-[10px] uppercase shadow-sm">
              {statusLabel[session.state]}
            </Badge>
            {session.client_id && <span className="text-xs font-medium text-muted-foreground/60 flex items-center gap-1">• Cliente: <strong className="text-foreground/70">{session.client_id}</strong></span>}
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <Dialog.Root open={editOpen} onOpenChange={(o) => {
           if (o) {
              setFName(session.name);
              setFClient(session.client_id || "");
              setFUser(session.sip_user || "");
              setFPass(session.sip_pass || "");
              setFUrl(session.sip_url || "");
           }
           setEditOpen(o);
        }}>
          <Dialog.Trigger asChild>
            <Button variant="outline" size="sm" className="h-10 rounded-xl px-4 bg-background/50 border-border/40 hover:bg-muted/50 hover:text-foreground shadow-sm gap-2 text-muted-foreground">
              <Settings2 className="h-4 w-4" />
              <span className="hidden sm:inline">Editar</span>
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 animate-in fade-in" />
            <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-[95vw] max-w-lg translate-x-[-50%] translate-y-[-50%] rounded-[24px] border border-border/40 bg-card/60 backdrop-blur-3xl p-8 shadow-2xl animate-in zoom-in-95 fade-in">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <Dialog.Title className="text-xl font-bold text-foreground">Configurações da Instância</Dialog.Title>
                  <Dialog.Description className="text-sm text-muted-foreground mt-1">
                    Edite os dados básicos e credenciais SIP embutidas dessa conta.
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <button className="h-8 w-8 inline-flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground transition-colors border border-transparent hover:border-border/50">
                    <X className="h-4 w-4" />
                  </button>
                </Dialog.Close>
              </div>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nome da Instância</label>
                    <input required value={fName} onChange={(e) => setFName(e.target.value)} className="w-full h-11 bg-background/50 border border-border/60 rounded-xl px-3 text-sm focus:ring-2 focus:ring-primary/40 outline-none" />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Cliente Atrelado (ID / Email)</label>
                    <input value={fClient} onChange={(e) => setFClient(e.target.value)} className="w-full h-11 bg-background/50 border border-border/60 rounded-xl px-3 text-sm focus:ring-2 focus:ring-primary/40 outline-none placeholder:text-muted-foreground/30" placeholder="Sem vínculo" />
                  </div>
                  <div className="col-span-2 h-px bg-border/30 my-2" />
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">User SIP</label>
                    <input value={fUser} onChange={(e) => setFUser(e.target.value)} className="w-full h-11 bg-background/50 border border-border/60 rounded-xl px-3 text-sm font-mono focus:ring-2 focus:ring-primary/40 outline-none" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Senha SIP</label>
                    <input value={fPass} onChange={(e) => setFPass(e.target.value)} className="w-full h-11 bg-background/50 border border-border/60 rounded-xl px-3 text-sm font-mono focus:ring-2 focus:ring-primary/40 outline-none" />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">URL / Host SIP</label>
                    <input value={fUrl} onChange={(e) => setFUrl(e.target.value)} className="w-full h-11 bg-background/50 border border-border/60 rounded-xl px-3 text-sm font-mono focus:ring-2 focus:ring-primary/40 outline-none" placeholder={`${window.location.hostname}:5060`} />
                  </div>
                </div>

                <div className="pt-5 flex justify-end gap-3">
                  <Dialog.Close asChild>
                    <button type="button" className="px-5 py-2.5 rounded-xl border border-border/40 hover:bg-muted/50 text-sm font-medium transition-colors">Cancelar</button>
                  </Dialog.Close>
                  <button type="submit" disabled={editing} className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground font-semibold hover:brightness-110 disabled:opacity-50 flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(16,185,129,0.3)]">
                    {editing ? <Loader2 className="h-4 w-4 animate-spin" /> : "Salvar Dados"}
                  </button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>

        {session.paired ? (
          <Button variant="outline" size="sm" className="h-10 rounded-xl px-4 border-rose-500/30 text-rose-500 hover:bg-rose-500 hover:text-white transition-colors shadow-sm gap-2" disabled={busy} onClick={() => run(() => logoutSession(session.id))}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Power className="h-4 w-4" />}
            <span className="hidden sm:inline">Desconectar WA</span>
          </Button>
        ) : (
          <Button size="sm" className="h-10 rounded-xl px-5 bg-background border border-border/50 text-foreground hover:bg-primary/20 hover:text-primary transition-all shadow-sm gap-2" disabled={busy} onClick={() => run(() => pairSession(session.id))}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <QrCode className="h-4 w-4" />}
            Ativar QR Code
          </Button>
        )}
      </div>
    </div>
  );
};