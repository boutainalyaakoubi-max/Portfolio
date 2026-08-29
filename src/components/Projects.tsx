import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FolderKanban, 
  ArrowUpRight, 
  CheckCircle2, 
  TrendingUp, 
  Building2, 
  Calendar, 
  ShieldCheck, 
  FlaskConical, 
  BarChart3, 
  Award,
  Layers
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';
import { ProjectModal } from './ProjectModal';

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Tous les projets' },
    { id: 'Procédés & Chimie', label: 'Procédés & Chimie (OCP)' },
    { id: 'Data & Power BI', label: 'Dashboard HSE (SGTM)' },
    { id: 'Qualité & Agroalimentaire', label: 'Qualité BRCGS/IFS' },
    { id: 'QHSE & Sécurité', label: 'Sécurité & Risques Chimiques' },
  ];

  const filteredProjects = PROJECTS.filter((proj) => {
    if (activeCategory === 'all') return true;
    return proj.category === activeCategory;
  });

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Procédés & Chimie':
        return FlaskConical;
      case 'Data & Power BI':
        return BarChart3;
      case 'Qualité & Agroalimentaire':
        return Award;
      default:
        return ShieldCheck;
    }
  };

  return (
    <section id="projets" className="py-20 bg-slate-950/60 relative border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <FolderKanban className="w-3.5 h-3.5" />
            <span>Projets Phares & Études de Cas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Réalisations Techniques à Fort Impact
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            Découvrez des études de cas détaillées alliant recherche appliquée, optimisation des procédés, digitalisation Power BI et réussite d'audits inopinés.
          </p>

          {/* Categories Filter */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20 font-bold'
                    : 'bg-slate-900 text-slate-300 hover:text-white hover:bg-slate-850 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => {
            const Icon = getCategoryIcon(project.category);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all duration-300 p-6 sm:p-7 shadow-xl flex flex-col justify-between group hover:shadow-2xl hover:shadow-emerald-950/20"
              >
                <div>
                  {/* Top badges */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-slate-800 text-emerald-400 group-hover:scale-105 transition-transform">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-slate-800/80 text-emerald-300 text-[11px] font-semibold border border-slate-700">
                        {project.category}
                      </span>
                    </div>
                    <span className="text-xs font-mono text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-850">
                      {project.period}
                    </span>
                  </div>

                  {/* Title & Context */}
                  <h3 className="text-xl font-bold text-white group-hover:text-emerald-400 transition-colors leading-snug mb-1">
                    {project.title}
                  </h3>
                  <p className="text-xs font-semibold text-teal-300 flex items-center gap-1.5 mb-3">
                    <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span>{project.clientOrContext}</span>
                  </p>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Impact Metric Callout */}
                  <div className="p-3.5 rounded-xl bg-slate-950/80 border border-emerald-500/20 flex items-center justify-between mb-4">
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase tracking-wider block font-medium">Impact Clé :</span>
                      <span className="text-xs font-bold text-slate-200">{project.impactLabel}</span>
                    </div>
                    <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                      {project.impactMetric}
                    </span>
                  </div>

                  {/* 2 Key Results Bullet preview */}
                  <div className="space-y-1.5 mb-5">
                    {project.results.slice(0, 2).map((res, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="line-clamp-2">{res}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Tech tags + Open modal button */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 3).map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2 py-0.5 rounded bg-slate-950 text-[10px] font-medium text-slate-400 border border-slate-850"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-1.5 py-0.5 text-[10px] text-slate-500">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>

                  <button
                    id={`project-details-${project.id}`}
                    onClick={() => setSelectedProject(project)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 text-xs font-bold transition-all border border-emerald-500/30 group/btn shrink-0"
                  >
                    <span>Détails</span>
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </button>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
