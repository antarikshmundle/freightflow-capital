import { useState } from 'react';
import { CheckCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

interface FormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  message: string;
}

const initialForm: FormData = {
  name: '',
  company: '',
  email: '',
  phone: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = 'Enter a valid email address';
    if (!form.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="bg-card border border-emerald-200 rounded-2xl p-10 card-shadow flex flex-col items-center justify-center text-center min-h-[400px]">
        <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center mb-5">
          <CheckCircle className="w-8 h-8 text-emerald-600" />
        </div>
        <h3 className="font-display font-bold text-2xl text-foreground mb-3">Message Sent!</h3>
        <p className="text-muted-foreground text-base leading-relaxed max-w-sm mb-6">
          Thank you for reaching out, <strong className="text-foreground">{form.name}</strong>. Our team will get back to you within 24 hours.
        </p>
        <Button
          variant="outline"
          onClick={() => {
            setSubmitted(false);
            setForm(initialForm);
          }}
          className="rounded-xl border-border"
        >
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-8 card-shadow">
      <h2 className="font-display font-bold text-xl text-foreground mb-6">Send Us a Message</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Name */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="name" className="text-sm font-medium text-foreground">
              Full Name <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Rajesh Kumar"
              value={form.name}
              onChange={(e) => handleChange('name', e.target.value)}
              className={`rounded-xl ${errors.name ? 'border-red-400 focus-visible:ring-red-400' : 'border-border'}`}
            />
            {errors.name && <p className="text-red-500 text-xs">{errors.name}</p>}
          </div>

          {/* Company */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="company" className="text-sm font-medium text-foreground">
              Company Name
            </Label>
            <Input
              id="company"
              placeholder="Kumar Logistics Pvt Ltd"
              value={form.company}
              onChange={(e) => handleChange('company', e.target.value)}
              className="rounded-xl border-border"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Email */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="email" className="text-sm font-medium text-foreground">
              Email Address <span className="text-red-500">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="rajesh@kumarlogistics.in"
              value={form.email}
              onChange={(e) => handleChange('email', e.target.value)}
              className={`rounded-xl ${errors.email ? 'border-red-400 focus-visible:ring-red-400' : 'border-border'}`}
            />
            {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="phone" className="text-sm font-medium text-foreground">
              Phone Number
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+91 98765 43210"
              value={form.phone}
              onChange={(e) => handleChange('phone', e.target.value)}
              className="rounded-xl border-border"
            />
          </div>
        </div>

        {/* Message */}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="message" className="text-sm font-medium text-foreground">
            Message <span className="text-red-500">*</span>
          </Label>
          <Textarea
            id="message"
            placeholder="Tell us about your fleet size, invoice volumes, or investment interest..."
            value={form.message}
            onChange={(e) => handleChange('message', e.target.value)}
            rows={5}
            className={`rounded-xl resize-none ${errors.message ? 'border-red-400 focus-visible:ring-red-400' : 'border-border'}`}
          />
          {errors.message && <p className="text-red-500 text-xs">{errors.message}</p>}
        </div>

        <Button
          type="submit"
          disabled={submitting}
          className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl py-3 shadow-blue-glow mt-1"
        >
          {submitting ? (
            <span className="flex items-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Sending...
            </span>
          ) : (
            <span className="flex items-center gap-2">
              <Send className="w-4 h-4" />
              Send Message
            </span>
          )}
        </Button>
      </form>
    </div>
  );
}
