import { TrendingUp, IndianRupee, Calendar, ArrowUpRight } from 'lucide-react';

export default function ActiveFundedCard() {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 card-shadow h-full flex flex-col">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-display font-bold text-base text-foreground">Active Funding</h2>
        <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-emerald-600" />
        </div>
      </div>

      <div className="flex-1">
        <div className="mb-5">
          <div className="text-muted-foreground text-xs font-medium mb-1">Total Active Amount</div>
          <div className="font-display font-bold text-3xl text-foreground flex items-center gap-1">
            <IndianRupee className="w-6 h-6 text-foreground/60" />
            <span>24,50,000</span>
          </div>
          <div className="flex items-center gap-1.5 mt-1.5">
            <ArrowUpRight className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-600 text-xs font-semibold">+₹8.5L this month</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-5">
          <div className="bg-secondary rounded-xl p-3">
            <div className="text-muted-foreground text-[10px] font-medium mb-0.5">Active Invoices</div>
            <div className="font-display font-bold text-lg text-foreground">7</div>
          </div>
          <div className="bg-secondary rounded-xl p-3">
            <div className="text-muted-foreground text-[10px] font-medium mb-0.5">Avg. Risk Score</div>
            <div className="font-display font-bold text-lg text-emerald-600">82.4</div>
          </div>
        </div>

        <div className="bg-secondary rounded-xl p-3 mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-muted-foreground text-xs font-medium">Credit Utilisation</span>
            <span className="text-foreground text-xs font-bold">68%</span>
          </div>
          <div className="w-full bg-border rounded-full h-1.5">
            <div className="bg-primary h-1.5 rounded-full" style={{ width: '68%' }} />
          </div>
          <div className="text-muted-foreground text-[10px] mt-1.5">₹36L limit · ₹11.5L available</div>
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="w-3.5 h-3.5" />
          <span>Next settlement: <strong className="text-foreground">Mar 15, 2026</strong></span>
        </div>
      </div>
    </div>
  );
}
