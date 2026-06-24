import { useState, useMemo } from 'react';
import { TrendingUp, Search, BadgeCheck } from 'lucide-react';
import { Input } from '@/components/ui/input';
import InvoiceListingCard from '../components/investor/InvoiceListingCard';
import PortfolioSummary from '../components/investor/PortfolioSummary';

interface InvoiceListing {
  id: string;
  payer: string;
  sector: string;
  amount: string;
  amountNum: number;
  riskScore: number;
  yieldStr: string;
  yieldNum: number;
  duration: string;
  durationDays: number;
  invested: boolean;
}

function generateListings(): InvoiceListing[] {
  const payers = [
    { name: 'Reliance Industries Ltd', sector: 'Energy & Petrochemicals' },
    { name: 'Tata Steel Limited', sector: 'Steel & Manufacturing' },
    { name: 'Mahindra Logistics', sector: 'Logistics & Supply Chain' },
    { name: 'Flipkart Pvt Ltd', sector: 'E-Commerce' },
    { name: 'Amazon Seller Services', sector: 'E-Commerce' },
    { name: 'Delhivery Limited', sector: 'Logistics & Supply Chain' },
  ];
  return payers.map((p, i) => {
    const amountNum = Math.floor(Math.random() * 15) + 5;
    const durationDays = [60, 75, 90][Math.floor(Math.random() * 3)];
    const riskScore = Math.floor(Math.random() * 25) + 70;
    const yieldNum = parseFloat((12 + Math.random() * 2).toFixed(1));
    return {
      id: `FF-INV-${2024 + i}`,
      payer: p.name,
      sector: p.sector,
      amount: `₹${amountNum}.${Math.floor(Math.random() * 9)}L`,
      amountNum,
      riskScore,
      yieldStr: `${yieldNum}%`,
      yieldNum,
      duration: `${durationDays} days`,
      durationDays,
      invested: false,
    };
  });
}

export default function Investor() {
  const [listings, setListings] = useState<InvoiceListing[]>(() => generateListings());
  const [search, setSearch] = useState('');

  const totalInvested = useMemo(
    () => listings.filter((l) => l.invested).reduce((sum, l) => sum + l.amountNum, 0),
    [listings]
  );

  const expectedReturns = useMemo(
    () =>
      listings
        .filter((l) => l.invested)
        .reduce((sum, l) => sum + l.amountNum * (l.yieldNum / 100) * (l.durationDays / 365), 0),
    [listings]
  );

  const handleInvest = (id: string) => {
    setListings((prev) => prev.map((l) => (l.id === id ? { ...l, invested: true } : l)));
  };

  const filtered = listings.filter(
    (l) =>
      l.payer.toLowerCase().includes(search.toLowerCase()) ||
      l.sector.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="brand-gradient pt-28 pb-16 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <TrendingUp className="w-3.5 h-3.5 text-blue-200" />
              <span className="text-blue-100 text-xs font-semibold tracking-wide uppercase">
                Investor Portal
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4 leading-tight">
              Earn 12–14% Returns on Logistics Debt Notes
            </h1>
            <p className="text-blue-100/80 text-lg leading-relaxed">
              Invest in verified corporate-backed freight invoices. Short duration, high yield, AI-underwritten risk.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-12">
        {/* Portfolio summary */}
        <PortfolioSummary totalInvested={totalInvested} expectedReturns={expectedReturns} />

        {/* Listings header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-12 mb-6">
          <div>
            <h2 className="font-display font-bold text-2xl text-foreground">Available Opportunities</h2>
            <p className="text-muted-foreground text-sm mt-1">
              {filtered.filter((l) => !l.invested).length} active listings
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by payer or sector..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 rounded-xl border-border"
            />
          </div>
        </div>

        {/* Listings grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map((listing) => (
            <InvoiceListingCard
              key={listing.id}
              id={listing.id}
              payer={listing.payer}
              sector={listing.sector}
              amount={listing.amount}
              riskScore={listing.riskScore}
              yieldStr={listing.yieldStr}
              duration={listing.duration}
              invested={listing.invested}
              onInvest={handleInvest}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <BadgeCheck className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground font-medium">No listings match your search.</p>
          </div>
        )}

        {/* Disclaimer */}
        <div className="mt-12 bg-secondary/50 border border-border rounded-2xl p-5">
          <p className="text-muted-foreground text-xs leading-relaxed text-center">
            <strong className="text-foreground">Demo Only:</strong> All investment listings, yields, and portfolio data shown are simulated for demonstration purposes. This is not a real investment offer. Past performance does not guarantee future returns.
          </p>
        </div>
      </div>
    </div>
  );
}
