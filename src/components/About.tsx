import React from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Award, 
  Activity, 
  FlaskConical, 
  Target, 
  Users2, 
  CheckCircle, 
  Sparkles,
  Compass,
  FileCheck
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  const pillars = [
    {
      icon: ShieldAlert,
      title: "Excellence HSE & Zéro Incident",
      color: "from-emerald-500/20 to-teal-500/5",
      border: "border-emerald-500/30",
      iconColor: "text-emerald-400",
      description: "Supervision rigoureuse de la sécurité sur chantiers à forte contrainte (SGTM), déploiement du PAE en zones environnementales sensibles, rédaction de PPSPS et animation de causeries sécurité engageantes."
    },
    {
      icon: Award,
      title: "Qualité Totale & Normes Internationales",
      color: "from-cyan-500/20 to-blue-500/5",
      border: "border-cyan-500/30",
      iconColor: "text-cyan-400",
      description: "Management de la conformité agroalimentaire et industrielle selon les référentiels les plus stricts : BRCGS (Grade AA+), IFS Food (Niveau Supérieur) et intégration de 8 certifications ISO majeures."
    },
    {
      icon: FlaskConical,
      title: "Génie des Matériaux & Procédés Chimiques",
      color: "from-amber-500/20 to-orange-500/5",
      border: "border-amber-500/30",
      iconColor: "text-amber-400",
      description: "Maîtrise des opérations unitaires, de la flottation inverse appliquée aux minerais de phosphates (+5% rendement BPL chez OCP Phosboucraa), des bilans de matière et de la gestion des risques chimiques en laboratoire."
    },
    {
      icon: Activity,
      title: "Lean Management & Pilotage Power BI",
      color: "from-purple-500/20 to-indigo-500/5",
      border: "border-purple-500/30",
      iconColor: "text-purple-400",
      description: "Optimisation de la productivité par le déploiement d'outils Kaizen, 5S et PDCA. Modélisation de tableaux de bord Power BI dynamiques pour une traçabilité temps réel et un pilotage proactif des indicateurs clés."
    }
  ];

  return (
    <section id="a-propos" className="py-20 bg-slate-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <Compass className="w-3.5 h-3.5" />
            <span>À Propos & Vision</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Une expertise transversale alliant <span className="text-emerald-400">Rigueur Technique</span> et <span className="text-teal-300">Excellence Terrain</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 leading-relaxed">
            Ingénieur diplômé de la Faculté des Sciences et Techniques de Fès, j'ai bâti un parcours solide combinant génie des procédés chimiques, conformité réglementaire QHSE et encadrement d'équipes de production sur des sites exigeants.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className={`p-6 rounded-2xl bg-gradient-to-br ${pillar.color} bg-slate-950/70 border ${pillar.border} backdrop-blur-sm hover:border-slate-600 transition-all group`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-slate-900 border border-slate-800 ${pillar.iconColor} group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Quote / Commitment Card */}
        <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 sm:p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-lg sm:text-xl font-bold text-white">
                "La sécurité et la qualité ne sont pas des contraintes, mais les fondations de la rentabilité industrielle."
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Mon approche repose sur l'écoute active des opérateurs, l'automatisation de la traçabilité et l'application stricte des standards internationaux.
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0">
              <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="block text-xs font-medium text-slate-400">Localisation</span>
                <span className="text-sm font-bold text-emerald-400">Fès / Rabat, Maroc</span>
              </div>
              <div className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-center">
                <span className="block text-xs font-medium text-slate-400">Statut</span>
                <span className="text-sm font-bold text-teal-300">Immédiatement Disponible</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
