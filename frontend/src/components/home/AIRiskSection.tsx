import { Database, Cpu, BarChart3, Radio, Gauge, MapPin, FileCheck, Clock } from 'lucide-react';

const layers = [
  {
    icon: Database,
    label: 'Data Layer',
    description: 'Multi-source logistics data ingestion',
    color: 'bg-blue-500',
    items: ['FASTag Activity', 'Fuel Purchases', 'GPS Routes', 'GST Invoices'],
  },
  {
    icon: Cpu,
    label: 'ML Processing Layer',
    description: 'Real-time AI model inference',
    color: 'bg-violet-500',
    items: ['Anomaly Detection', 'Pattern Recognition', 'Risk Modeling', 'Fraud Signals'],
  },
  {
    icon: BarChart3,
    label: 'Dynamic Credit Score',
    description: 'Continuous score recalibration',
    color: 'bg-emerald-500',
    items: ['0–100 Risk Score', 'Instant Decision', 'Yield Pricing', 'Limit Setting'],
  },
];

const dataInputs = [
  {
    icon: Radio,
    title: 'FASTag Activity',
    description: 'Real-time highway toll data validates actual truck movement and route compliance.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Gauge,
    title: 'Fuel Purchase Tracking',
    description: 'Fuel card transactions confirm operational activity and fleet utilisation patterns.',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    icon: MapPin,
    title: 'GPS Route Verification',
    description: 'Live GPS data cross-validates delivery routes against invoice origin-destination pairs.',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: FileCheck,
    title: 'Invoice–Payer Validation',
    description: 'GST API integration verifies invoice authenticity and payer creditworthiness.',
    color: 'text-amber-600',
    bg: 'bg-amber-50',
  },
  {
    icon: Clock,
    title: 'Payment Delay Prediction',
    description: 'Historical payer behaviour models predict settlement probability and timing.',
    color: 'text-rose-600',
    bg: 'bg-rose-50',
  },
];

export default function AIRiskSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-violet-50 border border-violet-100 rounded-full px-4 py-1.5 mb-5">
            <Cpu className="w-3.5 h-3.5 text-violet-600" />
            <span className="text-violet-700 text-xs font-semibold tracking-wide uppercase">AI Risk Intelligence</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Underwriting Powered by{' '}
            <span style={{ background: 'linear-gradient(135deg, oklch(0.45 0.22 264), oklch(0.55 0.22 290))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Logistics Intelligence
            </span>
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Our proprietary AI engine processes 50+ data signals in real-time to generate a dynamic credit score unique to each fleet operator.
          </p>
        </div>

        {/* Vertical flow diagram */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="flex flex-col gap-0">
            {layers.map((layer, index) => (
              <div key={layer.label} className="flex flex-col items-center">
                <div className="w-full bg-card border border-border rounded-2xl p-6 card-shadow hover:card-shadow-hover transition-all duration-300 group">
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl ${layer.color} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                      <layer.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-display font-bold text-base text-foreground">{layer.label}</h3>
                        <span className="text-xs text-muted-foreground bg-secondary px-2.5 py-1 rounded-full">Layer {index + 1}</span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-3">{layer.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {layer.items.map((item) => (
                          <span key={item} className="text-xs bg-secondary text-foreground/70 px-2.5 py-1 rounded-full border border-border">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
                {index < layers.length - 1 && (
                  <div className="flex flex-col items-center py-2">
                    <div className="w-0.5 h-6 bg-gradient-to-b from-border to-primary/30" />
                    <div className="w-2 h-2 rounded-full bg-primary/40" />
                    <div className="w-0.5 h-6 bg-gradient-to-b from-primary/30 to-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Data input cards */}
        <div>
          <h3 className="font-display font-semibold text-xl text-foreground text-center mb-8">
            Data Inputs Powering the Engine
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {dataInputs.map((input) => (
              <div
                key={input.title}
                className="bg-card border border-border rounded-2xl p-5 card-shadow hover:card-shadow-hover transition-all duration-300 group text-center"
              >
                <div className={`w-10 h-10 rounded-xl ${input.bg} flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <input.icon className={`w-5 h-5 ${input.color}`} />
                </div>
                <h4 className="font-display font-semibold text-sm text-foreground mb-2">{input.title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{input.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
