import { useState } from 'react';
import { CheckCircle, TrendingUp, Clock, Shield, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface InvoiceListingCardProps {
  id: string;
  payer: string;
  sector: string;
  amount: string;
  riskScore: number;
  yieldStr: string;
  duration: string;
  invested: boolean;
  onInvest: (id: string) => void;
}

export default function InvoiceListingCard({
  id,
  payer,
  sector,
  amount,
  riskScore,
  yieldStr,
  duration,
  invested,
  onInvest,
}: InvoiceListingCardProps) {
  const [confirming, setConfirming] = useState(false);

  const handleInvest = () => {
    setConfirming(true);
    setTimeout(() => {
      onInvest(id);
      setConfirming(false);
    }, 1200);
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return { text: 'text-emerald-600', bg: 'bg-emerald-50', label: 'Low Risk' };
    if (score >= 65) return { text: 'text-amber-600', bg: 'bg-amber-50', label: 'Medium Risk' };
    return { text: 'text-red-600', bg: 'bg-red-50', label: 'High Risk' };
  };

  const risk = getRiskColor(riskScore);

  return (
    <div
      className={`bg-card border rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 flex flex-col ${
        invested ? 'border-emerald-200 bg-emerald-50/30' : 'border-border'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <div className="font-display font-bold text-sm text-foreground truncate">{payer}</div>
          <div className="text-muted-foreground text-xs mt-0.5">{sector}</div>
        </div>
        <div className={`ml-3 flex-shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold ${risk.bg} ${risk.text}`}>
          {risk.label}
        </div>
      </div>

      {/* Amount */}
      <div className="flex items-center gap-1.5 mb-5">
        <IndianRupee className="w-5 h-5 text-foreground/60" />
        <span className="font-display font-bold text-2xl text-foreground">{amount}</span>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-secondary rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Shield className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className={`font-display font-bold text-base ${risk.text}`}>{riskScore}</div>
          <div className="text-muted-foreground text-[10px]">Risk Score</div>
        </div>
        <div className="bg-secondary rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <TrendingUp className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className="font-display font-bold text-base text-emerald-600">{yieldStr}</div>
          <div className="text-muted-foreground text-[10px]">Yield p.a.</div>
        </div>
        <div className="bg-secondary rounded-xl p-3 text-center">
          <div className="flex items-center justify-center gap-1 mb-1">
            <Clock className="w-3 h-3 text-muted-foreground" />
          </div>
          <div className="font-display font-bold text-base text-foreground">{duration}</div>
          <div className="text-muted-foreground text-[10px]">Duration</div>
        </div>
      </div>

      {/* ID */}
      <div className="text-muted-foreground text-[10px] font-mono mb-4">{id}</div>

      {/* Action */}
      <div className="mt-auto">
        {invested ? (
          <div className="flex items-center justify-center gap-2 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span className="text-emerald-700 text-sm font-semibold">Invested</span>
          </div>
        ) : (
          <Button
            onClick={handleInvest}
            disabled={confirming}
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl shadow-blue-glow"
          >
            {confirming ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              'Invest Now'
            )}
          </Button>
        )}
      </div>
    </div>
  );
}
