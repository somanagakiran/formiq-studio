import { useState, useCallback } from 'react';
import { Upload, FileBox, AlertCircle, Check, X, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FileUploadPanelProps {
  onFileLoad?: (file: File) => void;
}

interface FileMetadata {
  name: string;
  size: string;
  type: string;
  lastModified: string;
}

export function FileUploadPanel({ onFileLoad }: FileUploadPanelProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<FileMetadata | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const simulateUpload = useCallback((file: File) => {
    setIsUploading(true);
    setUploadProgress(0);
    setIsProcessed(false);

    const metadata: FileMetadata = {
      name: file.name,
      size: (file.size / 1024).toFixed(2) + ' KB',
      type: file.name.split('.').pop()?.toUpperCase() || 'UNKNOWN',
      lastModified: new Date(file.lastModified).toLocaleDateString(),
    };

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setIsProcessed(true);
          setUploadedFile(metadata);
          onFileLoad?.(file);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 150);
  }, [onFileLoad]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      simulateUpload(file);
    }
  }, [simulateUpload]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      simulateUpload(file);
    }
  }, [simulateUpload]);

  const clearFile = useCallback(() => {
    setUploadedFile(null);
    setIsProcessed(false);
    setUploadProgress(0);
  }, []);

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <FileBox className="w-5 h-5 text-primary" />
          <h2 className="text-sm font-semibold uppercase tracking-wider">File Upload</h2>
        </div>
      </div>

      {/* Upload Area */}
      <div className="p-4 flex-1">
        <motion.div
          className={`
            relative border-2 border-dashed rounded-lg p-6
            transition-all duration-200 cursor-pointer
            ${isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}
            ${isProcessed ? 'border-success/50' : ''}
          `}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <input
            type="file"
            accept=".step,.stp,.iges,.igs"
            onChange={handleFileSelect}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />

          <AnimatePresence mode="wait">
            {isUploading ? (
              <motion.div
                key="uploading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-4"
              >
                <Loader2 className="w-10 h-10 text-primary animate-spin" />
                <div className="w-full">
                  <div className="flex justify-between text-xs font-mono mb-2">
                    <span className="text-muted-foreground">PROCESSING</span>
                    <span className="text-primary">{Math.min(100, Math.round(uploadProgress))}%</span>
                  </div>
                  <div className="h-1 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-primary"
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, uploadProgress)}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            ) : isProcessed && uploadedFile ? (
              <motion.div
                key="processed"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-success/20 flex items-center justify-center">
                  <Check className="w-6 h-6 text-success" />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium truncate max-w-[180px]">{uploadedFile.name}</p>
                  <p className="text-xs text-muted-foreground">Successfully loaded</p>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center gap-3"
              >
                <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
                  isDragging ? 'bg-primary/20' : 'bg-muted'
                }`}>
                  <Upload className={`w-6 h-6 transition-colors ${isDragging ? 'text-primary' : 'text-muted-foreground'}`} />
                </div>
                <div className="text-center">
                  <p className="text-sm font-medium">Drop STEP file here</p>
                  <p className="text-xs text-muted-foreground">or click to browse</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Supported Formats */}
        <div className="mt-4 p-3 bg-muted/50 rounded-lg">
          <p className="data-label mb-2">Supported Formats</p>
          <div className="flex flex-wrap gap-2">
            {['STEP', 'STP', 'IGES', 'IGS'].map((format) => (
              <span
                key={format}
                className="px-2 py-1 bg-secondary rounded text-xs font-mono text-secondary-foreground"
              >
                .{format.toLowerCase()}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* File Metadata */}
      <AnimatePresence>
        {uploadedFile && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="p-4 border-t border-border"
          >
            <div className="flex items-center justify-between mb-3">
              <p className="data-label">File Metadata</p>
              <button
                onClick={clearFile}
                className="p-1 hover:bg-destructive/20 rounded transition-colors"
              >
                <X className="w-4 h-4 text-muted-foreground hover:text-destructive" />
              </button>
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-xs text-muted-foreground">Filename</span>
                <span className="text-xs font-mono truncate max-w-[140px]">{uploadedFile.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-muted-foreground">Size</span>
                <span className="text-xs font-mono">{uploadedFile.size}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-muted-foreground">Format</span>
                <span className="text-xs font-mono">{uploadedFile.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-muted-foreground">Modified</span>
                <span className="text-xs font-mono">{uploadedFile.lastModified}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Processing Status */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className={`status-indicator ${isProcessed ? 'status-active' : 'bg-muted-foreground/50'}`} />
          <span className="text-xs font-mono text-muted-foreground">
            {isProcessed ? 'GEOMETRY READY' : 'AWAITING INPUT'}
          </span>
        </div>
      </div>
    </div>
  );
}
