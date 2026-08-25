import React, { useState } from 'react';
import { 
  FolderKanban, 
  HeartHandshake, 
  Coffee, 
  ArrowRight, 
  Database, 
  Code2, 
  Sparkles,
  Layers,
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { projectList } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const getProjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6 text-rose-400" />;
      case 'Coffee':
        return <Coffee className="w-6 h-6 text-amber-400" />;
      default:
        return <FolderKanban className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-950/70 border border-indigo-800/50 text-indigo-300 text-xs font-mono">
              <FolderKanban className="w-3.5 h-3.5" />
              <span>PROJECT PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">
              Academic & Departmental Projects
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Engineered practical software solutions for departmental operations and community services with normalized SQL schemas and clean codebases.
            </p>
          </div>

          <span className="text-xs font-mono text-slate-500 hidden md:block">
            Main & Mini Project Portfolios
          </span>
        </div>

        {/* Projects 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projectList.map((project) => (
            <div
              key={project.id}
              className="relative rounded-3xl bg-slate-900/60 border border-slate-800/90 hover:border-indigo-500/50 p-6 sm:p-8 backdrop-blur-sm transition-all hover:translate-y-[-4px] hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col justify-between group"
            >
              <div>
                {/* Top Badge & Type */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner group-hover:border-indigo-500/40 transition-colors">
                      {getProjectIcon(project.iconName)}
                    </div>
                    <div>
                      <span className="px-2.5 py-0.5 text-[11px] font-bold rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                        {project.type}
                      </span>
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">
                        {project.scope}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Project Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-white font-display group-hover:text-indigo-300 transition-colors mt-2">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  {project.description}
                </p>

                {/* Key Capabilities Checklist */}
                <div className="mt-5 space-y-2">
                  <span className="text-[11px] font-mono text-slate-400 uppercase tracking-wider block">
                    Core Functionalities:
                  </span>
                  {project.keyFeatures.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Database Structure highlight */}
                <div className="mt-5 p-3 rounded-xl bg-slate-950/70 border border-slate-800/80">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 mb-1.5">
                    <Database className="w-3.5 h-3.5" />
                    <span>Database Architecture</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono line-clamp-2">
                    {project.databaseDesign.slice(0, 2).join(' • ')}
                  </p>
                </div>
              </div>

              {/* Tech stack & Action Button */}
              <div className="mt-6 pt-5 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 text-[10px] font-mono font-medium rounded-md bg-slate-950 text-slate-400 border border-slate-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  id={`view-${project.id}-btn`}
                  onClick={() => setSelectedProject(project)}
                  className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-indigo-600/20 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/30 hover:border-indigo-500 text-xs font-semibold transition-all cursor-pointer shadow-sm shrink-0"
                >
                  <span>Explore Schema & Demo</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Deep-dive details modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
