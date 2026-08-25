import React, { useState } from 'react';
import { 
  FileCode, 
  Terminal, 
  Cpu, 
  Database, 
  Server, 
  BarChart3, 
  LineChart, 
  Globe, 
  CheckCircle2, 
  Sparkles,
  Layers,
  Search
} from 'lucide-react';
import { skillsList } from '../data/portfolioData';
import { SkillItem } from '../types';

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSkill, setActiveSkill] = useState<SkillItem | null>(skillsList[0]);

  const categories = ['All', 'Programming', 'Database', 'Data Analytics', 'Core CS'];

  const filteredSkills = skillsList.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch = skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          skill.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'FileCode': return <FileCode className="w-5 h-5" />;
      case 'Terminal': return <Terminal className="w-5 h-5" />;
      case 'Cpu': return <Cpu className="w-5 h-5" />;
      case 'Database': return <Database className="w-5 h-5" />;
      case 'Server': return <Server className="w-5 h-5" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5" />;
      case 'LineChart': return <LineChart className="w-5 h-5" />;
      case 'Globe': return <Globe className="w-5 h-5" />;
      default: return <FileCode className="w-5 h-5" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Programming': return 'text-indigo-400 bg-indigo-950/60 border-indigo-800/60';
      case 'Database': return 'text-cyan-400 bg-cyan-950/60 border-cyan-800/60';
      case 'Data Analytics': return 'text-emerald-400 bg-emerald-950/60 border-emerald-800/60';
      case 'Core CS': return 'text-violet-400 bg-violet-950/60 border-violet-800/60';
      default: return 'text-slate-400 bg-slate-900 border-slate-800';
    }
  };

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-indigo-950/70 border border-indigo-800/50 text-indigo-300 text-xs font-mono">
              <Layers className="w-3.5 h-3.5" />
              <span>TECHNICAL CAPABILITIES</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white font-display">
              Skills & Proficiencies
            </h2>
            <p className="text-slate-400 text-sm max-w-xl">
              Equipped with a solid foundation in programming, relational database engineering, and modern data visualization techniques.
            </p>
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skill (e.g. SQL, Python)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs bg-slate-900 border border-slate-800 rounded-xl text-slate-200 placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredSkills.map((skill) => {
            const isSelected = activeSkill?.name === skill.name;
            return (
              <div
                key={skill.name}
                onClick={() => setActiveSkill(skill)}
                className={`p-5 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between ${
                  isSelected
                    ? 'bg-slate-900/95 border-indigo-500 shadow-lg shadow-indigo-500/10 ring-1 ring-indigo-500/40'
                    : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/80'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl border ${getCategoryColor(skill.category)}`}>
                      {getIcon(skill.iconName)}
                    </div>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                      {skill.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white font-display group-hover:text-indigo-300 transition-colors">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-800/80">
                  <div className="flex justify-between items-center text-xs mb-1.5 font-mono">
                    <span className="text-slate-400">Proficiency</span>
                    <span className="text-indigo-400 font-bold">{skill.level}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-indigo-500 to-cyan-400 rounded-full transition-all duration-500"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Skill Deep Dive Banner */}
        {activeSkill && (
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-indigo-950/40 border border-indigo-500/30 backdrop-blur-md">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-indigo-400 uppercase tracking-wide">Featured Focus:</span>
                  <span className="text-sm font-bold text-white">{activeSkill.name}</span>
                </div>
                <p className="text-xs text-slate-300 max-w-3xl">
                  {activeSkill.description}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-slate-400 font-mono">Tested in Projects:</span>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-indigo-600/30 text-indigo-300 border border-indigo-500/40">
                  Pet System & Tea POS
                </span>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
