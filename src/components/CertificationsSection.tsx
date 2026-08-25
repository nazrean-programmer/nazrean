import React from 'react';
import { Award, CheckCircle, Sparkles, BookOpen, Trophy, ShieldCheck, FileCheck } from 'lucide-react';
import { certificationsList } from '../data/portfolioData';

export const CertificationsSection: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Certification':
        return <Award className="w-5 h-5 text-indigo-400" />;
      case 'Skill Certification':
        return <FileCheck className="w-5 h-5 text-emerald-400" />;
      case 'Workshop':
        return <BookOpen className="w-5 h-5 text-cyan-400" />;
      case 'Achievement':
        return <Trophy className="w-5 h-5 text-amber-400" />;
      default:
        return <Award className="w-5 h-5 text-indigo-400" />;
    }
  };

  return (
    <section id="certifications" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-amber-950/70 border border-amber-800/50 text-amber-300 text-xs font-mono">
              <Award className="w-3.5 h-3.5" />
              <span>HONORS & CREDENTIALS</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">
              Certifications & Achievements
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Professional credentials, national government certifications (SWAYAM), technical typewriting qualifications, and inter-collegiate recognitions.
            </p>
          </div>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificationsList.map((cert) => (
            <div
              key={cert.id}
              className="p-6 rounded-3xl bg-slate-900/60 border border-slate-800/90 hover:border-amber-500/40 backdrop-blur-sm transition-all hover:translate-y-[-3px] flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 group-hover:border-amber-500/40 transition-colors">
                    {getCategoryIcon(cert.category)}
                  </div>
                  <span className="px-2.5 py-0.5 text-[10px] font-mono font-semibold rounded-full bg-slate-950 text-amber-300 border border-amber-800/40">
                    {cert.badgeText}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] font-mono text-slate-400 block mb-1">
                    {cert.category} • {cert.yearOrDate}
                  </span>
                  <h3 className="text-lg font-bold text-white font-display group-hover:text-amber-300 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-medium text-indigo-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>

                <p className="text-xs text-slate-400 leading-relaxed">
                  {cert.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-1.5 text-[11px] text-emerald-400 font-mono">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Verified Academic Record</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
