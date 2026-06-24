import { Radio, Fuel, MapPin, FileText, ArrowRight, Database } from 'lucide-react';

const sources = [
  { icon: Radio, label: 'FASTag API', sub: 'NHAI toll data', color: 'bg-blue-500' },
  { icon: Fuel, label: 'Fuel Cards', sub: 'HPCL / BPCL', color: 'bg-orange-500' },
  { icon: MapPin, label: 'GPS Telematics', sub: 'Live route data', color: 'bg-emerald-500' },
  { icon: FileText, label: 'GST Portal', sub: 'Invoice validation', color: 'bg-violet-500' },
];

export default function DataPipelineSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-5">
            <Database className="w-3.5 h-3.5 text-blue-600" />
            <span className="text-blue-700 text-xs font-semibold tracking-wide uppercase">Data Ingestion Pipeline</span>
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Real-Time Data Ingestion
          </h2>
          <p className="text-muted-foreground text-base leading-relaxed">
            Our pipeline continuously ingests data from four primary sources, normalises it, and feeds it into the ML engine for scoring.
          </p>
        </div>

        {/* Pipeline visual */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-0">
            {/* Sources */}
            <div className="flex flex-col gap-3 w-full lg:w-auto">
              {sources.map((source) => (
                <div key={source.label} className="flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 card-shadow min-w-[180px]">
                  <div className={`w-9 h-9 rounded-lg ${source.color} flex items-center justify-center flex-shrink-0`}>
                    <source.icon className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">{source.label}</div>
                    <div className="text-muted-foreground text-xs">{source.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Arrow */}
            <div className="flex lg:flex-col items-center gap-2 px-6 lg:px-8">
              <div className="flex-1 lg:flex-none h-0.5 lg:h-16 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-border to-primary/40 w-full" />
              <ArrowRight className="w-5 h-5 text-primary rotate-0 lg:rotate-90 flex-shrink-0" />
              <div className="flex-1 lg:flex-none h-0.5 lg:h-16 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-primary/40 to-border w-full" />
            </div>

            {/* ML Engine */}
            <div className="brand-gradient rounded-2xl p-6 text-white text-center min-w-[200px] shadow-blue-glow">
              <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-3">
                <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.22 4.22l2.12 2.12M17.66 17.66l2.12 2.12M4.22 19.78l2.12-2.12M17.66 6.34l2.12-2.12" />
                </svg>
              </div>
              <div className="font-display font-bold text-base mb-1">ML Engine</div>
              <div className="text-blue-200/80 text-xs">Real-time inference</div>
              <div className="mt-3 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                <span className="text-green-300 text-xs">Processing</span>
              </div>
            </div>

            {/* Arrow */}
            <div className="flex lg:flex-col items-center gap-2 px-6 lg:px-8">
              <div className="flex-1 lg:flex-none h-0.5 lg:h-16 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-border to-primary/40 w-full" />
              <ArrowRight className="w-5 h-5 text-primary rotate-0 lg:rotate-90 flex-shrink-0" />
              <div className="flex-1 lg:flex-none h-0.5 lg:h-16 lg:w-0.5 bg-gradient-to-r lg:bg-gradient-to-b from-primary/40 to-border w-full" />
            </div>

            {/* Output */}
            <div className="bg-card border-2 border-primary/30 rounded-2xl p-6 text-center min-w-[180px] card-shadow">
              <div className="font-display font-bold text-4xl text-primary mb-1">87</div>
              <div className="text-foreground/70 text-sm font-medium mb-1">Risk Score</div>
              <div className="text-green-600 text-xs font-semibold">● Low Risk</div>
              <div className="mt-3 text-xs text-muted-foreground">Generated in 180ms</div>
            </div>
          </div>

          {/* Pipeline steps */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { step: '1', title: 'Ingest', desc: 'Raw data collected from APIs and normalised into structured format.' },
              { step: '2', title: 'Process', desc: 'Feature engineering extracts 50+ signals from raw logistics data.' },
              { step: '3', title: 'Score', desc: 'Gradient boosting model outputs a 0–100 risk score in real-time.' },
            ].map((item) => (
              <div key={item.step} className="bg-card border border-border rounded-xl p-5 card-shadow">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                  <span className="font-display font-bold text-sm text-primary">{item.step}</span>
                </div>
                <h4 className="font-display font-semibold text-sm text-foreground mb-1.5">{item.title}</h4>
                <p className="text-muted-foreground text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
