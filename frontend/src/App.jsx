import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import HireFreeSmmSection from './components/HireFreeSmmSection';
import CreatorGrowthBlueprint from './components/CreatorGrowthBlueprint';
import HowItWorks from './components/HowItWorks';
import PricingMatrix from './components/PricingMatrix';
import ServiceDetailModal from './components/ServiceDetailModal';
import BookingCheckoutModal from './components/BookingCheckoutModal';
import OrderDetailModal from './components/OrderDetailModal';
import InvoiceModal from './components/InvoiceModal';
import AuthModal from './components/AuthModal';
import CreatorDashboard from './components/CreatorDashboard';
import AdminDashboard from './components/AdminDashboard';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import Toast from './components/Toast';
import AICreatorCoach from './components/AICreatorCoach';
import NotFoundPage from './components/NotFoundPage';
import StaffPortalLogin from './components/StaffPortalLogin';
import WorkingWithPulaaoo from './components/WorkingWithPulaaoo';

import { fetchHealth, fetchServices } from './services/api';
import { MessageCircle, Briefcase, ArrowRight } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState(() => {
    const p = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '';
    if (p === '/ops-portal' || p === '/admin-login') return 'staff-login';
    if (p && p !== '' && p !== '/index.html') return '404';
    return 'main';
  }); // 'main', 'creator', 'admin', 'staff-login', '404'
  // Authenticated Creator Session State (starts null until creator creates profile or logs in)
  const [creator, setCreator] = useState(() => {
    try {
      const saved = localStorage.getItem('pulaaoo_creator');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return null;
  });
  const [accountRole, setAccountRole] = useState(() => {
    try {
      const saved = localStorage.getItem('pulaaoo_creator');
      if (saved) return 'creator';
    } catch (e) {}
    return 'guest';
  }); // 'guest', 'creator', 'admin'
  const [adminRole, setAdminRole] = useState('Super Admin'); // 'Super Admin', 'Operations Manager', 'Service Provider'
  const [adminUser, setAdminUser] = useState(null);
  const [activeAccountId, setActiveAccountId] = useState(() => {
    try {
      const saved = localStorage.getItem('pulaaoo_creator');
      if (saved) return 'custom';
    } catch (e) {}
    return 'guest';
  });
  const [services, setServices] = useState([]);
  const [dbStatus, setDbStatus] = useState(null);

  const hasCreatorProfile = Boolean(creator && accountRole === 'creator');

  // Modals State
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [bookModal, setBookModal] = useState({ isOpen: false, service: null });
  const [detailModal, setDetailModal] = useState({ isOpen: false, service: null });
  const [orderDetailModal, setOrderDetailModal] = useState({ isOpen: false, order: null });
  const [invoiceModal, setInvoiceModal] = useState({ isOpen: false, order: null });
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [dashboardRefreshKey, setDashboardRefreshKey] = useState(0);
  const [aiCoachOpen, setAiCoachOpen] = useState(false);

  // Initial Data Loading
  useEffect(() => {
    fetchHealth().then(res => {
      if (res && res.database) {
        setDbStatus(res.database);
      }
    }).catch(() => {});

    loadServices();
  }, []);

  const loadServices = async () => {
    const list = await fetchServices();
    if (list && list.length > 0) {
      setServices(list);
    }
  };

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 4000);
  };

  const handleLogout = () => {
    setCreator(null);
    setAccountRole('guest');
    setActiveAccountId('guest');
    setActiveView('main');
    try {
      localStorage.removeItem('pulaaoo_creator');
    } catch (e) {}
    showToast('Logged out successfully');
  };

  const handleAuthSuccess = (userData, meta = {}) => {
    if (meta?.roleType === 'admin') {
      setCreator(null);
      setAccountRole('admin');
      setAdminRole(meta.adminRole || 'Super Admin');
      setAdminUser(userData || null);
      setActiveAccountId('staff-gmail');
      setActiveView('admin');
      try {
        localStorage.removeItem('pulaaoo_creator');
      } catch (e) {}
      return;
    }

    setCreator(userData);
    setAccountRole('creator');
    setActiveAccountId('custom');
    setDashboardRefreshKey(k => k + 1);
    setActiveView('creator');
    try {
      localStorage.setItem('pulaaoo_creator', JSON.stringify(userData));
    } catch (e) {}
  };

  const handleSwitchTestAccount = (account) => {
    setActiveAccountId(account.id);
    if (account.roleType === 'guest') {
      handleLogout();
      return;
    }

    if (account.roleType === 'admin') {
      setCreator(null);
      setAccountRole('admin');
      setAdminRole(account.adminRole || 'Super Admin');
      setAdminUser(account.user || null);
      setActiveView('admin');
      showToast(`Switched to ${account.label} (${account.adminRole})`);
      return;
    }

    // Creator account
    setCreator(account.user);
    setAccountRole('creator');
    try {
      localStorage.setItem('pulaaoo_creator', JSON.stringify(account.user));
    } catch (e) {}
    setDashboardRefreshKey(k => k + 1);
    setActiveView('creator');
    showToast(`Switched to Creator: ${account.label}`);
  };

  const handleStartJourney = () => {
    if (!creator) {
      setAuthModalOpen(true);
    } else {
      const el = document.getElementById('services');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else setActiveView('main');
    }
  };

  const handleScrollToFreeSmm = () => {
    setActiveView('main');
    setTimeout(() => {
      const el = document.getElementById('hire-free-smm');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleExploreServices = () => {
    setActiveView('main');
    setTimeout(() => {
      const el = document.getElementById('services');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const handleOpenBookModal = (service) => {
    // If passed a basic object or id, look up full service
    let full = service;
    if (service && service.serviceId) {
      const match = services.find(s => s.serviceId === service.serviceId);
      if (match) full = match;
    }
    setBookModal({ isOpen: true, service: full });
  };

  const handleOpenDetailModal = (service) => {
    setDetailModal({ isOpen: true, service });
  };

  const handleSelectOrder = (order) => {
    setOrderDetailModal({ isOpen: true, order });
  };

  const handleViewInvoice = (order) => {
    setInvoiceModal({ isOpen: true, order });
  };

  const handleOrderCreated = (newOrder) => {
    showToast(`Order #${newOrder.orderId} booked! Opening in Creator Dashboard.`);
    setDashboardRefreshKey(k => k + 1);
    setActiveView('creator');
  };

  return (
    <div className="min-h-screen bg-[#140124] text-white selection:bg-[#B8F500] selection:text-[#140124] relative">
      {/* Background Ambience Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation Header */}
      <Navbar 
        onStartJourney={handleStartJourney}
        onOpenAuth={() => setAuthModalOpen(true)}
        creator={creator}
        accountRole={accountRole}
        onLogout={handleLogout}
        activeView={activeView}
        setActiveView={setActiveView}
        dbStatus={dbStatus}
        activeAccountId={activeAccountId}
        onSwitchTestAccount={handleSwitchTestAccount}
        adminRole={adminRole}
      />

      {activeView === 'staff-login' && (
        <StaffPortalLogin
          onAuthSuccess={handleAuthSuccess}
          onSwitchTestAccount={handleSwitchTestAccount}
          onGoHome={() => {
            window.history.pushState({}, '', '/');
            setActiveView('main');
          }}
          showToast={showToast}
        />
      )}

      {activeView === '404' && (
        <NotFoundPage
          onGoHome={() => {
            window.history.pushState({}, '', '/');
            setActiveView('main');
          }}
          onExploreServices={() => {
            window.history.pushState({}, '', '/');
            setActiveView('main');
            setTimeout(() => {
              document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          onOpenAICoach={() => setAiCoachOpen(true)}
        />
      )}

      {/* Main Views */}
      {activeView === 'main' && (
        <main>
          {/* Hero Section */}
          <Hero 
            hasCreatorProfile={hasCreatorProfile}
            onStartJourney={handleStartJourney}
            onExploreServices={handleExploreServices}
            onBookService={handleOpenBookModal}
            onOpenAICoach={() => setAiCoachOpen(true)}
            onScrollToFreeSmm={handleScrollToFreeSmm}
          />

          <MarqueeTicker />

          {/* MAIN FEATURE: Hire Free Social Media Manager */}
          <HireFreeSmmSection
            hasCreatorProfile={hasCreatorProfile}
            onHireFreeSmm={handleOpenBookModal}
            onOpenAuth={() => setAuthModalOpen(true)}
          />

          {/* Creator Growth Roadmap (Main focus: growth assistance + Free SMM) */}
          <CreatorGrowthBlueprint
            hasCreatorProfile={hasCreatorProfile}
            onScrollToFreeSmm={handleScrollToFreeSmm}
            onOpenAICoach={() => setAiCoachOpen(true)}
            onOpenAuth={() => setAuthModalOpen(true)}
          />

          {/* 6-Step Creator Journey */}
          <HowItWorks onStartJourney={handleStartJourney} />

          {/* Pricing Matrix (Shown ONLY after creator creates their profile) */}
          {hasCreatorProfile && (
            <PricingMatrix onBookService={handleOpenBookModal} />
          )}

          {/* Working with Pulaaoo — Editor Onboarding Section */}
          <section className="py-16 bg-[#1D0233]/60 border-y border-[#450F73]">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B8F500]/15 border border-[#B8F500]/50 text-[10px] font-mono font-bold text-[#B8F500]">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>WORKING WITH PULAAOO • FOR VIDEO EDITORS</span>
                </div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white">
                  Are You an Editor? Work With Pulaaoo!
                </h2>
                <p className="text-xs sm:text-sm text-[#D4C3EC] max-w-xl">
                  Sign up in <strong className="text-white">Working with Pulaaoo</strong>, build your editor profile, complete your onboarding, and start working on incoming creator reel projects.
                </p>
              </div>
              <button
                onClick={() => {
                  setActiveView('working-with-pulaaoo');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn-primary py-3.5 px-6 text-sm font-bold flex items-center gap-2 shrink-0 shadow-xl"
              >
                <span>Join Working with Pulaaoo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>

          {/* FAQs & Product Rules */}
          <FaqSection />

          {/* Footer */}
          <Footer onStartJourney={handleStartJourney} />

          {/* Floating WhatsApp Action Button */}
          <div className="fixed bottom-4 right-3 sm:bottom-6 sm:right-6 z-30 flex items-center gap-3">
            <a 
              href="https://wa.me/918287697756?text=Hi%20PULAAOO!%20I%20am%20a%20creator%20and%20want%20to%20book%20a%20service." 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2 bg-[#B8F500] hover:bg-[#c9ff1a] text-[#140124] p-3 sm:px-4 sm:py-3 rounded-full font-bold text-xs shadow-2xl transition-all transform hover:scale-105" 
              title="Direct WhatsApp Creator Fast Lane"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span className="hidden sm:inline">WhatsApp Fast Lane</span>
            </a>
          </div>
        </main>
      )}

      {activeView === 'creator' && (
        <CreatorDashboard 
          creator={creator}
          refreshKey={dashboardRefreshKey}
          onOpenBookModal={handleOpenBookModal}
          onSelectOrder={handleSelectOrder}
          onEditProfile={() => setAuthModalOpen(true)}
          showToast={showToast}
        />
      )}

      {activeView === 'admin' && (
        <AdminDashboard 
          onBackToPublic={() => setActiveView('main')} 
          showToast={showToast}
          dbStatus={dbStatus}
          adminRole={adminRole}
          setAdminRole={setAdminRole}
          adminUser={adminUser}
        />
      )}

      {activeView === 'working-with-pulaaoo' && (
        <WorkingWithPulaaoo
          showToast={showToast}
          onBackToMain={() => setActiveView('main')}
        />
      )}

      {/* MODALS */}

      {/* 1. Free Register / Login Modal */}
      <AuthModal 
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        onSwitchTestAccount={handleSwitchTestAccount}
        showToast={showToast}
      />

      {/* 2. Service Detail Modal */}
      <ServiceDetailModal 
        service={detailModal.service}
        isOpen={detailModal.isOpen}
        hasCreatorProfile={hasCreatorProfile}
        onOpenAuth={() => setAuthModalOpen(true)}
        onClose={() => setDetailModal({ isOpen: false, service: null })}
        onBookNow={(s) => {
          setDetailModal({ isOpen: false, service: null });
          handleOpenBookModal(s);
        }}
      />

      {/* 3. Booking & Checkout Intake Modal */}
      <BookingCheckoutModal 
        isOpen={bookModal.isOpen}
        onClose={() => setBookModal({ isOpen: false, service: null })}
        selectedService={bookModal.service}
        creator={creator}
        showToast={showToast}
        onOrderCreated={handleOrderCreated}
      />

      {/* 4. Order Detail & Lifecycle Tracking Modal */}
      <OrderDetailModal 
        isOpen={orderDetailModal.isOpen}
        order={orderDetailModal.order}
        onClose={() => setOrderDetailModal({ isOpen: false, order: null })}
        onUpdateOrder={(updated) => {
          setOrderDetailModal({ isOpen: true, order: updated });
          setDashboardRefreshKey(k => k + 1);
        }}
        showToast={showToast}
        onViewInvoice={handleViewInvoice}
      />

      {/* 5. Printable Tax Invoice / Receipt Modal */}
      <InvoiceModal 
        isOpen={invoiceModal.isOpen}
        order={invoiceModal.order}
        onClose={() => setInvoiceModal({ isOpen: false, order: null })}
      />

      {/* 6. AI Mode Creator Growth Coach */}
      <AICreatorCoach 
        isOpen={aiCoachOpen}
        onToggle={() => setAiCoachOpen(prev => !prev)}
        creator={creator}
        onSelectService={handleOpenBookModal}
        onViewDetail={handleOpenDetailModal}
      />

      {/* Toast Notification Container */}
      <Toast toast={toast} />
    </div>
  );
}
