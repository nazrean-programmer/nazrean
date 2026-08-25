import React, { useState } from 'react';
import { 
  FileDown, 
  Eye, 
  Send, 
  Phone, 
  Mail, 
  Github, 
  Linkedin, 
  Check, 
  Copy, 
  GraduationCap, 
  Briefcase, 
  FolderKanban, 
  Award,
  Sparkles,
  ArrowRight,
  Terminal
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenResumeModal: () => void;
  onDownloadResume: () => void;
  onOpenContact: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenResumeModal,
  onDownloadResume,
  onOpenContact
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyToClipboard = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2500);
  };

  const statHighlights = [
    {
      label: "Education",
      value: "MCA & BCA",
      sub: "Holy Cross College & Pope John Paul II",
      icon: GraduationCap,
      color: "from-blue-500/20 to-indigo-500/20 text-indigo-400 border-indigo-500/30"
    },
    {
      label: "Internships",
      value: "2 Completed",
      sub: "T4TEQ Analytics & HCC-IICT Sensors",
      icon: Briefcase,
      color: "from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30"
    },
    {
      label: "Projects",
      value: "2 Solutions",
      sub: "Pet Adoption System & Tea POS",
      icon: FolderKanban,
      color: "from-violet-500/20 to-purple-500/20 text-violet-400 border-violet-500/30"
    },
    {
      label: "Certificates",
      value: "4 Honors",
      sub: "SWAYAM, Typewriting, Adzap, Web Fest",
      icon: Award,
      color: "from-amber-500/20 to-orange-500/20 text-amber-400 border-amber-500/30"
    }
  ];

  return (
    <section id="about" className="relative pt-32 pb-20 overflow-hidden">
      {/* Ambient background glow elements */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyan-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-2/3 left-10 w-[300px] h-[300px] bg-purple-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Text Column */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-indigo-500/30 text-indigo-300 text-xs font-medium backdrop-blur-sm shadow-inner">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>MCA Scholar @ Holy Cross College (2025–2027)</span>
            </div>

            {/* Headline with Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white font-display">
                NAZREAN JAMEELA <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-indigo-300">M.L</span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-300 font-display">
                Software Developer • Data & SQL Specialist • MCA Graduate
              </p>
            </div>

            {/* Bio summary */}
            <p className="text-base text-slate-400 max-w-2xl leading-relaxed mx-auto lg:mx-0">
              Passionate software engineer and data analyst with strong foundations in <strong className="text-slate-200 font-medium">Java, Python, MySQL, PL/SQL</strong>, and <strong className="text-slate-200 font-medium">Power BI</strong>. Experienced in building full-lifecycle departmental platforms, relational database architectures, and sensor telemetry analysis.
            </p>

            {/* Core Tech Stack Badges */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start pt-1">
              {['Java', 'Python', 'C / C++', 'MySQL', 'PL/SQL', 'Power BI', 'Data Analysis', 'Sensor Systems'].map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-mono font-medium rounded-md bg-slate-900/80 text-slate-300 border border-slate-800 hover:border-indigo-500/40 hover:text-indigo-200 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start pt-2">
              <button
                id="hero-download-cv-btn"
                onClick={onDownloadResume}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 transition-all cursor-pointer active:scale-95"
              >
                <FileDown className="w-4 h-4" />
                <span>Download Resume (PDF)</span>
              </button>

              <button
                id="hero-view-cv-btn"
                onClick={onOpenResumeModal}
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 font-semibold text-sm hover:border-slate-600 transition-all cursor-pointer active:scale-95"
              >
                <Eye className="w-4 h-4 text-indigo-400" />
                <span>Interactive Resume</span>
              </button>

              <a
                href="#contact"
                id="hero-contact-btn"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 text-indigo-300 border border-indigo-500/20 font-semibold text-sm hover:border-indigo-500/40 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Quick Contact Bar */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs text-slate-400">
              <a
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-1.5 hover:text-indigo-300 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-indigo-400" />
                <span>+91 {personalInfo.phone}</span>
              </a>
              <span className="text-slate-700">•</span>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-1.5 hover:text-indigo-300 transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-indigo-400" />
                <span>{personalInfo.email}</span>
              </a>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => copyToClipboard(personalInfo.email, 'email')}
                  className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300"
                  title="Copy email to clipboard"
                >
                  {copiedField === 'email' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedField === 'email' ? 'Copied!' : 'Copy Email'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Card / Interactive Terminal & Quick Details */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950/90 border border-slate-800/90 p-6 backdrop-blur-xl shadow-2xl space-y-6">
              
              {/* Terminal-style header */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 text-xs font-mono text-slate-400 flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-indigo-400" />
                    nazrean_jameela_profile.json
                  </span>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-950/80 border border-indigo-800/60 text-indigo-300">
                  Ready to Hire
                </span>
              </div>

              {/* Developer Profile Snapshot */}
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-cyan-500 to-indigo-400 p-[2px] shadow-lg shadow-indigo-500/25 shrink-0">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-2xl font-bold font-display text-indigo-300">
                    NJ
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-bold text-white font-display">
                    Nazrean Jameela M.L
                  </h3>
                  <p className="text-xs text-indigo-400 font-mono">
                    Master of Computer Applications (MCA)
                  </p>
                  <p className="text-xs text-slate-400">
                    Holy Cross College, Tiruchirappalli
                  </p>
                </div>
              </div>

              {/* Quick Info Grid */}
              <div className="space-y-2.5 text-xs">
                <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <span className="text-slate-400">Degree</span>
                  <span className="font-semibold text-slate-200">MCA (2025–2027)</span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <span className="text-slate-400">Undergraduate</span>
                  <span className="font-semibold text-slate-200">BCA (2022–2025)</span>
                </div>
                <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <span className="text-slate-400">Phone</span>
                  <a href={`tel:${personalInfo.phone}`} className="font-mono text-indigo-300 hover:underline">
                    +91 {personalInfo.phone}
                  </a>
                </div>
                <div className="flex justify-between items-center py-2 px-3 rounded-lg bg-slate-950/70 border border-slate-800/80">
                  <span className="text-slate-400">Email</span>
                  <a href={`mailto:${personalInfo.email}`} className="font-mono text-indigo-300 hover:underline truncate max-w-[190px]">
                    {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Social Links Bar */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <a
                  href={`mailto:${personalInfo.email}?subject=Inquiry%20from%20Portfolio`}
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-indigo-500/40 text-xs font-semibold transition-all"
                >
                  <Mail className="w-4 h-4 text-indigo-400" />
                  <span>Send Email</span>
                </a>
                <a
                  href={`https://wa.me/91${personalInfo.phone}?text=Hello%20Nazrean,%20I%20saw%20your%20portfolio!`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 hover:border-emerald-500/40 text-xs font-semibold transition-all"
                >
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>

              {/* Bottom fast button */}
              <button
                onClick={onOpenResumeModal}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-indigo-900/60 to-cyan-950/60 border border-indigo-500/40 hover:border-indigo-400 text-indigo-200 text-xs font-semibold flex items-center justify-center gap-2 group transition-all"
              >
                <span>View Full Curriculum Vitae</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

        </div>

        {/* 4 Feature Metric Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16">
          {statHighlights.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800/80 hover:border-slate-700 backdrop-blur-sm transition-all hover:translate-y-[-2px] group"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl bg-gradient-to-br border ${stat.color} shrink-0`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
                      {stat.label}
                    </span>
                    <span className="text-lg font-bold text-white font-display">
                      {stat.value}
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-xs text-slate-400 line-clamp-1 group-hover:text-slate-300 transition-colors">
                  {stat.sub}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
