import { Clock, Fuel, AlertTriangle, TrendingDown } from 'lucide-react';

const problems = [
  {
    icon: Clock,
    title: '60–90 Day Payment Delays',
    description: 'Corporate clients take 2–3 months to settle freight invoices, leaving fleet owners cash-strapped.',
    color: 'text-orange-500',
    bg: 'bg-orange-50',
  },
  {
    icon: Fuel,
    title: 'Immediate Operational Costs',
    description: 'Diesel, highway tolls, driver wages, and vehicle maintenance demand cash every single day.',
    color: 'text-red-500',
    bg: 'bg-red-50',
  },
  {
    icon: TrendingDown,
    title: 'Stunted Fleet Growth',
    description: 'Without working capital, fleet owners cannot take on new contracts or expand their operations.',
    color: 'text-purple-500',
    bg: 'bg-purple-50',
  },
  {
    icon: AlertTriangle,
    title: 'No Credit Access',
    description: 'Traditional banks reject small fleet owners due to lack of formal credit history and collateral.',
    color: 'text-yellow-600',
    bg: 'bg-yellow-50',
  },
];

export default function ProblemSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-red-50 border border-red-100 rounded-full px-4 py-1.5 mb-5">
            <AlertTriangle className="w-3.5 h-3.5 text-red-500" />
            <span className="text-red-600 text-xs font-semibold tracking-wide uppercase">The Problem</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            India's Fleet Owners Are Trapped in a{' '}
            <span className="text-red-500">Cash Flow Crisis</span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Over 5 million small fleet operators in India move ₹15 lakh crore worth of goods annually —
            yet they struggle to access basic working capital.
          </p>
        </div>

        {/* Problem cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((problem) => (
            <div
              key={problem.title}
              className="bg-card rounded-2xl p-6 card-shadow border border-border hover:card-shadow-hover transition-all duration-300 group"
            >
              <div className={`w-11 h-11 rounded-xl ${problem.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <problem.icon className={`w-5 h-5 ${problem.color}`} />
              </div>
              <h3 className="font-display font-semibold text-base text-foreground mb-2">{problem.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>

        {/* Stat banner */}
        <div className="mt-12 bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <div className="font-display font-bold text-4xl text-red-500 mb-1">₹4.2L Cr</div>
            <div className="text-foreground/70 text-sm font-medium">Annual working capital gap in Indian logistics</div>
          </div>
          <div className="w-px h-12 bg-red-200 hidden sm:block" />
          <div className="text-center">
            <div className="font-display font-bold text-4xl text-orange-500 mb-1">72 Days</div>
            <div className="text-foreground/70 text-sm font-medium">Average invoice payment delay</div>
          </div>
          <div className="w-px h-12 bg-red-200 hidden sm:block" />
          <div className="text-center sm:text-right">
            <div className="font-display font-bold text-4xl text-purple-500 mb-1">5M+</div>
            <div className="text-foreground/70 text-sm font-medium">Small fleet operators underserved</div>
          </div>
        </div>
      </div>
    </section>
  );
}
