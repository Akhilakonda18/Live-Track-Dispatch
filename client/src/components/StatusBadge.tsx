import { Wifi, WifiOff } from "lucide-react";

interface StatusBadgeProps {
  connected: boolean;
  label?: string;
  className?: string;
}

export function StatusBadge({ connected, label, className = "" }: StatusBadgeProps) {
  return (
    <div className={`
      flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider
      border shadow-sm backdrop-blur-sm transition-all duration-300
      ${connected 
        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" 
        : "bg-destructive/10 text-destructive border-destructive/20"}
      ${className}
    `}>
      {connected ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
      <span>{label || (connected ? "Connected" : "Disconnected")}</span>
    </div>
  );
}
