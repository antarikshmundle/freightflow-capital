import { Upload, Brain, Banknote, CheckCircle, ArrowRight } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Upload,
    title: 'Upload Invoice',
    description: 'Submit your corporate freight invoice through our secure portal in under 2 minutes.',
    color: 'from-blue-500 to-blue-600',
    bg: 'bg-blue-50',
    iconColor: 'text-blue-600',
  },
  {
    step: '02',
    icon: Brain,
    title: 'AI Validation',
    description: 'Our ML engine cross-validates invoice authenticity using FASTag, GPS, and GST data.',
    color: 'from-violet-500 to-violet-600',
    bg: 'bg-violet-50',
    iconColor: 'text-violet-600',
  },
  {
    step: '03',
    icon: Banknote,
    title: 'Instant Disbursal',
    description: 'Approved funds are transferred directly to your bank account within 4 hours.',
    color: 'from-emerald-500 to-emerald-600',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-600',
  },
  {
    step: '04',
    icon: CheckCircle,
    title: 'Settlement',
    description: 'When your corporate client pays, the invoice is settled and your credit limit refreshes.',
    color: 'from-amber-500 to-amber-600',
    bg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
];

export default function SolutionFlowSection() {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-5">
            <CheckCircle className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary text-xs font-semibold tracking-wide uppercase">How It Works</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            From Invoice to Cash in{' '}
            <span className="text-gradient" style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.62 0.18 200))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              4 Simple Steps
            </span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Our streamlined process gets working capital into your hands faster than any traditional lender.
          </p>
        </div>

        {/* Flow steps */}
        <div className="relative">
          {/* Connector line (desktop) */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-violet-200 to-amber-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {steps.map((step, index) => (
              <div key={step.step} className="flex flex-col items-center text-center group">
                {/* Icon circle */}
                <div className={`relative w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 shadow-card group-hover:shadow-card-hover group-hover:scale-110 transition-all duration-300`}>
                  <step.icon className="w-7 h-7 text-white" />
                  <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-white border-2 border-border flex items-center justify-center">
                    <span className="text-[9px] font-bold text-foreground">{step.step}</span>
                  </div>
                </div>

                {/* Arrow (mobile) */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mb-4">
                    <ArrowRight className="w-5 h-5 text-muted-foreground rotate-90" />
                  </div>
                )}

                <h3 className="font-display font-bold text-base text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <div className="inline-flex items-center gap-3 bg-card border border-border rounded-2xl px-6 py-4 card-shadow">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-foreground/80 text-sm font-medium">
              Average approval time: <strong className="text-primary">3.8 hours</strong> — Fastest in the industry
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
