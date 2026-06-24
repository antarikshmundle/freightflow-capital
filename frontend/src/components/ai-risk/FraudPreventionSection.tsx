import { AlertTriangle, Eye, TrendingDown, ShieldCheck } from 'lucide-react';

const cards = [
  {
    icon: Eye,
    title: 'Anomaly Detection',
    description: 'Our unsupervised ML model flags statistical outliers in invoice amounts, routes, and timing patterns that deviate from a fleet\'s historical baseline.',
    points: ['Invoice amount spikes', 'Unusual route deviations', 'Off-hours submissions', 'Duplicate invoice detection'],
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
  },
  {
    icon: ShieldCheck,
    title: 'Fraud Prevention Logic',
    description: 'Multi-layer verification cross-references FASTag, GPS, and GST data to detect fabricated invoices, ghost trips, and identity fraud.',
    points: ['FASTag-GPS correlation check', 'GST invoice authenticity', 'Payer identity verification', 'Shell company detection'],
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
  },
  {
    icon: TrendingDown,
    title: 'Payment Delay Prediction',
    description: 'Gradient boosting model trained on 3 years of corporate payment data predicts settlement probability and expected delay for each payer.',
    points: ['Payer payment history', 'Industry sector risk', 'Seasonal cash flow patterns', 'Macro-economic signals'],
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
  },
];

export default function FraudPreventionSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-full px-4 py-1.5 mb-5">
            <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
            <span className="text-red-600 text-xs font-semibold tracking-wide uppercase">Risk Management</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Multi-Layer Risk Protection
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Three independent risk systems work in parallel to protect investors and ensure platform integrity.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card) => (
            <div key={card.title} className={`bg-card border ${card.border} rounded-2xl p-7 card-shadow hover:card-shadow-hover transition-all duration-300 group`}>
              <div className={`w-12 h-12 rounded-xl ${card.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>
              <h3 className="font-display font-bold text-lg text-foreground mb-3">{card.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-5">{card.description}</p>
              <ul className="flex flex-col gap-2">
                {card.points.map((point) => (
                  <li key={point} className="flex items-center gap-2 text-sm text-foreground/70">
                    <div className={`w-1.5 h-1.5 rounded-full ${card.bg.replace('bg-', 'bg-').replace('-50', '-400')}`} style={{ background: card.color.replace('text-', '').replace('-600', '') === 'blue' ? 'oklch(0.62 0.22 264)' : card.color.replace('text-', '').replace('-600', '') === 'violet' ? 'oklch(0.55 0.22 290)' : 'oklch(0.62 0.18 145)' }} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom stat */}
        <div className="mt-12 brand-gradient rounded-2xl p-8 text-white text-center">
          <div className="font-display font-bold text-3xl mb-2">Target Default Rate: &lt;2%</div>
          <p className="text-blue-100/80 text-base max-w-xl mx-auto">
            Our multi-layer risk framework is designed to maintain a platform default rate below 2%, significantly outperforming industry benchmarks of 4–6%.
          </p>
        </div>
      </div>
    </section>
  );
}
