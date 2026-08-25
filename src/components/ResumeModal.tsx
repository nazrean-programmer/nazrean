import React, { useState } from 'react';
import { 
  X, 
  FileDown, 
  Printer, 
  Copy, 
  Check, 
  Sparkles, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Award, 
  GraduationCap, 
  Briefcase, 
  FolderKanban, 
  Cpu, 
  Layers 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { personalInfo, educationList, internshipList, projectList, skillsList, certificationsList } from '../data/portfolioData';
import { generatePdfResume, getMarkdownResume } from '../utils/resumeGenerator';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const handleDownloadPdf = () => {
    setDownloading(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    
    setTimeout(() => {
      generatePdfResume();
      setDownloading(false);
    }, 400);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(getMarkdownResume());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden my-6 flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Control Bar */}
        <div className="p-4 sm:p-5 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-lg bg-indigo-500/20 text-indigo-400">
              <FileDown className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-white font-display">
                Curriculum Vitae Preview
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Nazrean_Jameela_ML_Resume.pdf
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleCopyText}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold cursor-pointer transition-colors"
              title="Copy Markdown representation"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied Markdown' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 text-xs font-semibold cursor-pointer transition-colors"
              title="Print via browser"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span>Print / Save PDF</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md shadow-indigo-600/30 cursor-pointer transition-all active:scale-95"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>{downloading ? 'Generating...' : 'Download PDF'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white border border-slate-700 cursor-pointer ml-1"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Document Canvas */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-slate-950/60">
          <div className="max-w-3xl mx-auto bg-white text-slate-900 p-8 sm:p-12 rounded-2xl shadow-xl border border-slate-200 print-resume-container font-sans">
            
            {/* Header */}
            <div className="border-b-2 border-slate-800 pb-5 mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-950 font-display">
                {personalInfo.name}
              </h1>
              <p className="text-sm font-semibold text-indigo-700 mt-0.5 tracking-wide">
                Master of Computer Applications (MCA) • Software Developer & Data Analyst
              </p>

              <div className="flex flex-wrap items-center gap-y-1 gap-x-4 mt-3 text-xs text-slate-600 font-medium">
                <span className="flex items-center gap-1">
                  <strong>Phone:</strong> +91 {personalInfo.phone}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <strong>Email:</strong> {personalInfo.email}
                </span>
                <span>•</span>
                <span>
                  <strong>Location:</strong> Tamil Nadu, India
                </span>
              </div>
            </div>

            {/* 1. PROFESSIONAL SUMMARY */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2 font-display">
                Professional Summary
              </h2>
              <p className="text-xs leading-relaxed text-slate-700">
                Motivated Master of Computer Applications (MCA) scholar at Holy Cross College with strong competencies in <strong className="text-slate-900">Java, Python, C, C++, MySQL, PL/SQL</strong>, and <strong className="text-slate-900">Power BI Data Analytics</strong>. Demonstrates practical experience through departmental projects (Pet Adoption & Sales, Tea Shop POS) and specialized internships at T4TEQ Software Solutions and HCC-IICT Sensors. Certified in Consumer Behavior (SWAYAM) and English Typewriting.
              </p>
            </div>

            {/* 2. EDUCATION */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-3 font-display">
                Education
              </h2>
              <div className="space-y-4">
                {educationList.map((edu) => (
                  <div key={edu.id} className="text-xs">
                    <div className="flex justify-between items-baseline font-bold text-slate-900">
                      <span>{edu.degree}</span>
                      <span className="text-[11px] font-semibold text-slate-600">{edu.period}</span>
                    </div>
                    <div className="text-slate-700 italic">
                      {edu.institution}, {edu.location} ({edu.status})
                    </div>
                    <ul className="list-disc list-inside mt-1 text-slate-600 space-y-0.5 pl-1">
                      {edu.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. TECHNICAL SKILLS */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2.5 font-display">
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-xs text-slate-700">
                <div>
                  <strong className="text-slate-900">Programming Languages:</strong> Java, Python, C, C++
                </div>
                <div>
                  <strong className="text-slate-900">Database Management:</strong> MySQL, PL/SQL, Triggers, Procedures
                </div>
                <div>
                  <strong className="text-slate-900">Data Analytics:</strong> Power BI Dashboards, DAX, EDA, Excel
                </div>
                <div>
                  <strong className="text-slate-900">Core Concepts & Tools:</strong> Data Structures, OOP, Sensor Telemetry, Git
                </div>
              </div>
            </div>

            {/* 4. INTERNSHIPS & EXPERIENCE */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-3 font-display">
                Internships & Practical Training
              </h2>
              <div className="space-y-4">
                {internshipList.map((intern) => (
                  <div key={intern.id} className="text-xs">
                    <div className="flex justify-between items-baseline font-bold text-slate-900">
                      <span>{intern.role} — <span className="text-indigo-800">{intern.organization}</span></span>
                      <span className="text-[11px] font-semibold text-slate-600">{intern.period}</span>
                    </div>
                    <p className="text-slate-700 mt-0.5">{intern.description}</p>
                    <ul className="list-disc list-inside mt-1 text-slate-600 space-y-0.5 pl-1">
                      {intern.responsibilities.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* 5. PROJECTS */}
            <div className="mb-6">
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-3 font-display">
                Academic & Departmental Projects
              </h2>
              <div className="space-y-4">
                {projectList.map((proj) => (
                  <div key={proj.id} className="text-xs">
                    <div className="flex justify-between items-baseline font-bold text-slate-900">
                      <span>{proj.title} <span className="text-indigo-700 font-semibold">({proj.type})</span></span>
                      <span className="text-[11px] text-slate-500 font-mono">{proj.techStack.join(', ')}</span>
                    </div>
                    <p className="text-slate-700 mt-0.5">{proj.description}</p>
                    <div className="mt-1 text-slate-600">
                      <strong>Key Deliverables:</strong> {proj.keyFeatures.slice(0, 2).join(' • ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* 6. CERTIFICATIONS & ACHIEVEMENTS */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1 mb-2 font-display">
                Certifications, Workshops & Achievements
              </h2>
              <ul className="list-disc list-inside text-xs text-slate-700 space-y-1 pl-1">
                {certificationsList.map((cert) => (
                  <li key={cert.id}>
                    <strong className="text-slate-900">{cert.title}</strong> — {cert.issuer} ({cert.yearOrDate})
                  </li>
                ))}
              </ul>
            </div>

            {/* Declaration */}
            <div className="mt-8 pt-4 border-t border-slate-300 text-[10px] text-slate-500 flex justify-between items-center">
              <span>I hereby declare that the information stated above is authentic to the best of my knowledge.</span>
              <span className="font-bold text-slate-700 font-display">— NAZREAN JAMEELA M.L</span>
            </div>

          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between no-print">
          <span className="text-xs text-slate-400 font-mono">
            Holy Cross College • Master of Computer Applications
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>
  );
};
