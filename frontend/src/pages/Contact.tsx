import ContactForm from '../components/contact/ContactForm';
import { Mail, Phone, MapPin, MessageSquare } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email Us',
    value: 'hello@freightflowcapital.in',
    sub: 'We reply within 24 hours',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    icon: Phone,
    label: 'Call Us',
    value: '+91 98765 43210',
    sub: 'Mon–Fri, 9am–6pm IST',
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
  {
    icon: MapPin,
    label: 'Visit Us',
    value: 'Mumbai, Maharashtra',
    sub: 'India — 400001',
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="brand-gradient pt-28 pb-16 text-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <MessageSquare className="w-3.5 h-3.5 text-blue-200" />
              <span className="text-blue-100 text-xs font-semibold tracking-wide uppercase">
                Contact Us
              </span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl text-white mb-4 leading-tight">
              Get in Touch
            </h1>
            <p className="text-blue-100/80 text-lg leading-relaxed">
              Whether you're a fleet owner looking for working capital or an investor seeking yield,
              we'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 sm:px-6 py-14">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact info */}
          <div className="flex flex-col gap-5">
            <h2 className="font-display font-bold text-xl text-foreground mb-2">Contact Information</h2>
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="bg-card border border-border rounded-2xl p-5 card-shadow flex items-start gap-4"
              >
                <div className={`w-10 h-10 rounded-xl ${info.bg} flex items-center justify-center flex-shrink-0`}>
                  <info.icon className={`w-5 h-5 ${info.color}`} />
                </div>
                <div>
                  <div className="text-muted-foreground text-xs font-medium mb-0.5">{info.label}</div>
                  <div className="font-display font-semibold text-sm text-foreground">{info.value}</div>
                  <div className="text-muted-foreground text-xs mt-0.5">{info.sub}</div>
                </div>
              </div>
            ))}

            {/* Response time */}
            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-5 mt-2">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-primary text-sm font-semibold">We're Online</span>
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Our team typically responds within 2–4 business hours during working days.
              </p>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
