import { X, Shield, Award, Landmark, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AboutModal({ isOpen, onClose }: AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative w-full max-w-xl overflow-hidden bg-white rounded-xl shadow-xl border border-slate-100"
          >
            {/* Header banner */}
            <div className="relative p-6 bg-slate-900 text-white">
              <button
                onClick={onClose}
                className="absolute right-4 top-4 p-1.5 text-slate-300 hover:text-white rounded-full bg-slate-800/50 hover:bg-slate-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <span className="inline-block px-2.5 py-0.5 mb-2 text-xs font-semibold uppercase tracking-wider text-sky-300 bg-sky-900/50 rounded-full">
                Established 2010
              </span>
              <h3 className="font-display text-2xl font-bold">About Loan Mate</h3>
              <p className="mt-1 text-sm text-slate-300">
                Laying foundations for your financial growth with transparency and care.
              </p>
            </div>

            {/* Content body */}
            <div className="p-6 space-y-6">
              {/* Mission */}
              <div>
                <h4 className="flex items-center gap-2 font-display text-base font-semibold text-slate-900">
                  <Landmark className="w-5 h-5 text-sky-600" /> Our Mission
                </h4>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  To provide secure, accessible, and highly flexible capital solutions that empower personal development, family stability, and entrepreneurial expansion. We make borrowing simpler, clearer, and aligned with your success.
                </p>
              </div>

              {/* Badges/Features */}
              <div className="grid grid-cols-2 gap-4 py-2">
                <div className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <Shield className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-display text-sm font-semibold text-slate-900">Absolute Safety</h5>
                    <p className="text-xs text-slate-500 mt-0.5">FDIC Insured & industry-leading SSL encryption.</p>
                  </div>
                </div>
                <div className="flex gap-3 p-3 bg-slate-50 rounded-lg border border-slate-100">
                  <Award className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-display text-sm font-semibold text-slate-900">Fair Lending</h5>
                    <p className="text-xs text-slate-500 mt-0.5">Transparent APR structures with zero hidden fees.</p>
                  </div>
                </div>
              </div>

              {/* Guiding Principles */}
              <div>
                <h4 className="font-display text-base font-semibold text-slate-900 mb-2">
                  Guiding Principles
                </h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Customer Obsessed:</strong> Highly rated active support from dedicated loan professionals.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>No-Hassle Prepayments:</strong> Clear early repayments with absolutely zero penalty costs.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span><strong>Empathetic Risk Scoring:</strong> Underwriting that values dynamic growth alongside credit scores.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 font-display text-sm font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 active:scale-98 transition-all"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
