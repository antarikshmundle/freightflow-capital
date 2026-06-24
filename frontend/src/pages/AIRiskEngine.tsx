import { Link } from '@tanstack/react-router';
import { Brain, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import DataPipelineSection from '../components/ai-risk/DataPipelineSection';
import ScoringSection from '../components/ai-risk/ScoringSection';
import FraudPreventionSection from '../components/ai-risk/FraudPreventionSection';

export default function AIRiskEngine() {
  return (
    <>
      {/* Hero */}
      <section className="brand-gradient pt-28 pb-20 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Brain className="w-3.5 h-3.5 text-blue-200" />
              <span className="text-blue-100 text-xs font-semibold tracking-wide uppercase">
                AI Risk Engine
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-5 leading-tight">
              The Intelligence Behind Every Financing Decision
            </h1>
            <p className="text-blue-100/80 text-lg leading-relaxed mb-8 max-w-2xl">
              Our proprietary AI engine processes real-time logistics data to generate dynamic credit
              scores, detect fraud, and predict payment behaviour — all in milliseconds.
            </p>
            <div className="flex flex-wrap gap-6">
              {[
                { label: '50+', sub: 'Data signals processed' },
                { label: '<200ms', sub: 'Scoring latency' },
                { label: '94.7%', sub: 'Prediction accuracy' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-display font-bold text-3xl text-white">{stat.label}</div>
                  <div className="text-blue-200/70 text-xs font-medium mt-0.5">{stat.sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <DataPipelineSection />
      <ScoringSection />
      <FraudPreventionSection />

      {/* CTA */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-foreground mb-4">
            Ready to Experience AI-Powered Financing?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
            Upload your first invoice and see our AI engine in action.
          </p>
          <Link to="/fleet-dashboard">
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl px-8 py-3 shadow-blue-glow">
              Try the Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </>
  );
}
