import { Link } from '@tanstack/react-router';
import { Zap, Mail, Phone, MapPin, Heart } from 'lucide-react';

const footerLinks = {
  Platform: [
    { label: 'Home', path: '/' },
    { label: 'AI Risk Engine', path: '/ai-risk-engine' },
    { label: 'Fleet Dashboard', path: '/fleet-dashboard' },
  ],
  Investors: [
    { label: 'Investor Portal', path: '/investor' },
    { label: 'Contact Us', path: '/contact' },
  ],
};

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'freightflow-capital'
  );

  return (
    <footer className="brand-gradient text-white">
      <div className="container mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-display font-bold text-lg leading-none">FreightFlow Capital</div>
                <div className="text-xs text-blue-200 tracking-widest uppercase mt-0.5">
                  AI-Powered Invoice Finance
                </div>
              </div>
            </div>
            <p className="text-blue-100/80 text-sm leading-relaxed max-w-xs">
              Building financial rails for India's logistics backbone. Instant working capital for fleet
              owners through AI-driven invoice underwriting.
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <div className="flex items-center gap-2 text-blue-100/70 text-sm">
                <Mail className="w-4 h-4 text-blue-300" />
                <span>hello@freightflowcapital.in</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100/70 text-sm">
                <Phone className="w-4 h-4 text-blue-300" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2 text-blue-100/70 text-sm">
                <MapPin className="w-4 h-4 text-blue-300" />
                <span>Mumbai, Maharashtra, India</span>
              </div>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-display font-semibold text-sm uppercase tracking-widest text-blue-200 mb-4">
                {section}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {links.map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-blue-100/70 hover:text-white text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-100/50 text-xs">
            © {year} FreightFlow Capital. All rights reserved. For demonstration purposes only.
          </p>
          <p className="text-blue-100/50 text-xs flex items-center gap-1">
            Built with <Heart className="w-3 h-3 text-red-400 fill-red-400 mx-0.5" /> using{' '}
            <a
              href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-300 hover:text-white transition-colors ml-0.5"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
