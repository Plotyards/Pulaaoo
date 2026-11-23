import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import VideoEditingSuite from './components/VideoEditingSuite';
import ShootConfigurator from './components/ShootConfigurator';
import TalentRoster from './components/TalentRoster';
import ScopeCalculator from './components/ScopeCalculator';
import CaseStudies from './components/CaseStudies';
import FaqSection from './components/FaqSection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import AdminDashboard from './components/AdminDashboard';
import Toast from './components/Toast';
import { fetchHealth } from './services/api';
import { MessageCircle } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState('main'); // 'main' or 'admin'
  const [modalState, setModalState] = useState({
    isOpen: false,
    service: 'all',
    prefillNotes: ''
  });
  const [toast, setToast] = useState({ visible: false, message: '' });
  const [dbStatus, setDbStatus] = useState(null);

  useEffect(() => {
    fetchHealth().then(res => {
      if (res && res.database) {
        setDbStatus(res.database);
      }
    }).catch(() => {});
  }, []);

  const showToast = (message) => {
    setToast({ visible: true, message });
    setTimeout(() => {
      setToast({ visible: false, message: '' });
    }, 4000);
  };

  const handleOpenModal = (options = {}) => {
    setModalState({
      isOpen: true,
      service: options.service || 'all',
      prefillNotes: options.prefillNotes || ''
    });
  };

  const handleCloseModal = () => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="min-h-screen bg-[#140124] text-white selection:bg-[#B8F500] selection:text-[#140124] relative">
      {/* Background Ambience Grain Overlay */}
      <div className="grain-overlay" />

      {/* Navigation Header */}
      <Navbar 
        onOpenModal={handleOpenModal} 
        activeView={activeView}
        setActiveView={setActiveView}
        dbStatus={dbStatus}
      />

      {/* Public View vs Admin CRM View */}
      {activeView === 'main' ? (
        <main>
          <Hero onOpenModal={handleOpenModal} />
          <MarqueeTicker />
          <VideoEditingSuite onOpenModal={handleOpenModal} showToast={showToast} />
          <ShootConfigurator onOpenModal={handleOpenModal} />
          <TalentRoster onOpenModal={handleOpenModal} />
          <ScopeCalculator onOpenModal={handleOpenModal} showToast={showToast} />
          <CaseStudies />
          <FaqSection />
          <CtaBanner onOpenModal={handleOpenModal} />
          <Footer onOpenModal={handleOpenModal} />

          {/* Floating WhatsApp Quick Action Button */}
          <div className="fixed bottom-6 right-6 z-30 flex items-center gap-3">
            <a 
              href="https://wa.me/919876543210?text=Hi%20PULAA%E2%88%9E!%20I%20am%20an%20influencer%20interested%20in%20your%20services." 
              target="_blank" 
              rel="noreferrer"
              className="flex items-center gap-2.5 bg-[#B8F500] hover:bg-[#c9ff1a] text-[#140124] px-4 py-3 rounded-full font-bold text-xs shadow-2xl transition-all transform hover:scale-105" 
              title="Direct WhatsApp Hotline"
            >
              <MessageCircle className="w-5 h-5 fill-current" />
              <span className="hidden sm:inline">WhatsApp Fast Lane</span>
            </a>
          </div>
        </main>
      ) : (
        <AdminDashboard 
          onBackToPublic={() => setActiveView('main')} 
          showToast={showToast}
          dbStatus={dbStatus}
        />
      )}

      {/* Dynamic Booking & Intake Modal */}
      <BookingModal 
        isOpen={modalState.isOpen}
        onClose={handleCloseModal}
        initialOptions={modalState}
        showToast={showToast}
      />

      {/* Toast Notification Container */}
      <Toast toast={toast} />
    </div>
  );
}
