import { ReactNode } from "react";
import { cn, BLOBS, BlobColor } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute left-[5%] top-[5%] w-[500px] h-[400px] rounded-full aurora-orb-1 opacity-60 blur-[40px] bg-[radial-gradient(ellipse,rgba(232,93,38,0.12)_0%,transparent_70%)]" />
      <div className="absolute left-[60%] top-[0%] w-[600px] h-[500px] rounded-full aurora-orb-2 opacity-60 blur-[40px] bg-[radial-gradient(ellipse,rgba(212,144,10,0.12)_0%,transparent_70%)]" />
      <div className="absolute left-[70%] top-[55%] w-[450px] h-[400px] rounded-full aurora-orb-3 opacity-60 blur-[40px] bg-[radial-gradient(ellipse,rgba(0,184,148,0.12)_0%,transparent_70%)]" />
      <div className="absolute left-[15%] top-[55%] w-[500px] h-[450px] rounded-full aurora-orb-4 opacity-60 blur-[40px] bg-[radial-gradient(ellipse,rgba(124,58,237,0.12)_0%,transparent_70%)]" />
    </div>
  );
}

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  interactive?: boolean;
}

export function GlassCard({ children, interactive = false, className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "bg-glass-bg border border-glass-border rounded-2xl backdrop-blur-xl shadow-[0_4px_24px_rgba(0,0,0,0.04),inset_0_1px_0_rgba(255,255,255,0.6)] transition-all duration-300",
        interactive && "cursor-pointer hover:bg-glass-hover hover:-translate-y-0.5 hover:shadow-[0_8px_32px_rgba(0,0,0,0.06)] active:translate-y-0",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

export function BlobIcon({ 
  icon: Icon, 
  color, 
  size = 20, 
  containerSize = 48, 
  shapeIdx = 0 
}: { 
  icon: LucideIcon; 
  color: BlobColor; 
  size?: number; 
  containerSize?: number; 
  shapeIdx?: number;
}) {
  const [c1, c2] = BLOBS[color];
  const blobClass = `blob-shape-${shapeIdx % 5}`;
  
  return (
    <div 
      className={cn(
        "flex-shrink-0 flex items-center justify-center text-white",
        blobClass
      )}
      style={{
        width: containerSize,
        height: containerSize,
        background: `linear-gradient(135deg, ${c1}, ${c2})`,
        boxShadow: `0 4px 20px ${c1}55, 0 0 0 1px rgba(0,0,0,0.06)`,
      }}
    >
      <Icon size={size} strokeWidth={2} />
    </div>
  );
}

export function StatusChip({ status }: { status: string }) {
  const map: Record<string, { label: string, bg: string, color: string, border: string }> = {
    confirmed:  { label:"Confirmed",  bg:"rgba(21,168,91,0.12)",  color:"#15A85B",  border:"rgba(21,168,91,0.3)" },
    pending:    { label:"Pending",    bg:"rgba(212,144,10,0.12)", color:"#D4900A",  border:"rgba(212,144,10,0.3)" },
    cancelled:  { label:"Cancelled",  bg:"rgba(220,40,40,0.10)",  color:"#CC2222",  border:"rgba(220,40,40,0.3)" },
    advance:    { label:"Adv. Paid",  bg:"rgba(0,153,187,0.12)",  color:"#0099BB",  border:"rgba(0,153,187,0.3)" },
    full:       { label:"Fully Paid", bg:"rgba(21,168,91,0.12)",  color:"#15A85B",  border:"rgba(21,168,91,0.3)" },
    open:       { label:"Open",       bg:"rgba(0,184,148,0.12)",  color:"#00B894",  border:"rgba(0,184,148,0.3)" },
    sold_out:   { label:"Sold Out",   bg:"rgba(220,40,40,0.10)",  color:"#CC2222",  border:"rgba(220,40,40,0.3)" },
    upcoming:   { label:"Upcoming",   bg:"rgba(232,93,38,0.12)",  color:"#E85D26",  border:"rgba(232,93,38,0.3)" },
    custom:     { label:"Custom Tour",bg:"rgba(124,58,237,0.12)", color:"#7C3AED",  border:"rgba(124,58,237,0.3)" },
  };
  
  const s = map[status] || map.pending;
  
  return (
    <span 
      className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wide uppercase"
      style={{ background: s.bg, color: s.color, border: `1px solid ${s.border}` }}
    >
      {s.label}
    </span>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background relative flex flex-col items-center justify-center p-0 sm:p-4 md:p-8">
      <AuroraBackground />
      {/* Mobile constraint container */}
      <div className="w-full h-full sm:h-auto sm:min-h-[850px] max-w-[480px] bg-background/80 backdrop-blur-3xl sm:rounded-[40px] sm:shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1),0_0_0_8px_rgba(255,255,255,0.5)] relative overflow-hidden flex flex-col shadow-2xl ring-1 ring-border border-white/20">
        <main className="flex-1 overflow-y-auto no-scrollbar relative z-10 pb-24">
          {children}
        </main>
      </div>
    </div>
  );
}
