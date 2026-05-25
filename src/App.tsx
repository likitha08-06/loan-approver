import { useState, useTransition } from 'react';
import { Page } from './types';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import ProductsView from './components/ProductsView';
import ApplyView from './components/ApplyView';
import ResourcesView from './components/ResourcesView';
import AboutModal from './components/AboutModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isPending, startTransition] = useTransition();

  // Shared state variables for the dynamic calculator & apply flow passing
  const [amount, setAmount] = useState<number>(200000);
  const [term, setTerm] = useState<number>(36);
  const [selectedCategory, setSelectedCategory] = useState<'personal' | 'home' | 'business'>('personal');

  // Story / About Modal state
  const [isAboutOpen, setIsAboutOpen] = useState(false);

  // Transition helper from calculator
  const handleApplyWithParams = (calcAmount: number, calcTerm: number) => {
    setAmount(calcAmount);
    setTerm(calcTerm);
    setSelectedCategory('personal'); // default to personal on standard estimate
    startTransition(() => {
      setCurrentPage('apply');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Transition helper from product categories
  const handleApplyWithCategory = (cat: 'personal' | 'home' | 'business', defaultPrincipal: number) => {
    setSelectedCategory(cat);
    setAmount(defaultPrincipal);
    // customize terms depending on product category
    if (cat === 'home') {
      setTerm(360); // standard 30 yrs (360 months)
    } else if (cat === 'business') {
      setTerm(60); // 5 yrs business term
    } else {
      setTerm(36); // 3 yrs standard personal term
    }
    startTransition(() => {
      setCurrentPage('apply');
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePageChange = (newPage: Page) => {
    startTransition(() => {
      setCurrentPage(newPage);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveView = () => {
    switch (currentPage) {
      case 'home':
        return (
          <HomeView
            amount={amount}
            setAmount={setAmount}
            term={term}
            setTerm={setTerm}
            onApplyWithParams={handleApplyWithParams}
            setCurrentPage={handlePageChange}
          />
        );
      case 'products':
        return (
          <ProductsView
            onApplyWithCategory={handleApplyWithCategory}
            setCurrentPage={handlePageChange}
          />
        );
      case 'apply':
        return (
          <ApplyView
            amount={amount}
            setAmount={setAmount}
            term={term}
            setTerm={setTerm}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        );
      case 'resources':
        return <ResourcesView />;
      default:
        return (
          <HomeView
            amount={amount}
            setAmount={setAmount}
            term={term}
            setTerm={setTerm}
            onApplyWithParams={handleApplyWithParams}
            setCurrentPage={handlePageChange}
          />
        );
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-white text-slate-900 font-sans flex flex-col justify-between">
      
      {/* Dynamic Navbar */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={handlePageChange} 
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* Main Page Layout Wrapper */}
      <main className={`flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14 transition-opacity duration-150 ${isPending ? 'opacity-70' : 'opacity-100'}`}>
        {renderActiveView()}
      </main>

      {/* Corporate Modern Footer */}
      <Footer 
        setCurrentPage={handlePageChange} 
        onOpenAbout={() => setIsAboutOpen(true)}
      />

      {/* High-Fidelity Company Dialogue */}
      <AboutModal 
        isOpen={isAboutOpen} 
        onClose={() => setIsAboutOpen(false)} 
      />

    </div>
  );
}
