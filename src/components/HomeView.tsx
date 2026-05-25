import { useState, useMemo } from 'react';
import { 
  ArrowRight, 
  Info, 
  FileText, 
  ShieldCheck, 
  Coins, 
  Star, 
  ChevronLeft, 
  ChevronRight, 
  HelpCircle,
  Building 
} from 'lucide-react';
import { Page, Testimonial } from '../types';

interface HomeViewProps {
  amount: number;
  setAmount: (val: number) => void;
  term: number;
  setTerm: (val: number) => void;
  onApplyWithParams: (amount: number, term: number) => void;
  setCurrentPage: (page: Page) => void;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Founder',
    company: 'Bloom Media',
    quote: '"Loan Mate made my business expansion possible. The application was seamless and the customer support was truly professional throughout the whole process. There were no surprises."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCYB_tGh2dgfLGIFQMQznSxuff68t9mEGEkXn1Vm6_nDl3hrACZy5j0uwhAcmjiiP1Hj7jHanqNejefV94dNFIBbFkn3HKuxvaB3wBvhI2a_yx9cNh9uW_2vo4xMzhOHvZJFQml3wwzUAxm6LLqa9jVXmB6IUXvACAlA1BjO8bCrzCjFAiPhV9bydFNYD4RA_fus24huypSDlypHSJhIMvMZST9b9AS8j6Kfug166uho3kpxROmmCEBeebcrIZuooeU03sNqtQTOQ8',
    imageAlt: 'Sarah Jenkins corporate photo'
  },
  {
    id: '2',
    name: 'Michael Chen',
    role: 'Project Manager',
    company: 'Symmetric Logistics',
    quote: '"I appreciated the absolute transparency of their terms. There were no hidden fees, and I received my funds exactly when promised. Highly recommended for flexible rate personal loans."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOdlClt7RLidFGU3fcynBL3bKiJws3iftczVy2F8L3tJSnAnlP35hZ4PtOVxEkNmNJR_yJns_MrIasoL7ZY2vbQzNS5EebDe8OAxgOUNzHxBOoVJ1aDrpUbs_JPctvJxs6NxeJPtirnvzdzhmIwpE7c0YY5qP5AbBjI8wUfgbKMbVtZ3oFAYXPyO9F0L0s5_1HGeFJ68VSTIA-JE5iTik_AUXbwuPzAuWtKMVNV6DQFur139jzbNXFHOVUMybB39x4afQdCJS3Lfo',
    imageAlt: 'Michael Chen portrait'
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'CFO',
    company: 'TechSource Global',
    quote: '"The absolute best rates we could find in the commercial credit market. Their online upload portal is exceptionally easy to manage. It’s clear they value their clients\' valuable time."',
    rating: 5,
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA9J3i0tBl0JHVdhn3kPKctYEUhiAZLQ5fxBEWr5fgzqZ9aKEPbbM5w3h2IFowrRxSysAfVXWGwn9PAXWWPF2jgSHHn7e088J5MwxoqDcDKW7a3n1noLZhJx0iQXuz7mA9xdNjP58Z9nhTjmJ1D9UqsHlaUXnnF1IqI_jFgzec00HnyFRmER3TWagyWux39CGyMzjMxu7gUgEmmWYvBVtfYbue9moVPgQoJn2blMgcv-Quf6grcHSNTKx1ShWZzvBOYJWnDxzdl23U',
    imageAlt: 'Elena Rodriguez financial executive profile'
  }
];

export default function HomeView({ 
  amount, 
  setAmount, 
  term, 
  setTerm, 
  onApplyWithParams, 
  setCurrentPage 
}: HomeViewProps) {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Dynamic Monthly Payment Calculation (5.99% APR, monthly rate = 0.0599 / 12)
  const monthlyPayment = useMemo(() => {
    const annualRate = 0.0599; 
    const monthlyRate = annualRate / 12;
    // Formula: P = L[c(1 + c)^n] / [(1 + c)^n - 1]
    const p = (amount * (monthlyRate * Math.pow(1 + monthlyRate, term))) / (Math.pow(1 + monthlyRate, term) - 1);
    return isNaN(p) ? 0 : p;
  }, [amount, term]);

  const handleNextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="space-y-24 pb-16">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 md:pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 z-10 text-left">
            <span className="inline-flex items-center gap-1.5 py-1 px-3.5 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold uppercase tracking-wider border border-sky-100">
              <ShieldCheck className="w-3.5 h-3.5" /> SECURE LENDING SOLUTIONS
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
              Empowering Your <br className="hidden sm:inline" />
              Ambitions with <span className="text-sky-700">Loan Mate</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed">
              Get the funding you need with fully transparent terms, competitive rates, and a frictionless review design. Your long-term financial safety is our highest priority.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => setCurrentPage('apply')}
                className="inline-flex items-center justify-center bg-sky-700 text-white h-13 px-8 rounded-lg font-bold text-sm tracking-wide shadow-md hover:bg-sky-800 hover:shadow-lg active:scale-98 transition-all cursor-pointer"
              >
                Start Free Application
              </button>
              <button
                onClick={() => setCurrentPage('products')}
                className="inline-flex items-center justify-center border border-slate-300 text-slate-700 h-13 px-8 rounded-lg font-bold text-sm hover:bg-slate-50 active:scale-98 transition-all cursor-pointer"
              >
                View Rates & Products
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-5 relative">
            <div className="w-full h-[320px] sm:h-[420px] rounded-2xl overflow-hidden shadow-2xl border border-slate-100 bg-slate-50">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQyXTxnn98bRuScwro8930pMziGRRQbhFASM6Rww16zEkpjg-uKPLDgflzjdBh7xKNRJgH8DHAE_8siun9jB2Hrb_9NTQMV3rMAY7rUkyzLQwH1mApN4ji0tCsLwYCYr08TIZFuxYUzjM78nrb4Phm8tSpQyli-a6QE_0xcUW_B-PjZIZL94BXRiVZi6Bmvj2Y-yiQnHvLg5l2dt5fqjpMq8nw2if2nzPFJUceQZFGrizB3Bg0EoIPSbNfQKA2kRT7fo78tr3101g" 
                alt="Loan Mate Boardroom Meeting Dusk Executive City View" 
                className="w-full h-full object-cover grayscale-10 hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Ambient background glow */}
            <div className="absolute -z-10 -bottom-6 -left-6 w-48 h-48 bg-sky-100 rounded-full blur-2xl opacity-50" />
          </div>

        </div>
      </section>

      {/* Loan Payment Calculator */}
      <section className="py-16 bg-slate-50 border-y border-slate-100 rounded-2xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
              Estimate Your Payments
            </h2>
            <p className="text-sm sm:text-base text-slate-500 mt-2">
              Adjust the sliders below to see standard estimates perfectly mapped for your budgets.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-10 rounded-2xl shadow-xs border border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Sliders Container */}
            <div className="lg:col-span-8 space-y-8 text-left">
              
              {/* Amount slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-600 tracking-wide uppercase">Loan Amount</span>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-sky-700">
                    ₹{amount.toLocaleString('en-IN')}
                  </span>
                </div>
                <input 
                  type="range"
                  min="10000"
                  max="5000000"
                  step="10000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-700"
                />
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>₹10,000</span>
                  <span>₹50,00,000 (50 Lakhs)</span>
                </div>
              </div>

              {/* Term slider */}
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-600 tracking-wide uppercase">Loan Term (Months)</span>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-sky-700">
                    {term} Months
                  </span>
                </div>
                <input 
                  type="range"
                  min="12"
                  max="84"
                  step="12"
                  value={term}
                  onChange={(e) => setTerm(Number(e.target.value))}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-700"
                />
                <div className="flex justify-between text-xs text-slate-400 font-semibold">
                  <span>12 Months (1 Yr)</span>
                  <span>84 Months (7 Yrs)</span>
                </div>
              </div>

              {/* Disclaimer */}
              <div className="p-4 bg-sky-50/50 rounded-xl border border-sky-100 flex items-start gap-3">
                <Info className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                <p className="text-xs sm:text-sm text-sky-900 leading-relaxed">
                  <strong>Estimated rate of 5.99% APR</strong> applies based on credit history. Custom underwriting occurs immediately upon application. Soft credit query only, guaranteed to cause no negative score marks.
                </p>
              </div>

            </div>

            {/* Right Result Banner */}
            <div className="lg:col-span-4 bg-slate-900 text-white rounded-xl p-8 flex flex-col justify-between text-center relative overflow-hidden shadow-lg">
              <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/5 rounded-full -mr-16 -mt-16" />
              
              <div className="space-y-2 relative">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Monthly Payment</span>
                <div className="font-display text-4xl sm:text-5xl font-black text-emerald-400">
                  ₹{monthlyPayment.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </div>
              </div>

              <div className="space-y-4 pt-8 relative">
                <button
                  onClick={() => onApplyWithParams(amount, term)}
                  className="w-full bg-sky-500 hover:bg-sky-600 text-white h-12 rounded-lg font-bold text-sm shadow-md transition-all active:scale-97 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  Get Pre-Approved <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-xxs text-slate-400 leading-normal">
                  Requires less than 5 minutes. Real instant scoring decision.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Fast, Simple, Transparent Step Flow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold text-sky-700 uppercase tracking-widest">HOW IT WORKS</span>
          <h2 className="font-display text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Fast. Simple. Transparent.
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-2">
            Get your approval review started and receive disbursements in as brief as 24 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1 */}
          <div className="relative p-8 bg-white border border-slate-100 rounded-2xl hover:shadow-lg transition-all duration-300 text-left group">
            <span className="absolute right-6 top-6 text-5xl font-black text-slate-100 group-hover:text-sky-50 transition-colors">01</span>
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center mb-6">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Online Application</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Complete our secure online form in less than 5 minutes. Tell us about your goals, amounts, and funding milestones.
            </p>
          </div>

          {/* Card 2 */}
          <div className="relative p-8 bg-white border border-slate-100 rounded-2xl hover:shadow-lg transition-all duration-300 text-left group">
            <span className="absolute right-6 top-6 text-5xl font-black text-slate-100 group-hover:text-sky-50 transition-colors">02</span>
            <div className="w-12 h-12 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-6">
              <Star className="w-6 h-6 animate-pulse" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Fast Review Decision</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Our secure scoring checks evaluate instantly. A dedicated loan management advisor verifies your profile parameters inside minutes.
            </p>
          </div>

          {/* Card 3 */}
          <div className="relative p-8 bg-white border border-slate-100 rounded-2xl hover:shadow-lg transition-all duration-300 text-left group">
            <span className="absolute right-6 top-6 text-5xl font-black text-slate-100 group-hover:text-sky-50 transition-colors">03</span>
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-6">
              <Coins className="w-6 h-6" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-2">Instant Funding</h3>
            <p className="text-sm text-slate-500 leading-relaxed">
              Upon your digital signatures and final authorization, funds dispatch directly into your checking account within one business day.
            </p>
          </div>

        </div>
      </section>

      {/* Customer Testimonials Slider */}
      <section className="py-16 bg-slate-900 text-white rounded-2xl relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-sky-500/5 rounded-full -mr-40 -mt-40 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 sm:px-12 relative">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-6 text-left">
            <div>
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">CLIENT VERDICTS</span>
              <h2 className="font-display text-3xl font-bold text-white tracking-tight mt-1 animate-fade-in">
                Trusted by 50,000+ Clients
              </h2>
              <p className="text-slate-400 text-sm sm:text-base mt-2">
                Helping modern households and growth enterprises scale responsibly.
              </p>
            </div>

            {/* Slider Buttons */}
            <div className="flex gap-3">
              <button
                onClick={handlePrevTestimonial}
                className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-slate-800 transition-colors text-slate-300 hover:text-white cursor-pointer focus:outline-none"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNextTestimonial}
                className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center hover:bg-slate-800 transition-colors text-slate-300 hover:text-white cursor-pointer focus:outline-none"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Testimonial Active Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center text-left py-4">
            
            {/* Avatar Column */}
            <div className="lg:col-span-3 flex justify-center lg:justify-start">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-4 border-slate-800 bg-slate-800 shrink-0">
                <img 
                  src={TESTIMONIALS[activeTestimonial].avatar} 
                  alt={TESTIMONIALS[activeTestimonial].imageAlt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            {/* Quote and Profile detail */}
            <div className="lg:col-span-9 space-y-5">
              {/* Stars rendering */}
              <div className="flex text-amber-400 gap-1">
                {[...Array(TESTIMONIALS[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 stroke-amber-400" />
                ))}
              </div>
              
              <blockquote className="font-display text-lg sm:text-xl md:text-2xl font-medium text-slate-100 leading-normal italic py-1">
                {TESTIMONIALS[activeTestimonial].quote}
              </blockquote>

              <div className="border-t border-slate-800 pt-4 flex sm:items-center justify-between flex-wrap gap-2 text-slate-400">
                <div>
                  <h4 className="text-base font-bold text-white">
                    {TESTIMONIALS[activeTestimonial].name}
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {TESTIMONIALS[activeTestimonial].role}, {TESTIMONIALS[activeTestimonial].company}
                  </p>
                </div>
                <span className="text-xs px-2.5 py-1 bg-slate-800 border border-slate-700/50 rounded-full text-slate-300 font-semibold uppercase tracking-wide flex items-center gap-1">
                  <Building className="w-3 h-3 text-sky-400" /> Verified Trust Partner
                </span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Call to Action layout box */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-sky-50 rounded-3xl p-8 sm:p-12 text-center border border-sky-100 relative overflow-hidden">
          
          {/* Subtle backgrounds graphics */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-200/20 rounded-full -mr-32 -mt-32 pointer-events-none blur-xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-sky-200/20 rounded-full -ml-24 -mb-24 pointer-events-none blur-xl" />
          
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight mb-4 relative z-10">
            Ready to Take the Next Step?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto mb-8 relative z-10 leading-relaxed">
            Apply online in less than 5 minutes. No endless paperwork stacks, no application processing fees, simply guaranteed transparency and immediate review.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <button
              onClick={() => setCurrentPage('apply')}
              className="px-8 py-3.5 bg-sky-700 text-white rounded-lg font-bold text-sm tracking-wide shadow-md hover:bg-sky-800 hover:shadow-lg active:scale-98 hover:scale-[1.01] transition-all cursor-pointer"
            >
              Start Your Application
            </button>
            <button
              onClick={() => setCurrentPage('resources')}
              className="px-8 py-3.5 bg-white text-sky-700 border border-sky-200 rounded-lg font-bold text-sm hover:bg-sky-50 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4 text-sky-600" /> Speak with an Expert
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}
