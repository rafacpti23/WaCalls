import { Plus, LayoutGrid, BookOpen, ChevronRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/stores/app";
import { createSession } from "@/services/sessions";
import { toast } from "sonner";
import { useState } from "react";
import { Loader2 } from "lucide-react";
import * as Dialog from "@radix-ui/react-dialog";

export const Sidebar = ({ onNavigate }: { onNavigate?: () => void }) => {
  const { currentView, setView } = useAppStore();
  const [creating, setCreating] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newClientId, setNewClientId] = useState("");

  const onNew = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return toast.error("O nome é obrigatório.");
    setCreating(true);
    try {
      await createSession(newName.trim(), newClientId.trim());
      toast.success("Instância corporativa gerada e provisionada com sucesso!");
      setView("dashboard");
      setCreateModalOpen(false);
      setNewName("");
      setNewClientId("");
      onNavigate?.();
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setCreating(false);
    }
  };

  const navItem = (id: "dashboard" | "docs", icon: React.ReactNode, label: string) => {
    const active = currentView === id || (id === "dashboard" && currentView === "instance");
    return (
      <button
        onClick={() => {
          setView(id);
          onNavigate?.();
        }}
        className={cn(
          "w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-[12px] text-sm font-medium transition-all duration-300",
          active 
            ? "bg-primary/10 text-primary border border-primary/20 shadow-inner" 
            : "text-muted-foreground/80 hover:bg-white/5 hover:text-foreground border border-transparent"
        )}
      >
        <div className="flex items-center gap-3">
          <div className={cn("p-1.5 rounded-lg", active ? "bg-primary/20" : "bg-muted/10")}>{icon}</div>
          {label}
        </div>
        {active && <ChevronRight className="h-4 w-4 opacity-50" />}
      </button>
    );
  };

  return (
    <div className="flex h-full flex-col p-5">
      <div className="space-y-3 flex-1 mt-2">
        <p className="px-2 pb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground/50">Navegação</p>
        {navItem("dashboard", <LayoutGrid className="h-4 w-4" />, "Instâncias / SaaS")}
        {navItem("docs", <BookOpen className="h-4 w-4" />, "Documentação da API")}
      </div>
      
      <div className="mt-auto p-1">
        <Dialog.Root open={createModalOpen} onOpenChange={setCreateModalOpen}>
          <Dialog.Trigger asChild>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-[14px] bg-gradient-to-r from-primary to-emerald-600 text-white font-medium hover:brightness-110 active:scale-[0.98] transition-all duration-300 shadow-[0_4px_16px_rgba(16,185,129,0.3)] border border-primary-foreground/10">
              <Plus className="h-5 w-5" />
              <span>Criar Instância</span>
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 animate-in fade-in duration-200" />
            <Dialog.Content className="fixed left-[50%] top-[50%] z-50 w-[95vw] max-w-md translate-x-[-50%] translate-y-[-50%] rounded-[24px] border border-border/40 bg-card/60 backdrop-blur-2xl p-8 shadow-2xl animate-in zoom-in-95 fade-in duration-300">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <Dialog.Title className="text-xl font-bold text-foreground">Nova Instância Corporativa</Dialog.Title>
                  <Dialog.Description className="text-sm text-muted-foreground mt-1">
                    Crie uma instância SaaS conectada. O nome é obrigatório para identificação, e você pode atribuir ela a um cliente existente preenchendo o Email / ID do Cliente.
                  </Dialog.Description>
                </div>
                <Dialog.Close asChild>
                  <button className="h-8 w-8 inline-flex items-center justify-center rounded-full hover:bg-muted text-muted-foreground hover:text-foreground outline-none transition-colors border border-transparent hover:border-border/50">
                    <X className="h-4 w-4" />
                  </button>
                </Dialog.Close>
              </div>

              <form onSubmit={onNew} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nome da Instância *</label>
                  <input
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Ex: Empresa X, Atendimento Y"
                    className="w-full h-12 bg-background/50 border border-border/60 rounded-[14px] px-4 text-sm text-foreground focus:ring-2 focus:ring-primary/40 outline-none transition-shadow placeholder:text-muted-foreground/40 shadow-inner"
                    autoFocus
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email / ID do Cliente (SaaS)</label>
                  <input
                    value={newClientId}
                    onChange={(e) => setNewClientId(e.target.value)}
                    placeholder="Ex: joao@empresa.com ou CL-7729"
                    className="w-full h-12 bg-background/50 border border-border/60 rounded-[14px] px-4 text-sm text-foreground focus:ring-2 focus:ring-primary/40 outline-none transition-shadow placeholder:text-muted-foreground/40 shadow-inner"
                  />
                  <p className="text-[11px] text-muted-foreground mt-1">Este dado será atrelado internamente no Banco de Dados para controle contábil/integração.</p>
                </div>

                <div className="pt-4 flex justify-end gap-3">
                  <Dialog.Close asChild>
                    <button type="button" className="px-5 py-2.5 rounded-[12px] border border-border/40 hover:bg-muted/50 text-sm font-medium transition-colors">
                      Cancelar
                    </button>
                  </Dialog.Close>
                  <button
                    type="submit"
                    disabled={creating || !newName.trim()}
                    className="px-6 py-2.5 rounded-[12px] bg-primary text-primary-foreground font-semibold hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-[0_4px_16px_rgba(16,185,129,0.3)] border border-primary/20"
                  >
                    {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : "Gerar Instância"}
                  </button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </div>
  );
};