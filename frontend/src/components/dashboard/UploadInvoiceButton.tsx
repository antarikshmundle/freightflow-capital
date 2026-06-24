import { useState } from 'react';
import { Upload, Brain, CheckCircle, RefreshCw, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

type Stage = 'idle' | 'uploading' | 'analyzing' | 'complete';

export default function UploadInvoiceButton() {
  const [stage, setStage] = useState<Stage>('idle');
  const [score, setScore] = useState<number>(0);
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    setStage('uploading');
    setProgress(0);

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(uploadInterval);
          setStage('analyzing');
          simulateAnalysis();
          return 100;
        }
        return p + 10;
      });
    }, 120);
  };

  const simulateAnalysis = () => {
    let analysisProgress = 0;
    const analysisInterval = setInterval(() => {
      analysisProgress += 8;
      setProgress(analysisProgress);
      if (analysisProgress >= 100) {
        clearInterval(analysisInterval);
        const generatedScore = Math.floor(Math.random() * 35) + 60; // 60–95 range
        setScore(generatedScore);
        setStage('complete');
      }
    }, 150);
  };

  const reset = () => {
    setStage('idle');
    setScore(0);
    setProgress(0);
  };

  const getScoreColor = (s: number) => {
    if (s >= 80) return 'text-emerald-600';
    if (s >= 60) return 'text-amber-600';
    return 'text-red-600';
  };

  const getScoreLabel = (s: number) => {
    if (s >= 80) return { label: 'Low Risk — Approved', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' };
    if (s >= 60) return { label: 'Medium Risk — Review', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' };
    return { label: 'High Risk — Declined', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200' };
  };

  const scoreOffset = score > 0 ? 251.2 * (1 - score / 100) : 251.2;

  return (
    <div className="bg-card border border-border rounded-2xl p-6 card-shadow h-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-bold text-lg text-foreground">Invoice Financing</h2>
        {stage === 'complete' && (
          <Button variant="ghost" size="sm" onClick={reset} className="text-muted-foreground hover:text-foreground text-xs gap-1.5">
            <RefreshCw className="w-3.5 h-3.5" />
            New Invoice
          </Button>
        )}
      </div>

      {stage === 'idle' && (
        <div className="flex flex-col items-center justify-center py-8 border-2 border-dashed border-border rounded-xl hover:border-primary/40 transition-colors group cursor-pointer" onClick={handleUpload}>
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
            <Upload className="w-7 h-7 text-primary" />
          </div>
          <h3 className="font-display font-semibold text-base text-foreground mb-1">Upload Invoice</h3>
          <p className="text-muted-foreground text-sm text-center max-w-xs">
            Drag & drop your freight invoice or click to browse. PDF, JPG, PNG supported.
          </p>
          <Button className="mt-5 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl px-6 shadow-blue-glow">
            <Upload className="w-4 h-4 mr-2" />
            Select Invoice File
          </Button>
        </div>
      )}

      {(stage === 'uploading' || stage === 'analyzing') && (
        <div className="flex flex-col items-center justify-center py-8">
          <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5 animate-pulse-slow">
            {stage === 'uploading' ? (
              <FileText className="w-8 h-8 text-primary" />
            ) : (
              <Brain className="w-8 h-8 text-violet-600" />
            )}
          </div>
          <h3 className="font-display font-semibold text-base text-foreground mb-1">
            {stage === 'uploading' ? 'Uploading Invoice...' : 'AI Analysis in Progress...'}
          </h3>
          <p className="text-muted-foreground text-sm mb-5 text-center">
            {stage === 'uploading'
              ? 'Securely transmitting your invoice data'
              : 'Cross-validating FASTag, GPS, and GST data'}
          </p>
          <div className="w-full max-w-xs">
            <Progress value={progress} className="h-2 mb-2" />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{stage === 'uploading' ? 'Uploading' : 'Analyzing'}</span>
              <span>{progress}%</span>
            </div>
          </div>
          {stage === 'analyzing' && (
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {['FASTag ✓', 'GPS ✓', 'GST...', 'Payer...'].map((item, i) => (
                <span key={item} className={`text-xs px-2.5 py-1 rounded-full border ${i < 2 ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-secondary border-border text-muted-foreground animate-pulse'}`}>
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {stage === 'complete' && (
        <div className="flex flex-col sm:flex-row items-center gap-6">
          {/* Score ring */}
          <div className="relative flex-shrink-0">
            <svg width="120" height="120" viewBox="0 0 120 120">
              <circle cx="60" cy="60" r="40" fill="none" stroke="oklch(0.94 0.02 240)" strokeWidth="8" />
              <circle
                cx="60"
                cy="60"
                r="40"
                fill="none"
                stroke={score >= 80 ? 'oklch(0.62 0.18 145)' : score >= 60 ? 'oklch(0.75 0.18 75)' : 'oklch(0.577 0.245 27.325)'}
                strokeWidth="8"
                strokeLinecap="round"
                className="score-ring"
                style={{ '--score-offset': `${scoreOffset}` } as React.CSSProperties}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`font-display font-bold text-2xl ${getScoreColor(score)}`}>{score}</span>
              <span className="text-muted-foreground text-[10px] font-medium">/ 100</span>
            </div>
          </div>

          {/* Score details */}
          <div className="flex-1 text-center sm:text-left">
            <div className="flex items-center gap-2 mb-2 justify-center sm:justify-start">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              <span className="font-display font-bold text-base text-foreground">AI Score Generated</span>
            </div>
            <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-semibold mb-3 ${getScoreLabel(score).bg} ${getScoreLabel(score).border} ${getScoreLabel(score).color}`}>
              {getScoreLabel(score).label}
            </div>
            <div className="grid grid-cols-2 gap-3 mt-3">
              <div className="bg-secondary rounded-xl p-3">
                <div className="text-xs text-muted-foreground mb-0.5">Invoice Amount</div>
                <div className="font-display font-bold text-sm text-foreground">₹{(Math.floor(Math.random() * 8) + 3)}.{Math.floor(Math.random() * 9)}L</div>
              </div>
              <div className="bg-secondary rounded-xl p-3">
                <div className="text-xs text-muted-foreground mb-0.5">Expected Yield</div>
                <div className="font-display font-bold text-sm text-emerald-600">{(12 + Math.random() * 2).toFixed(1)}%</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
