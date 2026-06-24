import { Link } from '@tanstack/react-router';
import { ArrowRight, TrendingUp, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const stats = [
  { value: '₹2Cr+', label: 'Disbursed Daily' },
  { value: '< 4hrs', label: 'Approval Time' },
  { value: '98%', label: 'Repayment Rate' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-bg.dim_1600x900.png"
          alt="AI logistics network"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 hero-overlay" />
        {/* Decorative grid */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(oklch(0.7 0.15 264 / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(0.7 0.15 264 / 0.3) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* Gradient fallback background */}
      <div className="absolute inset-0 brand-gradient -z-10" />

      <div className="relative container mx-auto px-4 sm:px-6 pt-24 pb-16">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white/90 text-xs font-medium tracking-wide">
              AI-Powered Invoice Financing Platform
            </span>
          </div>

          {/* Headline */}
          <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.1] tracking-tight mb-6 animate-slide-up">
            AI-Powered Working Capital for{' '}
            <span style={{ color: 'oklch(0.85 0.15 200)' }}>India's Logistics Backbone</span>
          </h1>

          {/* Subtext */}
          <p className="text-blue-100/85 text-lg sm:text-xl leading-relaxed mb-10 max-w-2xl animate-slide-up-delay-1">
            Instant liquidity against verified corporate invoices using AI-driven underwriting.
            Empowering small fleet owners with working capital in under 4 hours.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 mb-16 animate-slide-up-delay-2">
            <Link to="/fleet-dashboard">
              <Button
                size="lg"
                className="bg-white text-primary hover:bg-blue-50 font-bold rounded-2xl px-8 py-6 text-base shadow-blue-glow transition-all duration-300 hover:shadow-card-hover hover:scale-105 w-full sm:w-auto"
              >
                <Zap className="w-5 h-5 mr-2" />
                Get Instant Liquidity
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <Link to="/investor">
              <Button
                size="lg"
                variant="outline"
                className="border-white/40 text-white hover:bg-white/10 hover:border-white/60 font-semibold rounded-2xl px-8 py-6 text-base backdrop-blur-sm transition-all duration-300 w-full sm:w-auto"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Become an Investor
              </Button>
            </Link>
          </div>

          {/* Stats */}
          <div className="flex flex-wrap gap-8 animate-slide-up-delay-3">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-display font-bold text-2xl text-white">{stat.value}</span>
                <span className="text-blue-200/70 text-xs font-medium tracking-wide mt-0.5">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Floating card */}
        <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden xl:block animate-fade-in">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 w-64 shadow-blue-glow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-green-400/20 flex items-center justify-center">
                <Shield className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="text-white font-semibold text-sm">AI Risk Score</div>
                <div className="text-blue-200/70 text-xs">Live Assessment</div>
              </div>
            </div>
            <div className="text-4xl font-display font-bold text-white mb-1">
              87<span className="text-lg text-blue-200/70">/100</span>
            </div>
            <div className="text-green-400 text-xs font-medium mb-3">● Low Risk — Approved</div>
            <div className="w-full bg-white/10 rounded-full h-1.5">
              <div className="bg-green-400 h-1.5 rounded-full" style={{ width: '87%' }} />
            </div>
            <div className="mt-4 pt-4 border-t border-white/10 flex justify-between text-xs text-blue-200/60">
              <span>Invoice: ₹8.5L</span>
              <span>Yield: 13.2%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 80L1440 80L1440 40C1200 80 960 0 720 40C480 80 240 0 0 40L0 80Z"
            fill="oklch(0.98 0.005 240)"
          />
        </svg>
      </div>
    </section>
  );
}
