import React from 'react';
import Link from 'next/link';
import { Terminal, AlertTriangle, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex-grow flex items-center justify-center py-16 px-4">
      <div className="max-w-md w-full bg-card-bg border border-card-border rounded-xl shadow-2xl overflow-hidden font-mono text-xs text-text-muted">
        
        {/* Terminal Header */}
        <div className="bg-card-border/50 px-4 py-3 flex items-center justify-between border-b border-card-border">
          <div className="flex space-x-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
          </div>
          <span className="text-[10px] text-text-muted select-none">system_error_handler</span>
          <Terminal className="w-3.5 h-3.5 text-accent" />
        </div>

        {/* Terminal Body */}
        <div className="p-8 space-y-6 bg-black/40 text-center">
          <div className="w-12 h-12 bg-error-bg/30 border border-error/30 text-error flex items-center justify-center rounded-full mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>
          
          <div className="space-y-2">
            <h1 className="text-lg font-bold text-foreground uppercase tracking-widest font-mono">
              HTTP 404: RESOURCE_NOT_FOUND
            </h1>
            <p className="text-xs text-text-muted leading-relaxed max-w-xs mx-auto">
              The requested routing coordinate does not resolve to any active endpoints or static views on this server.
            </p>
          </div>

          <div className="pt-4 border-t border-card-border/50 flex justify-center">
            <Link
              href="/"
              className="inline-flex items-center px-4 py-2 border border-card-border hover:border-accent hover:text-accent rounded-lg transition-all text-xs font-semibold"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1.5" />
              <span>Return to Core Node</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
