import { Settings, HelpCircle, Maximize2 } from 'lucide-react';
import { motion } from 'framer-motion';

export function Header() {
  return (
    <header className="h-14 border-b border-border bg-card/80 backdrop-blur-sm flex items-center justify-between px-4 shrink-0">
      {/* Logo & Title */}
      <div className="flex items-center gap-3">
        <motion.div
          className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-primary-foreground" fill="currentColor">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" fill="none"/>
          </svg>
        </motion.div>
        <div>
          <h1 className="text-lg font-bold tracking-tight">
            Form<span className="text-primary">IQ</span>
          </h1>
          <p className="text-xs text-muted-foreground -mt-0.5">CAD Bend Intelligence Analyzer</p>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="hidden md:flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="status-indicator status-active" />
          <span className="text-xs font-mono text-muted-foreground">SYSTEM READY</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="status-indicator bg-primary animate-pulse-glow" />
          <span className="text-xs font-mono text-muted-foreground">ENGINE v2.4.1</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <motion.button
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Maximize2 className="w-4 h-4 text-muted-foreground" />
        </motion.button>
        <motion.button
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <HelpCircle className="w-4 h-4 text-muted-foreground" />
        </motion.button>
        <motion.button
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Settings className="w-4 h-4 text-muted-foreground" />
        </motion.button>
      </div>
    </header>
  );
}
