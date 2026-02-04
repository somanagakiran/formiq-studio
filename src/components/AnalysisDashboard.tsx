import { useState } from 'react';
import { 
  Activity, 
  Ruler, 
  Box, 
  RotateCcw, 
  Layers, 
  Target,
  ChevronDown,
  ChevronUp,
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BendData {
  id: number;
  angle: number;
  radius: number;
  length: number;
  direction: 'UP' | 'DOWN';
  zone: string;
  toolMatch: 'OPTIMAL' | 'COMPATIBLE' | 'WARNING';
  recommendedTool: string;
}

interface AnalysisDashboardProps {
  onBendHover: (bendIndex: number | null) => void;
  activeBend: number | null;
}

// Mock bend analysis data
const mockBends: BendData[] = [
  { id: 1, angle: 72, radius: 2.5, length: 120, direction: 'UP', zone: 'LEFT_FLANGE', toolMatch: 'OPTIMAL', recommendedTool: 'V12-30°' },
  { id: 2, angle: 72, radius: 2.5, length: 120, direction: 'UP', zone: 'RIGHT_FLANGE', toolMatch: 'OPTIMAL', recommendedTool: 'V12-30°' },
  { id: 3, angle: 60, radius: 3.0, length: 180, direction: 'DOWN', zone: 'BACK_FLANGE', toolMatch: 'COMPATIBLE', recommendedTool: 'V16-45°' },
  { id: 4, angle: 45, radius: 2.0, length: 150, direction: 'DOWN', zone: 'FRONT_LIP', toolMatch: 'WARNING', recommendedTool: 'V8-30° (LIMITED)' },
];

const partMetrics = {
  totalBends: 4,
  materialThickness: 2.0,
  material: 'STEEL 304',
  overallDimensions: '180 × 120 × 85',
  weight: '0.42 kg',
  bendSequence: 'OPTIMIZED',
};

export function AnalysisDashboard({ onBendHover, activeBend }: AnalysisDashboardProps) {
  const [expandedBend, setExpandedBend] = useState<number | null>(null);

  const getToolMatchColor = (match: BendData['toolMatch']) => {
    switch (match) {
      case 'OPTIMAL': return 'text-success';
      case 'COMPATIBLE': return 'text-primary';
      case 'WARNING': return 'text-warning';
    }
  };

  const getToolMatchIcon = (match: BendData['toolMatch']) => {
    switch (match) {
      case 'OPTIMAL': return <CheckCircle2 className="w-4 h-4 text-success" />;
      case 'COMPATIBLE': return <Info className="w-4 h-4 text-primary" />;
      case 'WARNING': return <AlertTriangle className="w-4 h-4 text-warning" />;
    }
  };

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border shrink-0">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider">Bend Analysis</h2>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Part Metrics */}
        <div className="p-4 border-b border-border">
          <p className="data-label mb-3">Part Metrics</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-2 bg-muted/50 rounded">
              <div className="flex items-center gap-2 mb-1">
                <Layers className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Bends</span>
              </div>
              <span className="text-lg font-mono font-bold">{partMetrics.totalBends}</span>
            </div>
            <div className="p-2 bg-muted/50 rounded">
              <div className="flex items-center gap-2 mb-1">
                <Ruler className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Thickness</span>
              </div>
              <span className="text-lg font-mono font-bold">{partMetrics.materialThickness}mm</span>
            </div>
            <div className="p-2 bg-muted/50 rounded">
              <div className="flex items-center gap-2 mb-1">
                <Box className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Material</span>
              </div>
              <span className="text-sm font-mono">{partMetrics.material}</span>
            </div>
            <div className="p-2 bg-muted/50 rounded">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-3 h-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">Dimensions</span>
              </div>
              <span className="text-sm font-mono">{partMetrics.overallDimensions}</span>
            </div>
          </div>
        </div>

        {/* Bend List */}
        <div className="p-4">
          <p className="data-label mb-3">Detected Bends</p>
          <div className="space-y-2">
            {mockBends.map((bend, index) => (
              <motion.div
                key={bend.id}
                className={`
                  panel-industrial p-3 cursor-pointer transition-all
                  ${activeBend === index ? 'glow-border' : ''}
                `}
                onMouseEnter={() => onBendHover(index)}
                onMouseLeave={() => onBendHover(null)}
                onClick={() => setExpandedBend(expandedBend === index ? null : index)}
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`
                      w-8 h-8 rounded flex items-center justify-center font-mono font-bold text-sm
                      ${activeBend === index ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}
                    `}>
                      B{bend.id}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{bend.angle}° {bend.direction}</span>
                        {getToolMatchIcon(bend.toolMatch)}
                      </div>
                      <span className="text-xs text-muted-foreground">{bend.zone.replace('_', ' ')}</span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedBend === index ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4 text-muted-foreground" />
                  </motion.div>
                </div>

                <AnimatePresence>
                  {expandedBend === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-3 pt-3 border-t border-border">
                        <div className="grid grid-cols-2 gap-2 mb-3">
                          <div>
                            <span className="text-xs text-muted-foreground">Radius</span>
                            <p className="text-sm font-mono">{bend.radius}mm</p>
                          </div>
                          <div>
                            <span className="text-xs text-muted-foreground">Length</span>
                            <p className="text-sm font-mono">{bend.length}mm</p>
                          </div>
                        </div>
                        
                        {/* Tool Recommendation */}
                        <div className="p-2 bg-muted/50 rounded">
                          <div className="flex items-center gap-2 mb-1">
                            <Wrench className="w-3 h-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground">Recommended Tool</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className={`text-sm font-mono font-medium ${getToolMatchColor(bend.toolMatch)}`}>
                              {bend.recommendedTool}
                            </span>
                            <span className={`text-xs px-2 py-0.5 rounded ${
                              bend.toolMatch === 'OPTIMAL' ? 'bg-success/20 text-success' :
                              bend.toolMatch === 'COMPATIBLE' ? 'bg-primary/20 text-primary' :
                              'bg-warning/20 text-warning'
                            }`}>
                              {bend.toolMatch}
                            </span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer Status */}
      <div className="p-4 border-t border-border shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <RotateCcw className="w-4 h-4 text-muted-foreground" />
            <span className="text-xs font-mono text-muted-foreground">SEQUENCE</span>
          </div>
          <span className="text-xs font-mono text-success">{partMetrics.bendSequence}</span>
        </div>
        <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-3/4 gradient-accent rounded-full" />
        </div>
        <p className="text-xs text-muted-foreground mt-1">3 of 4 bends have optimal tooling</p>
      </div>
    </div>
  );
}
