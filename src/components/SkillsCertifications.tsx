import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Award, 
  ShieldCheck, 
  Layers, 
  Languages, 
  CheckCircle2, 
  BarChart, 
  Cpu, 
  Users, 
  TrendingUp, 
  Factory, 
  Search,
  ExternalLink,
  Sparkles
} from 'lucide-react';
import { CERTIFICATIONS, SKILL_CATEGORIES, LANGUAGES } from '../data/portfolioData';

export const SkillsCertifications: React.FC = () => {
  const [certFilter, setCertFilter] = useState<string>('all');
  const [searchCert, setSearchCert] = useState<string>('');

  const certCategories = [
    { id: 'all', label: 'Toutes (8)' },
    { id: 'Qualité', label: 'Qualité' },
    { id: 'Environnement & Énergie', label: 'Environnement & Énergie' },
    { id: 'Laboratoire & Santé', label: 'Laboratoire & Santé' },
    { id: 'Agro & Cosmétique', label: 'Agro & Cosmétique' },
    { id: 'Soft Skills', label: 'Soft Skills & Leadership' }
  ];

  const filteredCertifications = CERTIFICATIONS.filter((cert) => {
    const matchesCategory = certFilter === 'all' || cert.category === certFilter;
    const matchesSearch = cert.code.toLowerCase().includes(searchCert.toLowerCase()) ||
                          cert.title.toLowerCase().includes(searchCert.toLowerCase()) ||
                          cert.issuer.toLowerCase().includes(searchCert.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck': return ShieldCheck;
      case 'Factory': return Factory;
      case 'TrendingUp': return TrendingUp;
      case 'BarChart3': return BarChart;
      case 'Users': return Users;
      default: return Cpu;
    }
  };

  return (
    <section id="competences" className="py-20 relative bg-slate-900/40 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>Compétences & Certifications</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Maîtrise Normative & Savoir-Faire Industriel
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300">
            Un solide bagage combinant 8 certifications de management et d'audits, la maîtrise des outils Lean Manufacturing, ainsi que la digitalisation des indicateurs.
          </p>
        </div>

        {/* SECTION 1: CERTIFICATIONS SHOWCASE */}
        <div className="mb-20">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <Award className="w-5 h-5 text-emerald-400" />
                <span>Certifications & Accréditations ISO</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Délivrées par The Knights of Safety Academy et INJAZ Al-Maghrib
              </p>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-1.5">
              {certCategories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setCertFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    certFilter === cat.id
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredCertifications.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between group shadow-lg"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 font-mono font-bold text-xs border border-emerald-500/30">
                      {cert.code}
                    </span>
                    <span className="text-[10px] text-slate-400 bg-slate-950 px-2 py-0.5 rounded border border-slate-800">
                      {cert.badge}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors mb-1.5 leading-snug">
                    {cert.title}
                  </h4>

                  <p className="text-[11px] text-teal-400 font-medium mb-3">
                    {cert.issuer}
                  </p>

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {cert.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Certifié
                  </span>
                  <span className="font-mono text-slate-500">ID: {cert.id.toUpperCase()}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* SECTION 2: SKILLS BY DOMAIN */}
        <div className="mb-20">
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-teal-400" />
              <span>Domaines de Compétences & Outils Métiers</span>
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Évaluation des expertises techniques, managériales et méthodologiques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((cat, idx) => {
              const Icon = getCategoryIcon(cat.iconName);
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="flex items-center gap-3 pb-4 mb-4 border-b border-slate-800">
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h4 className="font-bold text-white text-base">
                        {cat.title}
                      </h4>
                    </div>

                    <div className="space-y-4">
                      {cat.skills.map((skill, sIdx) => (
                        <div key={sIdx} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-slate-200">{skill.name}</span>
                            <span className="font-mono text-emerald-400 font-bold">{skill.level}%</span>
                          </div>

                          {/* Progress bar */}
                          <div className="w-full h-1.5 rounded-full bg-slate-950 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full transition-all duration-500"
                              style={{ width: `${skill.level}%` }}
                            />
                          </div>

                          <p className="text-[11px] text-slate-400 leading-tight pt-0.5">
                            {skill.details}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* SECTION 3: LANGUAGES */}
        <div className="p-6 sm:p-8 rounded-2xl bg-slate-950 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-800">
            <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-400 border border-teal-500/20">
              <Languages className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">
                Compétences Linguistiques & Communication Internationale
              </h3>
              <p className="text-xs text-slate-400">
                Aisance relationnelle pour collaborer avec des équipes et clients multinationaux
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {LANGUAGES.map((lang, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/80 hover:border-teal-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-white text-sm">{lang.name}</span>
                    <span className="text-xs font-mono font-bold text-emerald-400">{lang.proficiency}%</span>
                  </div>
                  <span className="text-xs font-medium text-teal-300 block mb-2">{lang.level}</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{lang.comment}</p>
                </div>

                <div className="w-full h-1.5 rounded-full bg-slate-950 mt-3 overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 rounded-full"
                    style={{ width: `${lang.proficiency}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
