import { Landmark, Mail, Globe, Share2, ShieldCheck, LockKeyhole, Award } from 'lucide-react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
  onOpenAbout: () => void;
}

export default function Footer({ setCurrentPage, onOpenAbout }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Logo Column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <Landmark className="w-7 h-7 text-sky-400" />
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                Loan Mate
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your partner in financial growth and secure lending solutions. Delivering accessible capital with absolute transparency since 2010.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400"
                title="Global Presence"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="mailto:support@loanmate.in"
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400"
                title="Email Support"
              >
                <Mail className="w-4 h-4" />
              </a>
              <button
                className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-sky-500 hover:text-white transition-all text-slate-400 cursor-pointer"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'Loan Mate Financial',
                      text: 'Secure financial solutions with transparent terms.',
                      url: window.location.href,
                    }).catch(() => {});
                  } else {
                    alert('Share link: ' + window.location.href);
                  }
                }}
                title="Share Website"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Column 2: Products */}
          <div>
            <h5 className="font-display text-sm font-bold text-white tracking-wider uppercase mb-6">
              Loan Products
            </h5>
            <ul className="space-y-3.5 text-sm">
              <li>
                <button
                  onClick={() => setCurrentPage('products')}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer"
                >
                  Personal Loans
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('products')}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer"
                >
                  Mortgages & Home Loans
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('products')}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer"
                >
                  Business Growth Loans
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('products')}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer"
                >
                  Refinancing Programs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h5 className="font-display text-sm font-bold text-white tracking-wider uppercase mb-6">
              Corporate
            </h5>
            <ul className="space-y-3.5 text-sm">
              <li>
                <button
                  onClick={onOpenAbout}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer"
                >
                  About Us & Security
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('resources')}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer"
                >
                  Careers at Loan Mate
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('resources')}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer"
                >
                  Support & Contact
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentPage('resources')}
                  className="hover:text-sky-400 transition-colors text-slate-400 text-left cursor-pointer font-semibold text-sky-400"
                >
                  Help Center FAQs
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Trust & Safety */}
          <div className="space-y-5">
            <h5 className="font-display text-sm font-bold text-white tracking-wider uppercase mb-1">
              Trust & Safety
            </h5>
            <div className="flex gap-4 text-slate-400">
              <ShieldCheck className="w-8 h-8 text-sky-500 hover:text-sky-400 transition-colors" title="FDIC Insured Protection" />
              <LockKeyhole className="w-8 h-8 text-sky-500 hover:text-sky-400 transition-colors" title="256-Bit SSL Encryption" />
              <Award className="w-8 h-8 text-sky-500 hover:text-sky-400 transition-colors" title="Equal Opportunity Lender" />
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Member FDIC. FDIC insured protection holds guarantees on eligible assets. We conduct soft credits causing zero negative credit score markers.
            </p>
          </div>

        </div>

        {/* Lower row */}
        <div className="mt-16 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {currentYear} Loan Mate Financial Services. All rights reserved.</p>
          <div className="flex gap-6">
            <span>NMLS License #123456</span>
            <span>Equal Housing Opportunity Lender</span>
            <span>Licensed in all 50 states</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
