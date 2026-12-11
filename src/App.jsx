import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import AnnouncementBar from './components/AnnouncementBar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Modal from './components/Modal';
import ApplicationPortal from './components/ApplicationPortal';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const InitiativesPage = lazy(() => import('./pages/InitiativesPage'));
const EventsPage = lazy(() => import('./pages/EventsPage'));
const LiveProjectsPage = lazy(() => import('./pages/LiveProjectsPage'));
const CommunityPage = lazy(() => import('./pages/CommunityPage'));
const OurImpactPage = lazy(() => import('./pages/OurImpactPage'));

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const raf = requestAnimationFrame(() => {
        const target = document.querySelector(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
      return () => cancelAnimationFrame(raf);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return undefined;
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  const [joinModal, setJoinModal] = useState({
    open: false,
    track: 'student',
    interest: '',
  });

  const openJoinModal = (track = 'student', interest = '') => {
    setJoinModal({ open: true, track, interest });
  };

  const closeJoinModal = () => {
    setJoinModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050816] text-slate-100">
      <ScrollToTop />
      <AnnouncementBar />
      <Navbar onJoinClick={() => openJoinModal('student', 'InteractUp Ecosystem')} />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="flex min-h-[60vh] items-center justify-center">
              <div className="h-10 w-10 animate-spin rounded-full border-2 border-electric-400 border-t-transparent" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage onOpenJoin={openJoinModal} />} />
            <Route path="/about" element={<AboutPage onOpenJoin={openJoinModal} />} />
            <Route path="/initiatives" element={<InitiativesPage onOpenJoin={openJoinModal} />} />
            <Route path="/events" element={<EventsPage onOpenJoin={openJoinModal} />} />
            <Route path="/live-projects" element={<LiveProjectsPage onOpenJoin={openJoinModal} />} />
            <Route path="/community" element={<CommunityPage onOpenJoin={openJoinModal} />} />
            <Route path="/our-impact" element={<OurImpactPage onOpenJoin={openJoinModal} />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer onJoinClick={() => openJoinModal('student', 'InteractUp Community')} />

      <Modal
        isOpen={joinModal.open}
        onClose={closeJoinModal}
        title="InteractUp Application Portal"
        badge="100% Free Student Access"
        subtitle="Join circles, register campus chapters, or partner on Pan-India live projects."
        maxWidth="max-w-3xl"
      >
        <ApplicationPortal
          defaultTrack={joinModal.track}
          prefillInterest={joinModal.interest}
        />
      </Modal>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
}
