/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AboutAndTools } from './components/AboutAndTools';
import { BookingModal } from './components/BookingModal';
import { ContactFooter } from './components/ContactFooter';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProcessAndWork } from './components/ProcessAndWork';
import { ReelLightboxModal } from './components/ReelLightboxModal';
import { Services } from './components/Services';
import {
  REEL_PROJECTS,
  SHOWREEL_FEATURE,
  type ReelProject,
} from './data/portfolioData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ReelProject | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingRef, setBookingRef] = useState('');

  const handleOpenBooking = (projectRef = '') => {
    setBookingRef(projectRef);
    setBookingOpen(true);
  };

  const handleNavigateReel = (direction: 'prev' | 'next') => {
    if (!selectedProject || selectedProject.id === SHOWREEL_FEATURE.id) return;
    const idx = REEL_PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % REEL_PROJECTS.length
        : (idx - 1 + REEL_PROJECTS.length) % REEL_PROJECTS.length;
    setSelectedProject(REEL_PROJECTS[nextIdx]);
  };

  return (
    <div className="min-h-screen bg-[#0a0808] text-[#e8d9c5] flex flex-col">
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      <main className="flex-1">
        <Hero
          onPlayShowreel={() => setSelectedProject(SHOWREEL_FEATURE)}
          onOpenBooking={() => handleOpenBooking()}
        />
        <Services />
        <ProcessAndWork onSelectProject={(project) => setSelectedProject(project)} />
        <AboutAndTools />
      </main>

      <ContactFooter onOpenBooking={() => handleOpenBooking()} />

      <ReelLightboxModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNavigate={
          selectedProject && selectedProject.id !== SHOWREEL_FEATURE.id
            ? handleNavigateReel
            : undefined
        }
        onRequestSimilar={(title) => {
          setSelectedProject(null);
          handleOpenBooking(title);
        }}
      />

      <BookingModal
        isOpen={bookingOpen}
        initialProjectRef={bookingRef}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
}
