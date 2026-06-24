import { Link } from '@tanstack/react-router';
import { Brain, Shield, Zap, Eye, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const features = [
  {
    icon: Brain,
    title: 'AI-Powered Underwriting',
    description:
      'Proprietary ML models trained on 10M+ logistics data points for accurate risk assessment.',
  },
  {
    icon: Shield,
    title: 'Corporate-Anchor Risk Model',
    description:
      'We underwrite the corporate payer, not the fleet owner — dramatically reducing default risk.',
  },
  {
    icon: Zap,
    title: 'Sub-4-Hour Disbursal',
    description:
      'Automated approval pipeline delivers funds faster than any traditional NBFC or bank.',
  },
  {
    icon: Eye,
    title: 'Transparent Pricing',
    description:
      'No hidden fees. Our 5-3-2 model is disclosed upfront so you always know the cost.',
  },
];

export default function WhyFreightFlowSection() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 mb-6">
              <Zap className="w-3.5 h-3.5 text-primary" />
              <span className="text-primary text-xs font-semibold tracking-wide uppercase">
                Why FreightFlow
              </span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-5">
              Built for India's Logistics Reality
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              We understand the unique challenges of Indian freight operations. Our platform is designed
              from the ground up for small fleet owners who keep India's supply chain moving.
            </p>
            <div className="flex flex-col gap-5">
              {features.map((feature) => (
                <div key={feature.title} className="flex items-start gap-4 group">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-sm text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link to="/fleet-dashboard">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl px-6 shadow-blue-glow">
                  Start Your Application
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link to="/ai-risk-engine">
                <Button
                  variant="outline"
                  className="border-border text-foreground hover:bg-secondary font-semibold rounded-xl px-6"
                >
                  Explore AI Engine
                </Button>
              </Link>
            </div>
          </div>

          {/* Right visual */}
          <div className="relative">
            <div className="brand-gradient rounded-3xl p-8 text-white">
              <div className="text-sm font-semibold text-blue-200 mb-6 uppercase tracking-widest">
                Live Platform Metrics
              </div>
              <div className="grid grid-cols-2 gap-5">
                {[
                  { label: 'Invoices Processed', value: '12,847', sub: 'This month' },
                  { label: 'Avg. Risk Score', value: '78.4', sub: 'Platform average' },
                  { label: 'Capital Deployed', value: '₹48.2Cr', sub: 'Total to date' },
                  { label: 'Default Rate', value: '1.2%', sub: 'Below 2% target' },
                ].map((metric) => (
                  <div key={metric.label} className="bg-white/10 rounded-2xl p-4">
                    <div className="font-display font-bold text-2xl text-white mb-0.5">
                      {metric.value}
                    </div>
                    <div className="text-blue-100/80 text-xs font-medium">{metric.label}</div>
                    <div className="text-blue-200/50 text-[10px] mt-0.5">{metric.sub}</div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-blue-200/80 text-xs">Platform Health</span>
                  <span className="text-green-400 text-xs font-semibold">● Operational</span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2">
                  <div className="bg-green-400 h-2 rounded-full" style={{ width: '94%' }} />
                </div>
                <div className="text-blue-200/50 text-[10px] mt-1.5">
                  94% system uptime — 99.9% SLA target
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
