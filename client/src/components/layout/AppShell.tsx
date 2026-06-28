import { useState, type ReactNode } from "react";
import { Menu, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Sidebar } from "./Sidebar";
import { ThemeToggle } from "./ThemeToggle";

export const AppShell = ({ children }: { children: ReactNode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-background relative overflow-hidden">
      {/* Glossy Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-border/30 bg-background/40 px-6 py-4 backdrop-blur-xl sm:px-10">
        <div className="flex items-center gap-4">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden hover:bg-white/5" aria-label="Accounts">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72 p-0 border-r border-border/30 bg-card/90 backdrop-blur-2xl">
              <SheetTitle className="px-6 pt-5 text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Instâncias</SheetTitle>
              <Sidebar onNavigate={() => setMobileOpen(false)} />
            </SheetContent>
          </Sheet>
          
          <div className="flex h-10 w-10 items-center justify-center rounded-[14px] bg-gradient-to-br from-primary to-emerald-700 shadow-[0_4px_16px_rgba(16,185,129,0.25)] text-white">
            <PhoneCall className="h-[18px] w-[18px]" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">St<span className="text-primary font-semibold">Calls</span></span>
        </div>
        <ThemeToggle />
      </header>

      {/* Main Container */}
      <div className="mx-auto flex w-full max-w-[1700px] flex-1 lg:p-8 gap-8">
        {/* Transparent Modern Sidebar */}
        <aside className="hidden w-[300px] shrink-0 md:block">
          <div className="sticky top-28 h-[calc(100vh-9rem)] rounded-[24px] border border-border/30 bg-card/20 backdrop-blur-3xl shadow-[0_8px_32px_rgba(0,0,0,0.12)]">
            <Sidebar />
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 w-full lg:rounded-[24px] lg:border lg:border-border/30 lg:bg-card/20 lg:backdrop-blur-3xl lg:shadow-[0_8px_32px_rgba(0,0,0,0.12)] px-6 py-8 sm:px-10">
          {children}
        </main>
      </div>
    </div>
  );
};