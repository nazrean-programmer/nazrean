import React from 'react';
import { ArrowUp, Heart, FileDown, Eye, Mail, Phone } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface FooterProps {
  onOpenResumeModal: () => void;
  onDownloadResume: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenResumeModal, onDownloadResume }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-slate-900 bg-slate-950/90 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-900">
          {/* Brand Info */}
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base font-bold text-white font-display">
              {personalInfo.name}
            </h4>
            <p className="text-slate-400 text-xs">
              Master of Computer Applications (MCA) • Holy Cross College
            </p>
          </div>

          {/* Quick jump links */}
          <div className="flex flex-wrap justify-center gap-4 text-xs font-medium text-slate-300">
            <a href="#about" className="hover:text-indigo-400 transition-colors">About</a>
            <a href="#skills" className="hover:text-indigo-400 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-indigo-400 transition-colors">Projects</a>
            <a href="#experience" className="hover:text-indigo-400 transition-colors">Experience</a>
            <a href="#education" className="hover:text-indigo-400 transition-colors">Education</a>
            <a href="#certifications" className="hover:text-indigo-400 transition-colors">Certifications</a>
            <a href="#contact" className="hover:text-indigo-400 transition-colors">Contact</a>
          </div>

          {/* CV & Scroll To Top */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenResumeModal}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Eye className="w-3.5 h-3.5 text-indigo-400" />
              <span>Resume</span>
            </button>
            
            <button
              onClick={onDownloadResume}
              className="px-3 py-1.5 rounded-lg bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 text-xs flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>PDF</span>
            </button>

            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white border border-slate-800 cursor-pointer transition-colors"
              aria-label="Scroll back to top"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Nazrean Jameela M.L. All Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <a href={`tel:${personalInfo.phone}`} className="hover:text-slate-400 transition-colors">
              +91 {personalInfo.phone}
            </a>
            <span>•</span>
            <a href={`mailto:${personalInfo.email}`} className="hover:text-slate-400 transition-colors">
              {personalInfo.email}
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};
