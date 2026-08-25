/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { generatePdfResume } from './utils/resumeGenerator';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const handleDownloadResume = () => {
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 }
    });
    generatePdfResume();
  };

  const handleOpenContact = () => {
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Top sticky navbar */}
      <Navbar
        onOpenResumeModal={() => setResumeModalOpen(true)}
        onDownloadResume={handleDownloadResume}
        onOpenContact={handleOpenContact}
      />

      {/* Main Content Sections */}
      <main>
        <HeroSection
          onOpenResumeModal={() => setResumeModalOpen(true)}
          onDownloadResume={handleDownloadResume}
          onOpenContact={handleOpenContact}
        />

        <SkillsSection />

        <ProjectsSection />

        <ExperienceSection />

        <CertificationsSection />

        <ContactSection />
      </main>

      {/* Footer */}
      <Footer
        onOpenResumeModal={() => setResumeModalOpen(true)}
        onDownloadResume={handleDownloadResume}
      />

      {/* Interactive Resume Modal Viewer */}
      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

