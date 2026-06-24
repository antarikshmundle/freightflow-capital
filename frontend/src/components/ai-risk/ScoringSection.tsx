import { BarChart3, RefreshCw, Target, TrendingUp } from 'lucide-react';

const scoreFactors = [
  { label: 'FASTag Consistency', weight: 25, score: 22, color: 'bg-blue-500' },
  { label: 'Fuel Pattern Match', weight: 20, score: 18, color: 'bg-violet-500' },
  { label: 'GPS Route Accuracy', weight: 20, score: 17, color: 'bg-emerald-500' },
  { label: 'Invoice Authenticity', weight: 20, score: 19, color: 'bg-amber-500' },
  { label: 'Payer Credit History', weight: 15, score: 11, color: 'bg-rose-500' },
];

export default function ScoringSection() {
  const totalScore = scoreFactors.reduce((sum, f) => sum + f.score, 0);

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-5">
            <BarChart3 className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary text-xs font-semibold tracking-wide uppercase">Dynamic Credit Scoring</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            How the Score is Calculated
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Each invoice receives a composite score based on five weighted factors, recalculated in real-time as new data arrives.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Score breakdown */}
          <div className="bg-card border border-border rounded-2xl p-7 card-shadow">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-display font-semibold text-base text-foreground">Score Breakdown</h3>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <RefreshCw className="w-3 h-3" />
                <span>Live</span>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {scoreFactors.map((factor) => (
                <div key={factor.label}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-foreground/80 font-medium">{factor.label}</span>
                    <span className="text-sm font-bold text-foreground">{factor.score}/{factor.weight}</span>
                  </div>
                  <div className="w-full bg-secondary rounded-full h-2">
                    <div
                      className={`${factor.color} h-2 rounded-full transition-all duration-1000`}
                      style={{ width: `${(factor.score / factor.weight) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
              <span className="font-display font-semibold text-foreground">Total Score</span>
              <span className="font-display font-bold text-2xl text-primary">{totalScore}/100</span>
            </div>
          </div>

          {/* Score interpretation */}
          <div className="flex flex-col gap-4">
            <div className="bg-card border border-border rounded-2xl p-6 card-shadow">
              <h3 className="font-display font-semibold text-base text-foreground mb-4">Score Interpretation</h3>
              <div className="flex flex-col gap-3">
                {[
                  { range: '80–100', label: 'Low Risk', desc: 'Instant approval, best rates', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-100' },
                  { range: '60–79', label: 'Medium Risk', desc: 'Approved with standard terms', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-100' },
                  { range: '40–59', label: 'High Risk', desc: 'Manual review required', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100' },
                  { range: '0–39', label: 'Declined', desc: 'Insufficient data or fraud signal', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100' },
                ].map((tier) => (
                  <div key={tier.range} className={`flex items-center gap-3 ${tier.bg} border ${tier.border} rounded-xl px-4 py-3`}>
                    <span className={`font-display font-bold text-sm ${tier.color} w-14 flex-shrink-0`}>{tier.range}</span>
                    <div>
                      <div className={`font-semibold text-xs ${tier.color}`}>{tier.label}</div>
                      <div className="text-foreground/60 text-xs">{tier.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card border border-border rounded-xl p-4 card-shadow text-center">
                <Target className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="font-display font-bold text-xl text-foreground">94.7%</div>
                <div className="text-muted-foreground text-xs">Model Accuracy</div>
              </div>
              <div className="bg-card border border-border rounded-xl p-4 card-shadow text-center">
                <TrendingUp className="w-5 h-5 text-emerald-600 mx-auto mb-2" />
                <div className="font-display font-bold text-xl text-foreground">1.2%</div>
                <div className="text-muted-foreground text-xs">Default Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
