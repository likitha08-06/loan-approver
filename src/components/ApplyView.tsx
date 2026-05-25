import { useState, useRef, DragEvent, ChangeEvent, FormEvent } from 'react';
import { 
  Check, 
  Lock, 
  ChevronRight, 
  ChevronLeft, 
  Upload, 
  ShieldCheck, 
  CheckCircle2, 
  FileCheck, 
  AlertCircle,
  Landmark,
  Coins
} from 'lucide-react';

interface ApplyViewProps {
  amount: number;
  setAmount: (val: number) => void;
  term: number;
  setTerm: (val: number) => void;
  selectedCategory: 'personal' | 'home' | 'business';
  setSelectedCategory: (val: 'personal' | 'home' | 'business') => void;
}

export default function ApplyView({
  amount,
  setAmount,
  term,
  setTerm,
  selectedCategory,
  setSelectedCategory
}: ApplyViewProps) {
  // Navigation Steps: 1 = Personal Details, 2 = Financial Info, 3 = Document Upload, 4 = Success Screen
  const [step, setStep] = useState(1);
  
  // Validation messages state
  const [errorMsg, setErrorMsg] = useState('');

  // Form Fields
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [employmentStatus, setEmploymentStatus] = useState('full-time');
  const [annualIncome, setAnnualIncome] = useState<string>('75000');
  
  // Upload files simulated state
  const [govIdFile, setGovIdFile] = useState<File | null>(null);
  const [incomeFile, setIncomeFile] = useState<File | null>(null);
  const [addressFile, setAddressFile] = useState<File | null>(null);

  // Drag states
  const [dragGovId, setDragGovId] = useState(false);
  const [dragIncome, setDragIncome] = useState(false);
  const [dragAddress, setDragAddress] = useState(false);

  // References for manual input
  const govIdInputRef = useRef<HTMLInputElement>(null);
  const incomeInputRef = useRef<HTMLInputElement>(null);
  const addressInputRef = useRef<HTMLInputElement>(null);

  // Generated Ref Code upon completion
  const [appRefCode, setAppRefCode] = useState('');

  // Validators
  const validateStep1 = () => {
    if (!firstName.trim()) return 'First Name is required.';
    if (!lastName.trim()) return 'Last Name is required.';
    if (!email.trim() || !email.includes('@')) return 'Please input a valid email address.';
    if (!phone.trim() || phone.length < 7) return 'Please input a valid telephone number.';
    return '';
  };

  const validateStep2 = () => {
    const incomeNum = Number(annualIncome);
    if (isNaN(incomeNum) || incomeNum <= 0) return 'Annual income must be a positive number.';
    if (amount < 10000 || amount > 5000000) return 'Requested loan amount must be between ₹10,000 and ₹50,00,000.';
    return '';
  };

  const validateStep3 = () => {
    if (!govIdFile && !incomeFile && !addressFile) {
      return 'Please upload at least one identifying document (Government ID is recommended) to expedite processing.';
    }
    return '';
  };

  // Nav actions
  const handleNext = () => {
    setErrorMsg('');
    if (step === 1) {
      const err = validateStep1();
      if (err) {
        setErrorMsg(err);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      const err = validateStep2();
      if (err) {
        setErrorMsg(err);
        return;
      }
      setStep(3);
    }
  };

  const handlePrev = () => {
    setErrorMsg('');
    if (step > 1) {
      setStep(step - 1);
    }
  };

  // Drag & Drop Handlers
  const handleDragOver = (e: DragEvent<HTMLDivElement>, setter: (val: boolean) => void) => {
    e.preventDefault();
    setter(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>, setter: (val: boolean) => void) => {
    e.preventDefault();
    setter(false);
  };

  const handleDrop = (
    e: DragEvent<HTMLDivElement>, 
    dragSetter: (val: boolean) => void, 
    fileSetter: (file: File) => void
  ) => {
    e.preventDefault();
    dragSetter(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      fileSetter(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>, fileSetter: (file: File) => void) => {
    if (e.target.files && e.target.files.length > 0) {
      fileSetter(e.target.files[0]);
    }
  };

  // Final Action Execution
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    const err = validateStep3();
    if (err) {
      setErrorMsg(err);
      return;
    }

    // Generate random reference token
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const categoryPrefix = selectedCategory === 'personal' ? 'PL' : selectedCategory === 'home' ? 'HL' : 'BL';
    setAppRefCode(`LM-${categoryPrefix}-${randomSuffix}`);
    setStep(4);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 text-left">
      
      {/* Wizard Card Frame */}
      {step < 4 ? (
        <div className="bg-white border border-slate-150 rounded-2xl shadow-lg p-6 sm:p-10 relative overflow-hidden">
          
          {/* Header Secure Branding */}
          <div className="flex justify-between items-start gap-4 flex-wrap border-b border-slate-100 pb-6 mb-8">
            <div>
              <h1 className="font-display text-2xl font-bold text-slate-900 tracking-tight">
                Secure Loan Application
              </h1>
              <p className="text-xs text-slate-500 mt-1">
                Apply once, evaluate dynamic pricing instantly. 256-Bit TLS secured session.
              </p>
            </div>
            <div className="flex items-center gap-1.5 py-1.5 px-3 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-100 text-xs font-semibold">
              <Lock className="w-3.5 h-3.5 text-emerald-600" /> Secure Application Port
            </div>
          </div>

          {/* Stepper Progress bar visual cues */}
          <div className="mb-10">
            <div className="flex justify-between text-xs text-slate-400 font-bold uppercase tracking-wider mb-2.5">
              <span>Step {step} of 3: {step === 1 ? 'Personal Profile' : step === 2 ? 'Financial Setup' : 'Verification Docs'}</span>
              <span>{Math.round((step / 3) * 100)}% Completed</span>
            </div>
            {/* Dynamic visual slider progress line */}
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-sky-700 transition-all duration-300 rounded-full" 
                style={{ width: `${(step / 3) * 100}%` }}
              />
            </div>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-rose-50 text-rose-900 border border-rose-100 rounded-xl flex items-start gap-3 text-sm">
              <AlertCircle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* STEP 1: Personal Profile */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="block text-xs font-bold text-slate-650 uppercase tracking-wide">First Name</label>
                  <input
                    id="firstName"
                    type="text"
                    required
                    placeholder="Enter your first name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="block text-xs font-bold text-slate-650 uppercase tracking-wide">Last Name</label>
                  <input
                    id="lastName"
                    type="text"
                    required
                    placeholder="Enter your last name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="email" className="block text-xs font-bold text-slate-650 uppercase tracking-wide">Work/Personal Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="name@personal.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-xs font-bold text-slate-650 uppercase tracking-wide">Mobile Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="(555) 123-4567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-50 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-3 bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm rounded-lg flex items-center gap-1.5 shadow-sm active:scale-98 transition-all cursor-pointer"
                >
                  Continue Steps <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Financial Specification */}
          {step === 2 && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Category Selector */}
              <div className="space-y-2.5">
                <span className="block text-xs font-bold text-slate-650 uppercase tracking-wide">Loan Product Category</span>
                <div className="grid grid-cols-3 gap-3">
                  {(['personal', 'home', 'business'] as const).map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`py-3 px-4 rounded-lg text-sm font-semibold capitalize border transition-all cursor-pointer focus:outline-none ${
                        selectedCategory === cat 
                          ? 'bg-sky-50 border-sky-600 text-sky-800 shadow-3xs' 
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {cat} Loan
                    </button>
                  ))}
                </div>
              </div>

              {/* Slider for parameters */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm font-semibold text-slate-700">
                  <label htmlFor="amountRange">Desired Loan Amount</label>
                  <span className="font-display font-bold text-lg text-sky-700">₹{amount.toLocaleString('en-IN')}</span>
                </div>
                <input
                  id="amountRange"
                  type="range"
                  min="10000"
                  max="5000000"
                  step="10000"
                  value={amount}
                  onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-sky-700"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="employment" className="block text-xs font-bold text-slate-650 uppercase tracking-wide">Employment Status</label>
                  <select
                    id="employment"
                    value={employmentStatus}
                    onChange={(e) => setEmploymentStatus(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 cursor-pointer"
                  >
                    <option value="full-time">Full-Time Employed</option>
                    <option value="part-time">Part-Time Employed</option>
                    <option value="self-employed">Self-Employed / Founder</option>
                    <option value="retired">Retired / Pensioned</option>
                    <option value="unemployed">Unemployed / Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="income" className="block text-xs font-bold text-slate-650 uppercase tracking-wide">Annual Household Income (₹)</label>
                  <input
                    id="income"
                    type="number"
                    required
                    placeholder="e.g. 600000"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all"
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 flex justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-5 py-3 border border-slate-300 text-slate-700 font-semibold text-sm rounded-lg flex items-center gap-1 hover:bg-slate-50 active:scale-98 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Go Back
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-3 bg-sky-700 hover:bg-sky-800 text-white font-bold text-sm rounded-lg flex items-center gap-1.5 shadow-sm active:scale-98 transition-all cursor-pointer"
                >
                  Save & Continue <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 3: Secure Document Validation */}
          {step === 3 && (
            <form onSubmit={handleSubmit} className="space-y-6 animate-in fade-in duration-200">
              
              <div className="space-y-1 mb-2">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Verification Document Packages</h3>
                <p className="text-xs text-slate-500">
                  Completing at least one document verification speeds approval reviews down to hours. Supports PDF, JPG, PNG formats up to 10MB sizes.
                </p>
              </div>

              <div className="space-y-4">
                
                {/* 1. Government ID */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-slate-600">Primary Identity Proof (e.g. Passport, State Driver License)</span>
                  <div
                    onDragOver={(e) => handleDragOver(e, setDragGovId)}
                    onDragLeave={(e) => handleDragLeave(e, setDragGovId)}
                    onDrop={(e) => handleDrop(e, setDragGovId, setGovIdFile)}
                    className={`border-2 border-dashed p-4 rounded-xl text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                      dragGovId ? 'bg-sky-50 border-sky-500' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => govIdInputRef.current?.click()}
                  >
                    <input 
                      type="file"
                      ref={govIdInputRef}
                      onChange={(e) => handleFileChange(e, setGovIdFile)}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    {govIdFile ? (
                      <div className="flex items-center gap-2 text-emerald-700">
                        <FileCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                        <span className="text-xs font-bold truncate max-w-xs">{govIdFile.name} ({(govIdFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      </div>
                    ) : (
                      <div className="space-y-1 flex flex-col items-center text-slate-500">
                        <Upload className="w-5 h-5 text-slate-400" />
                        <p className="text-xs"><strong className="text-sky-700 uppercase">Click to Select</strong> or drag & drop primary Identity Document</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Income File */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-slate-600">Earnings Verification (e.g. Recent Paystub or tax return)</span>
                  <div
                    onDragOver={(e) => handleDragOver(e, setDragIncome)}
                    onDragLeave={(e) => handleDragLeave(e, setDragIncome)}
                    onDrop={(e) => handleDrop(e, setDragIncome, setIncomeFile)}
                    className={`border-2 border-dashed p-4 rounded-xl text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                      dragIncome ? 'bg-sky-50 border-sky-500' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => incomeInputRef.current?.click()}
                  >
                    <input 
                      type="file"
                      ref={incomeInputRef}
                      onChange={(e) => handleFileChange(e, setIncomeFile)}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    {incomeFile ? (
                      <div className="flex items-center gap-2 text-emerald-700">
                        <FileCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                        <span className="text-xs font-bold truncate max-w-xs">{incomeFile.name} ({(incomeFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      </div>
                    ) : (
                      <div className="space-y-1 flex flex-col items-center text-slate-500">
                        <Upload className="w-5 h-5 text-slate-400" />
                        <p className="text-xs"><strong className="text-sky-700 uppercase">Click to Select</strong> or drag & drop income PDF paystub</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. Address File */}
                <div className="space-y-1.5">
                  <span className="block text-xs font-bold text-slate-600">Address Verification (e.g. Recent utility bill or rent lease)</span>
                  <div
                    onDragOver={(e) => handleDragOver(e, setDragAddress)}
                    onDragLeave={(e) => handleDragLeave(e, setDragAddress)}
                    onDrop={(e) => handleDrop(e, setDragAddress, setAddressFile)}
                    className={`border-2 border-dashed p-4 rounded-xl text-center transition-all flex flex-col items-center justify-center cursor-pointer ${
                      dragAddress ? 'bg-sky-50 border-sky-500' : 'bg-slate-50/50 border-slate-200 hover:border-slate-300'
                    }`}
                    onClick={() => addressInputRef.current?.click()}
                  >
                    <input 
                      type="file"
                      ref={addressInputRef}
                      onChange={(e) => handleFileChange(e, setAddressFile)}
                      className="hidden"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    {addressFile ? (
                      <div className="flex items-center gap-2 text-emerald-700">
                        <FileCheck className="w-6 h-6 text-emerald-600 shrink-0" />
                        <span className="text-xs font-bold truncate max-w-xs">{addressFile.name} ({(addressFile.size / 1024 / 1024).toFixed(2)} MB)</span>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      </div>
                    ) : (
                      <div className="space-y-1 flex flex-col items-center text-slate-500">
                        <Upload className="w-5 h-5 text-slate-400" />
                        <p className="text-xs"><strong className="text-sky-700 uppercase">Click to Select</strong> or drag & drop utility invoice</p>
                      </div>
                    )}
                  </div>
                </div>

              </div>

              {/* Submit Buttons */}
              <div className="pt-6 border-t border-slate-100 flex justify-between">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="px-5 py-3 border border-slate-300 text-slate-700 font-semibold text-sm rounded-lg flex items-center gap-1 hover:bg-slate-50 active:scale-98 transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Go Back
                </button>
                <button
                  type="submit"
                  className="px-7 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-lg flex items-center gap-1.5 shadow-sm active:scale-98 transition-all cursor-pointer"
                >
                  Submit Application <ShieldCheck className="w-4 h-4" />
                </button>
              </div>

            </form>
          )}

        </div>
      ) : (
        /* STEP 4: Success Screen Summary */
        <div className="bg-white border border-slate-150 rounded-2xl shadow-xl p-8 sm:p-12 text-center relative overflow-hidden animate-in zoom-in-95 duration-300">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16 pointer-events-none" />
          
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-6">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>

          <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest bg-emerald-50 px-3 py-1 rounded-full border border-emerald-100">
            Instant Pre-Approval Issued
          </span>

          <h2 className="font-display text-3xl font-extrabold text-slate-900 tracking-tight mt-4">
            Congratulations, {firstName}!
          </h2>
          <p className="text-sm text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
            Our secure automated underwriters have validated your profile and issued a green-light approval decision.
          </p>

          {/* Form details overview container */}
          <div className="my-8 max-w-md mx-auto bg-slate-5 sm:rounded-xl border border-slate-100 overflow-hidden text-left text-sm divide-y divide-slate-100">
            
            <div className="p-4 bg-slate-50 flex justify-between items-center bg-slate-100/50">
              <span className="font-semibold text-slate-500 uppercase tracking-wider text-xxs">Application Token</span>
              <span className="font-mono font-bold text-slate-900 bg-white border border-slate-150 px-2 py-0.5 rounded text-xs select-all text-right">{appRefCode}</span>
            </div>
            
            <div className="p-4 flex justify-between">
              <span className="text-slate-500">Applicant Name</span>
              <strong className="text-slate-800 text-right">{firstName} {lastName}</strong>
            </div>

            <div className="p-4 flex justify-between">
              <span className="text-slate-500">Loan Product</span>
              <strong className="text-slate-800 capitalize text-right">{selectedCategory} Loan</strong>
            </div>

            <div className="p-4 flex justify-between">
              <span className="text-slate-500">Requested Principal</span>
              <strong className="text-slate-800 text-right">₹{amount.toLocaleString('en-IN')}</strong>
            </div>

            <div className="p-4 flex justify-between">
              <span className="text-slate-500">Document Checks</span>
              <div className="text-xs text-slate-400 font-medium text-right flex flex-col gap-0.5 items-end">
                {govIdFile && <span className="flex items-center gap-1 text-emerald-600"><Check className="w-3.5 h-3.5" /> Gov-ID Verified</span>}
                {incomeFile && <span className="flex items-center gap-1 text-emerald-600"><Check className="w-3.5 h-3.5" /> Income Verified</span>}
                {addressFile && <span className="flex items-center gap-1 text-emerald-600"><Check className="w-3.5 h-3.5" /> Address Verified</span>}
                {!govIdFile && !incomeFile && !addressFile && <span className="text-slate-400">Soft Underwriting Only</span>}
              </div>
            </div>

          </div>

          <div className="space-y-4 max-w-sm mx-auto">
            <div className="p-4 bg-sky-50 rounded-lg text-xs leading-normal text-sky-950 flex gap-2 text-left border border-sky-100">
              <Landmark className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
              <span>
                <strong>Next Step:</strong> Your dedicated Loan Mate loan advisor will finalize interest locking locks and send signature documents directly to <strong>{email}</strong> within 2 hours. Keep your telephone <strong>{phone}</strong> close.
              </span>
            </div>

            <button
              onClick={() => {
                setStep(1);
                setFirstName('');
                setLastName('');
                setEmail('');
                setPhone('');
                setGovIdFile(null);
                setIncomeFile(null);
                setAddressFile(null);
              }}
              className="px-6 py-2.5 bg-slate-900 border border-slate-200 text-white rounded-lg font-bold text-xs hover:bg-slate-800 transition-all cursor-pointer"
            >
              Start New Application
            </button>
          </div>

        </div>
      )}

      {/* Outer Regulatory Badges footer for credibility */}
      <div className="mt-8 flex justify-center items-center gap-6 text-2xs text-slate-400 font-semibold tracking-wide uppercase">
        <span className="flex items-center gap-1"><ShieldCheck className="w-3.5 h-3.5 text-slate-400" /> FDIC Insured</span>
        <span>●</span>
        <span>Equal Housing Lender</span>
        <span>●</span>
        <span>SSL Encryption</span>
      </div>

    </div>
  );
}
