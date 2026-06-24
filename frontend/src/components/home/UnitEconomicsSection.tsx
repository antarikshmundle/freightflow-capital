import { DollarSign, TrendingUp, Layers } from 'lucide-react';

const economics = [
  {
    percentage: '5%',
    label: 'Platform Fee',
    description: 'Charged to fleet owners on each invoice financed. Covers underwriting, operations, and risk management.',
    icon: Layers,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
    border: 'border-blue-100',
    highlight: false,
  },
  {
    percentage: '3%',
    label: 'Investor Yield',
    description: 'Net annualised return paid to investors per invoice cycle. Equivalent to 12–14% annualised on 60–90 day notes.',
    icon: TrendingUp,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    border: 'border-emerald-100',
    highlight: true,
  },
  {
    percentage: '2%',
    label: 'Platform Net Margin',
    description: 'FreightFlow Capital retains 2% to cover technology, compliance, collections, and growth investment.',
    icon: DollarSign,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
    border: 'border-violet-100',
    highlight: false,
  },
];

export default function UnitEconomicsSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-full px-4 py-1.5 mb-5">
            <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-700 text-xs font-semibold tracking-wide uppercase">Unit Economics</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Transparent{' '}
            <span style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.55 0.18 145))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              5-3-2 Model
            </span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Every rupee is accounted for. Our simple fee structure ensures fair returns for all stakeholders.
          </p>
        </div>

        {/* Economics cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {economics.map((item) => (
            <div
              key={item.label}
              className={`relative bg-card rounded-2xl p-8 card-shadow hover:card-shadow-hover transition-all duration-300 border ${item.border} group ${item.highlight ? 'ring-2 ring-emerald-200' : ''}`}
            >
              {item.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Investor Return
                  </span>
                </div>
              )}
              <div className={`w-12 h-12 rounded-xl ${item.bg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`w-6 h-6 ${item.color}`} />
              </div>
              <div className={`font-display font-bold text-5xl ${item.color} mb-2`}>{item.percentage}</div>
              <div className="font-display font-semibold text-lg text-foreground mb-3">{item.label}</div>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Visual breakdown bar */}
        <div className="max-w-2xl mx-auto mt-12">
          <div className="bg-card border border-border rounded-2xl p-6 card-shadow">
            <div className="text-sm font-semibold text-foreground mb-4 text-center">Fee Distribution on Every Invoice</div>
            <div className="flex rounded-xl overflow-hidden h-10 mb-4">
              <div className="bg-blue-500 flex items-center justify-center text-white text-xs font-bold" style={{ width: '60%' }}>
                Fleet Owner Cost: 5%
              </div>
              <div className="bg-emerald-500 flex items-center justify-center text-white text-xs font-bold" style={{ width: '25%' }}>
                Investor: 3%
              </div>
              <div className="bg-violet-500 flex items-center justify-center text-white text-xs font-bold" style={{ width: '15%' }}>
                FF: 2%
              </div>
            </div>
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>On ₹10L invoice: ₹50,000 total fee</span>
              <span>Annualised: ~20–25% IRR</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
