import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { FileUploadPanel } from '@/components/FileUploadPanel';
import { CADViewer } from '@/components/CADViewer';
import { AnalysisDashboard } from '@/components/AnalysisDashboard';
import { motion } from 'framer-motion';

const Index = () => {
  const [highlightedBend, setHighlightedBend] = useState<number | null>(null);

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      <Header />
      
      <main className="flex-1 flex overflow-hidden">
        {/* Left Panel - File Upload */}
        <motion.aside
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="w-72 border-r border-border bg-card shrink-0 overflow-hidden"
        >
          <FileUploadPanel />
        </motion.aside>

        {/* Center Panel - 3D Viewer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 relative gradient-industrial"
        >
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 grid-pattern opacity-30" />
          
          <CADViewer highlightedBend={highlightedBend} />
          
          {/* Viewer Controls Overlay */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 bg-card/80 backdrop-blur-sm rounded-full border border-border">
            <span className="text-xs font-mono text-muted-foreground">ORBIT</span>
            <div className="w-px h-4 bg-border" />
            <span className="text-xs font-mono text-muted-foreground">PAN</span>
            <div className="w-px h-4 bg-border" />
            <span className="text-xs font-mono text-muted-foreground">ZOOM</span>
          </div>
        </motion.div>

        {/* Right Panel - Analysis */}
        <motion.aside
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-80 border-l border-border bg-card shrink-0 overflow-hidden"
        >
          <AnalysisDashboard
            onBendHover={setHighlightedBend}
            activeBend={highlightedBend}
          />
        </motion.aside>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
