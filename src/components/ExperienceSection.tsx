import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Calendar, 
  MapPin, 
  CheckCircle2, 
  Cpu, 
  BarChart3, 
  Sparkles,
  ArrowUpRight
} from 'lucide-react';
import { educationList, internshipList } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative bg-slate-950/40 border-y border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid: 2 Columns for Internships & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* COLUMN 1: INTERNSHIPS & INDUSTRIAL EXPERIENCE */}
          <div className="space-y-6">
            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-emerald-950/70 border border-emerald-800/50 text-emerald-300 text-xs font-mono">
                <Briefcase className="w-3.5 h-3.5" />
                <span>PRACTICAL EXPERIENCE</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
                Internships & Training
              </h2>
              <p className="text-slate-400 text-xs">
                Industrial training in data analysis, BI dashboards, and hardware sensor telemetry.
              </p>
            </div>

            <div className="space-y-6">
              {internshipList.map((intern) => (
                <div
                  key={intern.id}
                  className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800/90 hover:border-emerald-500/40 backdrop-blur-sm transition-all space-y-4 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-mono text-emerald-400 font-semibold uppercase tracking-wider">
                        {intern.role}
                      </span>
                      <h3 className="text-lg font-bold text-white font-display group-hover:text-emerald-300 transition-colors">
                        {intern.organization}
                      </h3>
                    </div>
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-800/60 self-start sm:self-auto">
                      {intern.period}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {intern.description}
                  </p>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block">
                      Key Responsibilities & Deliverables:
                    </span>
                    {intern.responsibilities.map((resp, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex flex-wrap gap-1.5">
                    {intern.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-950 text-slate-400 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* COLUMN 2: ACADEMIC EDUCATION */}
          <div id="education" className="space-y-6">
            <div className="space-y-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-950/70 border border-indigo-800/50 text-indigo-300 text-xs font-mono">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>ACADEMIC BACKGROUND</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-display">
                Education
              </h2>
              <p className="text-slate-400 text-xs">
                Postgraduate and undergraduate degrees in Computer Applications.
              </p>
            </div>

            <div className="space-y-6">
              {educationList.map((edu) => (
                <div
                  key={edu.id}
                  className="p-6 rounded-3xl bg-slate-900/70 border border-slate-800/90 hover:border-indigo-500/40 backdrop-blur-sm transition-all space-y-4 group"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-white font-display group-hover:text-indigo-300 transition-colors">
                          {edu.degree}
                        </h3>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                          edu.status === 'In Progress'
                            ? 'bg-amber-950/80 text-amber-300 border-amber-800/60 animate-pulse'
                            : 'bg-indigo-950/80 text-indigo-300 border-indigo-800/60'
                        }`}>
                          {edu.status}
                        </span>
                      </div>
                      <p className="text-xs text-indigo-400 font-medium mt-0.5">
                        {edu.field}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs font-mono text-slate-400">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{edu.period}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-300">
                    <span className="font-semibold text-slate-200">{edu.institution}</span>
                    <span className="text-slate-600">•</span>
                    <span className="text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {edu.location}
                    </span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800/80">
                    <span className="text-[10px] font-mono uppercase text-slate-400 tracking-wider block">
                      Curriculum & Focus Areas:
                    </span>
                    {edu.highlights.map((item, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
