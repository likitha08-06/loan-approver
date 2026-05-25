import { useState } from 'react';
import { 
  Check, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  Briefcase, 
  Home, 
  User, 
  ShieldCheck 
} from 'lucide-react';
import { Page, FAQItem } from '../types';

interface ProductsViewProps {
  onApplyWithCategory: (type: 'personal' | 'home' | 'business', defaultAmount: number) => void;
  setCurrentPage: (page: Page) => void;
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'pq-1',
    category: 'eligibility',
    question: 'What documentation is required to finalize an application?',
    answer: 'For standard personal and business loans, we require: (1) A government-issued photo ID, (2) Proof of income such as your two most recent paystubs or federal tax returns, and (3) A recent utility bill or rental agreement representing verification of address. Real-time digital connections can automatically verify most profiles without PDF uploads.'
  },
  {
    id: 'pq-2',
    category: 'repayment',
    question: 'How is my exact interest rate determined?',
    answer: 'Your custom APR rate is formulated upon proprietary credit risk modeling. Underwriting markers evaluate your credit score, household debt-to-income (DTI) margins, history of satisfactory repayments, and loan parameter variables like total requested amount and chosen repayment term length.'
  },
  {
    id: 'pq-3',
    category: 'repayment',
    question: 'Are there any fees for paying off my loan early?',
    answer: 'Absolutely not. Loan Mate supports zero prepayment penalty policies on all standard Personal, Mortgages, and Business Loan products. You can pay extra toward your principal balance or fully settle the balance early at any time, instantly cutting total compound interest overheads.'
  },
  {
    id: 'pq-4',
    category: 'application',
    question: 'Will checking my estimated rate affect my credit score?',
    answer: 'No. Our digital pre-approval rates tool relies entirely on Soft Credit Pulls, which do not show up on your credit record or affect your scores in any way. A Hard Credit Inquiry (which can cause temporary minor micro-fluctuations) only occurs after you review, accept, and choose to execute the final verified loan contract.'
  }
];

export default function ProductsView({ onApplyWithCategory, setCurrentPage }: ProductsViewProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  return (
    <div className="space-y-24 pb-16 text-left">
      
      {/* Intro Header */}
      <section className="text-center max-w-3xl mx-auto pt-10 px-4">
        <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-sky-50 text-sky-700 rounded-full text-xs font-semibold uppercase tracking-wider border border-sky-100">
          <Sparkles className="w-3.5 h-3.5" /> COMPETITIVE RATES MATRIX
        </span>
        <h1 className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-3">
          Empowering Your Ambitions with <span className="text-sky-700">Flexible Capital</span>
        </h1>
        <p className="text-slate-600 text-base sm:text-lg mt-4 leading-relaxed">
          Flexible terms, transparent rates, and fast digital processing for every life milestone. Tap into capital built carefully for your long-term empowerment.
        </p>
      </section>

      {/* Product Cards Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Personal Loans */}
        <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-sky-100 transition-all duration-300">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <User className="w-6 h-6" />
            </div>
            
            <div>
              <span className="text-xs font-bold text-sky-700 uppercase tracking-widest">PERSONAL FINANCES</span>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">Personal Loans</h3>
              <p className="text-xs text-slate-400 mt-1">Starting from 5.99% APR*</p>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed">
              Consolidate expensive card debts, cover unplanned medical events, or finance significant family milestones under one stable, low rate.
            </p>

            <ul className="space-y-3 pt-2 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Loans ranging from <strong>₹10,000 to ₹15,00,000</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Flexible terms from <strong>12 to 60 Months</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Zero pre-payment penalties</span>
              </li>
            </ul>
          </div>
 
          <div className="pt-8">
            <button
              onClick={() => onApplyWithCategory('personal', 200000)}
              className="w-full bg-sky-700 hover:bg-sky-800 text-white py-3 rounded-lg font-bold text-sm shadow-xs transition-colors cursor-pointer"
            >
              Apply Personal Loan
            </button>
          </div>
        </div>

        {/* Home Loans / Mortgages */}
        <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-sky-100 transition-all duration-300 relative overflow-hidden">
          {/* Popular Tag */}
          <div className="absolute top-4 right-4 px-2.5 py-0.5 text-2xs font-bold text-amber-700 bg-amber-50 border border-amber-100 rounded-full tracking-wider uppercase">
            Low Fixed rates
          </div>
          
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-700 flex items-center justify-center">
              <Home className="w-6 h-6" />
            </div>
            
            <div>
              <span className="text-xs font-bold text-orange-700 uppercase tracking-widest">HOME & PROPERTY</span>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-1 font-sans">Mortgages</h3>
              <p className="text-xs text-slate-400 mt-1">Starting from 4.25% Fixed*</p>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed">
              Acquire your dream space to grow or refinance high current rates into reliable modern fixed plans.
            </p>

            <ul className="space-y-3 pt-2 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Funding loans up to <strong>₹1.5 Crores</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Locked safety options for <strong>15 & 30 Yr durations</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Downpayment options as humble as <strong>3%</strong></span>
              </li>
            </ul>
          </div>
 
          <div className="pt-8">
            <button
              onClick={() => onApplyWithCategory('home', 5000000)}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-lg font-bold text-sm shadow-xs transition-colors cursor-pointer"
            >
              Get Mortgage Estimate
            </button>
          </div>
        </div>

        {/* Business Loans */}
        <div className="bg-white border border-slate-100 rounded-2xl p-8 shadow-xs flex flex-col justify-between hover:shadow-lg hover:border-sky-100 transition-all duration-300">
          <div className="space-y-6">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Briefcase className="w-6 h-6" />
            </div>
            
            <div>
              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest">COMMERCIAL CREDIT</span>
              <h3 className="font-display text-2xl font-bold text-slate-900 mt-1">Business Loans</h3>
              <p className="text-xs text-slate-400 mt-1">Starting from 7.15% Variable*</p>
            </div>

            <p className="text-sm text-slate-500 leading-relaxed">
              Expand inventory quantities, rent advanced machinery, or secure seasonal workspace capital efficiently to grow.
            </p>

            <ul className="space-y-3 pt-2 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Operational limits up to <strong>₹25,00,000</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Flexible repayment terms up to <strong>84 Months</strong></span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Interest deductible tax configurations</span>
              </li>
            </ul>
          </div>
 
          <div className="pt-8">
            <button
              onClick={() => onApplyWithCategory('business', 1500000)}
              className="w-full bg-sky-700 hover:bg-sky-800 text-white py-3 rounded-lg font-bold text-sm shadow-xs transition-colors cursor-pointer"
            >
              Explore Business Limits
            </button>
          </div>
        </div>

      </section>

      {/* Comparison Product Matrix */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Comparison Product Matrix
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            Pristine clarity. Contrast standard options face-to-face to determine the ultimate fit for your goals.
          </p>
        </div>

        <div className="bg-white border border-slate-150 rounded-2xl overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-slate-900 text-white font-display">
                  <th className="py-5 px-6 font-semibold">Core Parameter</th>
                  <th className="py-5 px-6 font-semibold">Personal Loans</th>
                  <th className="py-5 px-6 font-semibold">Mortgages & Home</th>
                  <th className="py-5 px-6 font-semibold">Business Loans</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-sans text-slate-600">
                <tr className="hover:bg-slate-50/50">
                  <td className="py-4.5 px-6 font-semibold text-slate-900">Loan Principal Limits</td>
                  <td className="py-4.5 px-6">₹10,000 to ₹15,00,000</td>
                  <td className="py-4.5 px-6">Up to ₹1.5 Crores</td>
                  <td className="py-4.5 px-6">Up to ₹25,00,000</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-4.5 px-6 font-semibold text-slate-900">Average Setup APR</td>
                  <td className="py-4.5 px-6">5.99% - 15.99% (Fixed)</td>
                  <td className="py-4.5 px-6">4.25% - 6.50% (Fixed Rate)</td>
                  <td className="py-4.5 px-6">7.15% - 11.25% (Variable)</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-4.5 px-6 font-semibold text-slate-900">Collateral Requirement</td>
                  <td className="py-4.5 px-6">Unsecured (Zero Needed)</td>
                  <td className="py-4.5 px-6">Secured by Property purchased</td>
                  <td className="py-4.5 px-6">Unsecured / Corporate Lien</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-4.5 px-6 font-semibold text-slate-900">Speed to Disbursements</td>
                  <td className="py-4.5 px-6">As brief as 24 Hours</td>
                  <td className="py-4.5 px-6">Typically 21 to 30 Days</td>
                  <td className="py-4.5 px-6">2 to 3 Business Days</td>
                </tr>
                <tr className="hover:bg-slate-50/50">
                  <td className="py-4.5 px-6 font-semibold text-slate-900">Prepayment Overcharges</td>
                  <td className="py-4.5 px-6 text-emerald-600 font-semibold flex items-center gap-1 mt-1">
                    <Check className="w-4 h-4" /> Zero Fees
                  </td>
                  <td className="py-4.5 px-6 text-emerald-600 font-semibold">
                    <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Zero Fees</span>
                  </td>
                  <td className="py-4.5 px-6 text-emerald-600 font-semibold">
                    <span className="flex items-center gap-1"><Check className="w-4 h-4" /> Zero Fees</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Accordion FAQ Area */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <HelpCircle className="w-8 h-8 text-sky-700 mx-auto mb-3" />
          <h2 className="font-display text-3xl font-bold text-slate-900 tracking-tight">
            Common Inquiries
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            Review detailed disclosures regarding our underwriting criteria, timelines, and security guidelines.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <div 
                key={item.id} 
                className="bg-white border border-slate-150 rounded-xl overflow-hidden shadow-xs hover:border-slate-200 transition-colors"
              >
                <button
                  onClick={() => toggleFaq(item.id)}
                  className="w-full flex justify-between items-center p-5 text-left font-display font-bold text-slate-900 hover:text-sky-700 cursor-pointer focus:outline-none"
                >
                  <span className="font-semibold text-sm sm:text-base leading-relaxed">{item.question}</span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-sky-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                
                {isOpen && (
                  <div className="px-5 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-50 animate-in fade-in duration-200">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA section under products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 bg-slate-900 text-white rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-md">
          <div className="space-y-2 max-w-xl">
            <h4 className="font-display text-xl sm:text-2xl font-bold">Unsure which lending instrument fits your plan?</h4>
            <p className="text-xs sm:text-sm text-slate-400">
              Our financial concierge staff is standing by to help you map terms, structure repayments, and expedite application files.
            </p>
          </div>
          <div className="flex gap-4 shrink-0">
            <button
              onClick={() => setCurrentPage('resources')}
              className="px-5 py-3 border border-slate-700 text-slate-200 text-sm font-semibold hover:border-slate-500 hover:text-white rounded-lg active:scale-98 transition-all cursor-pointer"
            >
              Contact Support
            </button>
            <button
              onClick={() => setCurrentPage('apply')}
              className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white text-sm font-bold rounded-lg shadow-sm active:scale-98 transition-all cursor-pointer"
            >
              Start Registration
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
