import { TrendingUp, IndianRupee, BarChart3, Percent } from 'lucide-react';

interface PortfolioSummaryProps {
  totalInvested: number;
  expectedReturns: number;
}

export default function PortfolioSummary({ totalInvested, expectedReturns }: PortfolioSummaryProps) {
  const formatAmount = (val: number) => {
    if (val === 0) return '₹0';
    return `₹${val.toFixed(1)}L`;
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-6 card-shadow">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="font-display font-bold text-lg text-foreground">Portfolio Summary</h2>
          <p className="text-muted-foreground text-xs">Your simulated investment portfolio</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <IndianRupee className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
              Total Invested
            </span>
          </div>
          <div className="font-display font-bold text-2xl text-foreground">
            {formatAmount(totalInvested)}
          </div>
          {totalInvested === 0 && (
            <div className="text-muted-foreground text-xs mt-1">Click Invest Now to start</div>
          )}
        </div>

        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp className="w-4 h-4 text-emerald-600" />
            <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
              Expected Returns
            </span>
          </div>
          <div className="font-display font-bold text-2xl text-emerald-600">
            {expectedReturns > 0 ? `₹${(expectedReturns * 100000).toLocaleString('en-IN', { maximumFractionDigits: 0 })}` : '₹0'}
          </div>
          {expectedReturns > 0 && (
            <div className="text-emerald-600 text-xs mt-1">On current portfolio</div>
          )}
        </div>

        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <Percent className="w-4 h-4 text-violet-600" />
            <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
              Avg. Yield
            </span>
          </div>
          <div className="font-display font-bold text-2xl text-violet-600">
            {totalInvested > 0 ? '13.1%' : '—'}
          </div>
          <div className="text-muted-foreground text-xs mt-1">Annualised</div>
        </div>

        <div className="bg-secondary rounded-2xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-amber-600" />
            <span className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
              Active Notes
            </span>
          </div>
          <div className="font-display font-bold text-2xl text-foreground">{totalInvested > 0 ? Math.ceil(totalInvested / 8) : 0}</div>
          <div className="text-muted-foreground text-xs mt-1">Debt notes</div>
        </div>
      </div>
    </div>
  );
}
