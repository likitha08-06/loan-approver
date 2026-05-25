import { useState, useMemo, FormEvent } from 'react';
import { 
  Search, 
  HelpCircle, 
  MessageSquare, 
  Mail, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  Check, 
  Flame, 
  Sparkles,
  PhoneCall,
  Bot
} from 'lucide-react';
import { FAQItem } from '../types';

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'res-faq-1',
    category: 'application',
    question: 'How long does the entire application process take?',
    answer: 'Our pre-approval calculation and document review parameters are fully automated. Filling out the request takes less than 5 minutes. Initial scoring pre-approval triggers instantly, and our loan management concierges confirm locks and coordinate final deposits within 24 hours.'
  },
  {
    id: 'res-faq-2',
    category: 'eligibility',
    question: 'What credit score guidelines do you look for?',
    answer: 'While credit profile ratings are verified, Loan Mate takes pride in holistic scoring parameters. We look closely at household debt ratios, income streams, stable occupancy trends, and business performance metrics. We welcome applicants with fair credit profiles.'
  },
  {
    id: 'res-faq-3',
    category: 'repayment',
    question: 'How do I schedule and make monthly loan payments?',
    answer: 'Payments are managed seamlessly inside our automated client portal. You can schedule automatic Autopay payments via checking accounts (which qualifies most personal loans for a 0.25% APR rate reduction incentive) or submit custom manual payments via bank wires, ACH transfers, or digital checks.'
  },
  {
    id: 'res-faq-4',
    category: 'application',
    question: 'Can I apply for multiple financial products simultaneously?',
    answer: 'Generally, we advise completing and deploying one funding ticket before opening subsequent requests. If you have active commercial growth operations requiring concurrent business loans alongside a private mortgage, our team will configure customized hybrid lending portfolios to accommodate your capital demands safely.'
  },
  {
    id: 'res-faq-5',
    category: 'repayment',
    question: 'What should I do if I experience temporary financial hardships?',
    answer: 'Get in touch immediately. Loan Mate values long-term personal safety above all. We offer resilient hardship mitigation programs, including temporary payment extensions, custom principal forbearance packages, and adjustable repayment restructures. We do not assess penalties if you report status before a due date.'
  }
];

export default function ResourcesView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'application' | 'repayment' | 'eligibility'>('all');
  const [openFaq, setOpenFaq] = useState<string | null>(null);

  // Contact Form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactTopic, setContactTopic] = useState('loan-status');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactCaseToken, setContactCaseToken] = useState('');
  const [contactError, setContactError] = useState('');

  // AI Support Agent State Variables
  const [aiInput, setAiInput] = useState('');
  const [aiHistory, setAiHistory] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    { role: 'assistant', text: 'Namaste! Welcome to Loan Mate. I am your certified Intelligent Loan Advisor. Ask me anything about Personal Loans (up to ₹15 Lakhs), Home Loans (up to ₹1.5 Crores), or Business Loans (up to ₹25 Lakhs) in India, and I will calculate EMIs and provide recommendations instantly!' }
  ]);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  const sendAiQuery = async (queryText: string) => {
    if (!queryText.trim() || aiLoading) return;
    
    setAiLoading(true);
    setAiError('');
    
    const updatedHistory = [...aiHistory, { role: 'user' as const, text: queryText }];
    setAiHistory(updatedHistory);
    setAiInput('');

    try {
      const response = await fetch('/api/support/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: queryText,
          history: updatedHistory.slice(0, -1)
        })
      });

      if (!response.ok) {
        throw new Error('Trouble communicating with our remote underwriting system.');
      }
      const data = await response.json();
      setAiHistory(prev => [...prev, { role: 'assistant' as const, text: data.reply }]);
    } catch (err: any) {
      setAiError(err.message || 'System connectivity glitch transpired. Let us retry.');
    } finally {
      setAiLoading(false);
    }
  };

  // Handle accordion toggling
  const toggleFaq = (id: string) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  // Filtered FAQs based on category & search text query
  const filteredFaqs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchSearch = 
        item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
        item.answer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [searchQuery, selectedCategory]);

  // Submit Contact Support Case
  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactError('');

    if (!contactName.trim()) {
      setContactError('Please state your full name.');
      return;
    }
    if (!contactEmail.includes('@')) {
      setContactError('Please state a valid email address.');
      return;
    }
    if (!contactMessage.trim() || contactMessage.length < 15) {
      setContactError('Please supply a descriptive support question (at least 15 characters).');
      return;
    }

    // Success response setup
    const randomTicketNum = Math.floor(100000 + Math.random() * 900000);
    setContactCaseToken(`TKT-${randomTicketNum}`);
    setContactSuccess(true);
  };

  return (
    <div className="space-y-24 pb-16 text-left">
      
      {/* Search Help Banner */}
      <section className="bg-slate-50 border-b border-slate-100 py-16 rounded-2xl">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-sky-100 text-sky-850 rounded-full text-xs font-semibold uppercase tracking-wider border border-sky-200">
            <Sparkles className="w-3.5 h-3.5" /> SECURE HELP DESK
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-3">
            How Can We Support Your Capital Objectives?
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-2 max-w-xl mx-auto">
            Search our curated intelligence base or establish a direct communication case with active specialists.
          </p>

          {/* Search bar input */}
          <div className="mt-8 relative max-w-lg mx-auto bg-white rounded-xl shadow-xs border border-slate-200 overflow-hidden flex items-center px-4">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input 
              type="text"
              placeholder="Search loans, APRs, eligibility checks, prepayment guidelines..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-4.5 px-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* AI Lounge Segment */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden flex flex-col lg:flex-row gap-10">
          <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full -mr-32 -mt-32 pointer-events-none" />
          
          {/* Left Column: Context Card */}
          <div className="lg:w-1/3 flex flex-col justify-between text-left space-y-6">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 py-1 px-3 bg-sky-950/50 text-sky-300 rounded-full text-xs font-bold uppercase tracking-wider border border-sky-800">
                <Sparkles className="w-3.5 h-3.5 text-sky-400" /> INSTANT AI COUNSEL
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Empower Decision-Making with Real-Time Answers
              </h2>
              <p className="text-sm text-slate-400 leading-relaxed">
                Meet your continuous AI concierge. Ask questions on customized EMI calculations, credit score metrics, micro-lending limits, or specific document lists.
              </p>
            </div>

            <div className="space-y-3">
              <span className="block text-2xs font-bold text-slate-400 uppercase tracking-widest">Recommended Questions</span>
              <div className="flex flex-col gap-2 text-xs">
                {[
                  "₹2 Lakh Personal Loan EMI for 36 months?",
                  "Documents list for self-employed application",
                  "Is there any charge for paying loan balance early?",
                  "Details for business loan with ₹5 Lakh turnover"
                ].map((chip) => (
                  <button
                    key={chip}
                    onClick={() => sendAiQuery(chip)}
                    className="py-2.5 px-3 text-left bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 rounded-lg transition-all text-xs font-medium cursor-pointer active:scale-97 hover:text-white"
                    disabled={aiLoading}
                  >
                    💡 {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Console Interface */}
          <div className="lg:w-2/3 bg-slate-950 rounded-2xl border border-slate-800 shadow-inner flex flex-col h-[480px]">
            {/* Console Header */}
            <div className="p-4 border-b border-slate-900 bg-slate-900/50 flex justify-between items-center text-xs">
              <span className="flex items-center gap-1.5 font-bold text-slate-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                LOAN MATE AI CONCIERGE CHAT
              </span>
              <span className="text-slate-500 font-semibold uppercase">SECURE SESSION</span>
            </div>

            {/* Messages body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 text-sm scrollbar-thin">
              {aiHistory.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
                >
                  <div className={`p-4 rounded-2xl leading-relaxed text-xs sm:text-sm ${
                    msg.role === 'user'
                      ? 'bg-sky-700 text-white rounded-tr-none text-left shadow-sm'
                      : 'bg-slate-900 text-slate-200 border border-slate-850 rounded-tl-none text-left shadow-2xs'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}

              {aiLoading && (
                <div className="flex gap-2 items-center text-xs text-slate-500 text-left pl-2">
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  <span>Assistant resolving dynamic calculations...</span>
                </div>
              )}

              {aiError && (
                <div className="text-rose-400 bg-rose-950/20 px-3 py-2.5 rounded-xl border border-rose-900/50 text-xs text-left">
                  ⚠️ {aiError}
                </div>
              )}
            </div>

            {/* Form Input footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendAiQuery(aiInput);
              }}
              className="p-4 border-t border-slate-905 bg-slate-900/25 flex gap-2.5"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask me calculations, eligibility criteria, prepayment conditions..."
                className="flex-1 px-4 py-3 bg-slate-900 border border-slate-850 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-600 transition-colors"
                disabled={aiLoading}
              />
              <button
                type="submit"
                className="px-4.5 bg-sky-700 hover:bg-sky-600 border border-sky-800 disabled:opacity-40 text-white font-bold rounded-xl active:scale-97 transition-all flex items-center justify-center cursor-pointer"
                disabled={aiLoading || !aiInput.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Main FAQ Content Group */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column Filters */}
        <div className="lg:col-span-3 space-y-6">
          <h3 className="block text-xs font-bold text-slate-400 uppercase tracking-widest">
            Faq Categories
          </h3>
          <div className="flex flex-col gap-2">
            {[
              { id: 'all', label: 'All Topics' },
              { id: 'application', label: 'Application Process' },
              { id: 'repayment', label: 'Repayments & Rates' },
              { id: 'eligibility', label: 'Eligibility Guidelines' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                className={`w-full text-left py-3 px-4 rounded-lg font-semibold text-sm transition-all cursor-pointer ${
                  selectedCategory === cat.id 
                    ? 'bg-sky-50 text-sky-850 border border-sky-150 shadow-3xs' 
                    : 'text-slate-650 hover:bg-slate-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl space-y-3.5">
            <h4 className="font-display text-sm font-bold text-slate-900">Need Live Help?</h4>
            <div className="space-y-2 text-xs text-slate-600">
              <p className="flex items-center gap-2">
                <PhoneCall className="w-4 h-4 text-sky-700 shrink-0" />
                <span>1-800-LOAN-MATE</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky-700 shrink-0" />
                <span>concierge@loanmate.in</span>
              </p>
            </div>
            <p className="text-2xs text-slate-400 font-medium leading-normal leading-relaxed">
              Available Monday through Friday, 8am to 8pm EST. Live average waiting queues sit lower than 2 minutes.
            </p>
          </div>
        </div>

        {/* Right Column Accordion List */}
        <div className="lg:col-span-9 space-y-6">
          
          <div className="border-b border-slate-100 pb-4 flex justify-between items-center bg-transparent">
            <h2 className="font-display text-lg font-bold text-slate-900">
              {selectedCategory === 'all' ? 'All Curated Inquiries' : 'curated Topic Disclosures'}
            </h2>
            <span className="text-xs text-slate-400 font-semibold uppercase">{filteredFaqs.length} Answers Available</span>
          </div>

          {filteredFaqs.length > 0 ? (
            <div className="space-y-4">
              {filteredFaqs.map((item) => {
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
          ) : (
            <div className="py-12 text-center bg-slate-50 rounded-xl border border-slate-100">
              <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <h4 className="font-display text-base font-bold text-slate-700">No Matched Inquiries Found</h4>
              <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 leading-relaxed">
                Try modifying your filter categories or typing a different keyword into the search workspace above.
              </p>
            </div>
          )}

        </div>

      </section>

      {/* Professional Contact Form Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-150 rounded-2xl shadow-md p-6 sm:p-10">
          
          <div className="text-center max-w-xl mx-auto mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Create a Support Case
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Our automated ticketing maps requests directly to loan management personnel. Returns triggered responses rapidly.
            </p>
          </div>

          {!contactSuccess ? (
            <form onSubmit={handleContactSubmit} className="space-y-6">
              
              {contactError && (
                <div className="p-4 bg-rose-50 text-rose-900 border border-rose-100 rounded-xl flex items-center gap-2.5 text-sm">
                  <span>{contactError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                <div className="space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Full Name</label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contactEmail" className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Email Address</label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    placeholder="you@email.com"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="topic" className="block text-xs font-bold text-slate-600 uppercase tracking-wide">How Can We Assist You?</label>
                <select
                  id="topic"
                  value={contactTopic}
                  onChange={(e) => setContactTopic(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 cursor-pointer"
                >
                  <option value="loan-status">Application Review Status Check</option>
                  <option value="payment-help">Repayment Assistance & Portal Questions</option>
                  <option value="business-inquiry">Commercial / Business Credit Partnership</option>
                  <option value="general">Other Corporate Support</option>
                </select>
              </div>

              <div className="space-y-1.5 text-left">
                <label htmlFor="message" className="block text-xs font-bold text-slate-600 uppercase tracking-wide">Detailed Case Request</label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Tell us about how we can help. State loan targets or reference ticket values if applicable..."
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3.5 rounded-lg text-sm font-bold tracking-wide shadow-sm hover:shadow active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-1.5"
              >
                Transmit Inquiries Case <Send className="w-4 h-4" />
              </button>

            </form>
          ) : (
            /* Contact success screen state */
            <div className="text-center py-6 animate-in zoom-in-95 duration-200">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-7 h-7 stroke-[3]" />
              </div>

              <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
                Support Case Transmitted
              </span>

              <h3 className="font-display text-2xl font-bold text-slate-900 tracking-tight mt-4">
                Case Lodged Successfully
              </h3>
              <p className="text-sm text-slate-500 max-w-sm mx-auto mt-2 leading-relaxed">
                Thank you, {contactName}. We have established a high-priority support case with our advisory professionals.
              </p>

              {/* Box overview for professional look */}
              <div className="my-6 max-w-xs mx-auto p-4 bg-slate-50 border border-slate-100 rounded-lg flex justify-between items-center text-xs">
                <span className="font-semibold text-slate-400 uppercase tracking-wider">Reference Ticket</span>
                <span className="font-mono font-bold text-slate-900 bg-white border border-slate-200 px-2.5 py-0.5 rounded shadow-3xs">{contactCaseToken}</span>
              </div>

              <p className="text-xs text-sky-950 font-medium px-4 py-3 bg-sky-50 border border-sky-100 max-w-md mx-auto rounded-lg">
                <strong>Expected Response Interval:</strong> We target active review in lower than <strong>30 minutes</strong> during trading hours. Confirmation was sent back to <strong>{contactEmail}</strong>.
              </p>

              <button
                onClick={() => {
                  setContactSuccess(false);
                  setContactName('');
                  setContactEmail('');
                  setContactMessage('');
                }}
                className="mt-6 px-5 py-2.5 bg-slate-950 hover:bg-slate-800 text-xs font-bold text-white rounded-lg active:scale-98 transition-all cursor-pointer"
              >
                Log Another Support Inquiry
              </button>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
