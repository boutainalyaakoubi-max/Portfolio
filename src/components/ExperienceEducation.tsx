import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Briefcase, 
  GraduationCap, 
  Building2, 
  Calendar, 
  MapPin, 
  ChevronRight, 
  CheckCircle2, 
  Award, 
  Sparkles, 
  Tag, 
  FileText,
  Filter
} from 'lucide-react';
import { EXPERIENCES, EDUCATIONS } from '../data/portfolioData';

export const ExperienceEducation: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'experiences' | 'education'>('all');
  const [selectedExpFilter, setSelectedExpFilter] = useState<string>('all');

  const expCategories = [
    { id: 'all', label: 'Toutes les catégories' },
    { id: 'HSE', label: 'HSE & Environnement' },
    { id: 'Qualité', label: 'Qualité & Agro' },
    { id: 'Procédés', label: 'Procédés & Chimie' },
    { id: 'Amélioration Continue', label: 'Amélioration Continue' },
  ];

  const filteredExperiences = EXPERIENCES.filter((exp) => {
    if (selectedExpFilter === 'all') return true;
    return exp.category === selectedExpFilter;
  });

  return (
    <section id="parcours" className="py-20 relative border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Mon Parcours</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Expériences Industrielles & Cursus Académique
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            Une trajectoire riche en responsabilités opérationnelles, depuis les chantiers de génie civil de premier plan jusqu'aux unités agroalimentaires et sites miniers.
          </p>

          {/* Primary View Switcher */}
          <div className="inline-flex items-center gap-1.5 p-1.5 mt-8 bg-slate-900 border border-slate-800 rounded-2xl shadow-inner">
            <button
              id="tab-all"
              onClick={() => setActiveTab('all')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'all'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              Vue Complète
            </button>
            <button
              id="tab-experiences"
              onClick={() => setActiveTab('experiences')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'experiences'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Expériences ({EXPERIENCES.length})</span>
            </button>
            <button
              id="tab-education"
              onClick={() => setActiveTab('education')}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'education'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Formations ({EDUCATIONS.length})</span>
            </button>
          </div>
        </div>

        {/* Sub-filter for Experiences */}
        {(activeTab === 'all' || activeTab === 'experiences') && (
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            <span className="text-xs font-semibold text-slate-400 flex items-center gap-1 mr-1">
              <Filter className="w-3 h-3" /> Filtrer par secteur :
            </span>
            {expCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedExpFilter(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedExpFilter === cat.id
                    ? 'bg-slate-800 text-emerald-300 border border-emerald-500/40 shadow-sm'
                    : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 border border-slate-800/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        )}

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* EXPERIENCES COLUMN */}
          {(activeTab === 'all' || activeTab === 'experiences') && (
            <div className={`${activeTab === 'experiences' ? 'lg:col-span-12 max-w-4xl mx-auto' : activeTab === 'all' ? 'lg:col-span-7' : 'hidden'} space-y-6`}>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-emerald-400" />
                  <span>Expériences Professionnelles</span>
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  {filteredExperiences.length} postes répertoriés
                </span>
              </div>

              <div className="space-y-6 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-slate-800">
                {filteredExperiences.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="relative pl-10 group"
                  >
                    {/* Timeline Node */}
                    <div className="absolute left-1.5 top-1.5 w-5 h-5 rounded-full bg-slate-900 border-2 border-emerald-500 flex items-center justify-center -translate-x-1/2 group-hover:scale-125 transition-transform shadow-md shadow-emerald-500/30">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-400"></div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-800 group-hover:border-slate-700 transition-all shadow-xl">
                      
                      {/* Header info */}
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h4 className="text-base sm:text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                              {exp.role}
                            </h4>
                            {exp.isCurrent && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                                Actuel
                              </span>
                            )}
                          </div>
                          
                          <div className="text-sm font-semibold text-emerald-400 flex items-center gap-1.5 mt-0.5">
                            <Building2 className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>{exp.company}</span>
                            {exp.projectOrDivision && (
                              <span className="text-slate-400 font-normal">({exp.projectOrDivision})</span>
                            )}
                          </div>
                        </div>

                        <div className="text-right">
                          <div className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-slate-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                            <Calendar className="w-3 h-3 text-emerald-400" />
                            <span>{exp.period}</span>
                          </div>
                          <div className="text-[11px] text-slate-400 mt-1 flex items-center justify-end gap-1">
                            <MapPin className="w-3 h-3 text-slate-500" />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      {/* Brief Summary */}
                      <p className="text-xs sm:text-sm text-slate-300 my-3 leading-relaxed">
                        {exp.summary}
                      </p>

                      {/* Responsibilities list */}
                      <div className="space-y-1.5 my-3 pt-2 border-t border-slate-800/80">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Missions & Responsabilités Clés :
                        </span>
                        {exp.responsibilities.map((resp, rIdx) => (
                          <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                            <ChevronRight className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{resp}</span>
                          </div>
                        ))}
                      </div>

                      {/* Key achievements */}
                      {exp.keyAchievements && exp.keyAchievements.length > 0 && (
                        <div className="mt-3 p-3 rounded-xl bg-slate-950/80 border border-emerald-500/20">
                          <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1 mb-1.5">
                            <Sparkles className="w-3.5 h-3.5" />
                            Résultats & Impacts Majeurs :
                          </span>
                          <div className="space-y-1">
                            {exp.keyAchievements.map((ach, aIdx) => (
                              <div key={aIdx} className="flex items-start gap-2 text-xs text-slate-200">
                                <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                                <span>{ach}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tags / Standards */}
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-slate-800/60">
                        {exp.toolsAndStandards.map((tool, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded bg-slate-950 text-[11px] font-medium text-slate-300 border border-slate-800"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>

                    </div>
                  </motion.div>
                ))}
              </div>

            </div>
          )}

          {/* EDUCATION COLUMN */}
          {(activeTab === 'all' || activeTab === 'education') && (
            <div className={`${activeTab === 'education' ? 'lg:col-span-12 max-w-4xl mx-auto' : activeTab === 'all' ? 'lg:col-span-5' : 'hidden'} space-y-6`}>
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <h3 className="text-xl font-extrabold text-white flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-teal-400" />
                  <span>Formation Académique</span>
                </h3>
                <span className="text-xs text-slate-400 font-mono">
                  {EDUCATIONS.length} diplômes
                </span>
              </div>

              <div className="space-y-5">
                {EDUCATIONS.map((edu, idx) => (
                  <motion.div
                    key={edu.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/40 transition-all shadow-lg group"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="px-2 py-0.5 rounded bg-teal-500/10 text-teal-300 text-[10px] font-bold border border-teal-500/20 inline-block mb-1">
                          {edu.degree}
                        </span>
                        <h4 className="text-base font-bold text-white group-hover:text-teal-300 transition-colors">
                          {edu.field}
                        </h4>
                      </div>
                      <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800 shrink-0">
                        {edu.period}
                      </span>
                    </div>

                    <div className="text-xs font-semibold text-slate-300 mb-2 flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-slate-400" />
                      <span>{edu.institution}</span>
                      <span className="text-slate-500">|</span>
                      <span className="text-slate-400">{edu.location}</span>
                    </div>

                    {edu.description && (
                      <p className="text-xs text-slate-300 leading-relaxed mb-3">
                        {edu.description}
                      </p>
                    )}

                    {edu.highlights && edu.highlights.length > 0 && (
                      <div className="space-y-1 pt-2 border-t border-slate-800/80">
                        {edu.highlights.map((hl, hIdx) => (
                          <div key={hIdx} className="flex items-start gap-1.5 text-xs text-slate-300">
                            <ChevronRight className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                            <span>{hl}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Academic Strengths summary card */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-950/40 to-slate-900 border border-teal-500/30">
                <h4 className="text-sm font-bold text-teal-300 flex items-center gap-1.5 mb-2">
                  <Award className="w-4 h-4" />
                  <span>Double Compétence Technique & Managériale</span>
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Le parcours à la Faculté des Sciences et Techniques de Fès confère une solide compréhension de la science des matériaux, des bilans thermodynamiques et de la chimie industrielle, complétée par une maîtrise des démarches qualité et HSE.
                </p>
              </div>

            </div>
          )}

        </div>

      </div>
    </section>
  );
};
