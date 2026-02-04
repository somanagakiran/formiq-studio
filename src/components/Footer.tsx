import { Cpu, Database, Zap } from 'lucide-react';

export function Footer() {
  return (
    <footer className="h-8 border-t border-border bg-card/50 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5">
          <Cpu className="w-3 h-3 text-success" />
          <span className="text-xs font-mono text-muted-foreground">CPU 12%</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Database className="w-3 h-3 text-primary" />
          <span className="text-xs font-mono text-muted-foreground">MEM 248MB</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Zap className="w-3 h-3 text-warning" />
          <span className="text-xs font-mono text-muted-foreground">GPU ACCEL</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xs text-muted-foreground">© 2024 FormIQ Industrial Systems</span>
        <span className="text-xs font-mono text-muted-foreground">BUILD 2024.02.04</span>
      </div>
    </footer>
  );
}
