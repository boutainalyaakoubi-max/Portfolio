import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileDown, 
  Printer, 
  Linkedin, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Download, 
  Check, 
  Award, 
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Layers,
  Palette,
  FileCheck,
  CheckCircle,
  Eye,
  Sliders,
  TrendingUp
} from 'lucide-react';
import { PERSONAL_INFO, EXPERIENCES, EDUCATIONS, CERTIFICATIONS, LANGUAGES } from '../data/portfolioData';
import { exportCvFromDom, generateVectorCvPdf, triggerConfetti, CvPdfTheme } from '../utils/pdfGenerator';

export const CvDownloadSection: React.FC = () => {
  const [activeTheme, setActiveTheme] = useState<CvPdfTheme>('emerald');
  const [activePageView, setActivePageView] = useState<'all' | 'p1' | 'p2'>('all');
  const [downloading, setDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleHdDownload = async () => {
    setDownloading(true);
    try {
      await exportCvFromDom('cv-page-1-render', 'cv-page-2-render', 'Hamza_Azzaari_CV_Ingenieur_Production_Qualite.pdf');
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 4000);
    } catch (e) {
      console.error(e);
      generateVectorCvPdf(activeTheme);
    } finally {
      setDownloading(false);
    }
  };

  const handleVectorDownload = () => {
    generateVectorCvPdf(activeTheme);
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Color theme styles
  const themeClasses = {
    emerald: {
      accent: 'emerald',
      headerBg: 'bg-slate-900',
      headerAccent: 'bg-emerald-500',
      titleColor: 'text-emerald-400',
      tagBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      dotColor: 'text-emerald-500',
      sectionBar: 'bg-emerald-600',
      badgeBg: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
      borderAccent: 'border-emerald-500'
    },
    sapphire: {
      accent: 'blue',
      headerBg: 'bg-slate-950',
      headerAccent: 'bg-blue-600',
      titleColor: 'text-blue-400',
      tagBg: 'bg-blue-50 text-blue-800 border-blue-200',
      dotColor: 'text-blue-600',
      sectionBar: 'bg-blue-600',
      badgeBg: 'bg-blue-500/10 border-blue-500/30 text-blue-300',
      borderAccent: 'border-blue-600'
    },
    classic: {
      accent: 'slate',
      headerBg: 'bg-slate-900',
      headerAccent: 'bg-slate-700',
      titleColor: 'text-slate-300',
      tagBg: 'bg-slate-100 text-slate-800 border-slate-300',
      dotColor: 'text-slate-700',
      sectionBar: 'bg-slate-800',
      badgeBg: 'bg-slate-500/10 border-slate-500/30 text-slate-300',
      borderAccent: 'border-slate-800'
    }
  }[activeTheme];

  return (
    <section id="cv-download" className="py-20 relative border-t border-slate-800 bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 no-print-in-section">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <FileDown className="w-3.5 h-3.5" />
            <span>Dossier de Recrutement & Export PDF</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Curriculum Vitae Haute Définition
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
            Format 2 pages exécutif, calibré pour les directions industrielles, cabinets de recrutement et logiciels ATS. Téléchargez en PDF Haute Résolution ou personnalisez le thème.
          </p>
        </div>

        {/* TOP INTERACTIVE COMMAND BAR */}
        <div className="max-w-5xl mx-auto mb-10 p-6 rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 shadow-2xl no-print-in-section">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            
            {/* Left Info */}
            <div className="space-y-1 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="text-lg font-bold text-white">Hamza Azzaari – CV Ingénieur</span>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Calibré A4 (2 Pages)
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Génie des Matériaux & Procédés • QHSE & 8 Normes ISO • Agroalimentaire (BRCGS AA+) • BTP (SGTM) • OCP
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <button
                id="btn-download-hd-pdf"
                onClick={handleHdDownload}
                disabled={downloading}
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 active:bg-emerald-600 text-slate-950 font-black text-sm transition-all duration-200 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:-translate-y-0.5 cursor-pointer disabled:opacity-50"
              >
                {downloadSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-slate-950 font-bold" />
                    <span>CV Téléchargé avec Succès !</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    <span>Télécharger le CV (PDF HD)</span>
                  </>
                )}
              </button>

              <button
                id="btn-print-cv"
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-750 text-slate-200 hover:text-white font-semibold text-xs border border-slate-700 transition-colors"
                title="Imprimer ou enregistrer en PDF via le navigateur"
              >
                <Printer className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">Imprimer / PDF Navigateur</span>
              </button>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-blue-400 border border-slate-800 transition-colors"
                title="Consulter le profil LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Theme & Page view Switchers */}
          <div className="mt-5 pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
            
            {/* Theme Selector */}
            <div className="flex items-center gap-2">
              <Palette className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-400 font-medium">Style de couleur :</span>
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => setActiveTheme('emerald')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    activeTheme === 'emerald'
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Vert Émeraude (QHSE)
                </button>
                <button
                  onClick={() => setActiveTheme('sapphire')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    activeTheme === 'sapphire'
                      ? 'bg-blue-500/20 text-blue-300 border border-blue-500/40'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Bleu Saphir (Tech)
                </button>
                <button
                  onClick={() => setActiveTheme('classic')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all ${
                    activeTheme === 'classic'
                      ? 'bg-slate-700 text-slate-200 border border-slate-600'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Monochrome ATS
                </button>
              </div>
            </div>

            {/* View switcher */}
            <div className="flex items-center gap-2">
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              <span className="text-slate-400 font-medium">Aperçu :</span>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                <button
                  onClick={() => setActivePageView('all')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                    activePageView === 'all' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  2 Pages
                </button>
                <button
                  onClick={() => setActivePageView('p1')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                    activePageView === 'p1' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Page 1
                </button>
                <button
                  onClick={() => setActivePageView('p2')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                    activePageView === 'p2' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Page 2
                </button>
              </div>
            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* DOCUMENT CANVAS RENDERING (PIXEL-PERFECT A4 CONTAINER)         */}
        {/* ============================================================== */}
        <div className="flex flex-col items-center justify-center gap-12 max-w-4xl mx-auto">

          {/* ========================================== */}
          {/* PAGE 1                                     */}
          {/* ========================================== */}
          {(activePageView === 'all' || activePageView === 'p1') && (
            <div 
              id="cv-page-1-render"
              className="cv-print-page w-full max-w-[794px] bg-white text-slate-900 shadow-2xl rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
              style={{ minHeight: '1123px' }}
            >
              <div>
                {/* 1. Header Banner */}
                <div className={`${themeClasses.headerBg} text-white p-6 sm:p-7`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    
                    {/* Identity & Subtitle */}
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center font-mono font-bold text-white text-base">
                          HA
                        </div>
                        <div>
                          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-none">
                            {PERSONAL_INFO.name}
                          </h1>
                          <p className={`text-xs sm:text-sm font-extrabold ${themeClasses.titleColor} uppercase tracking-wider mt-1`}>
                            Ingénieur Génie des Matériaux & Procédés | Qualité Industrielle & HSE
                          </p>
                        </div>
                      </div>
                      
                      <p className="text-[11.5px] text-slate-300 pt-1">
                        Master FST Fès • Systèmes Intégrés QHSE (8 Normes ISO, BRCGS Grade AA+, IFS Food) • Lean Manufacturing (Kaizen, 5S)
                      </p>
                    </div>

                    {/* Contact details mini-card */}
                    <div className="bg-slate-800/90 p-3 rounded-xl border border-slate-700 text-[11px] text-slate-200 space-y-1 shrink-0">
                      <div className="flex items-center gap-2">
                        <Mail className="w-3 h-3 text-emerald-400" />
                        <span className="font-mono text-[10.5px]">{PERSONAL_INFO.email}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="w-3 h-3 text-emerald-400" />
                        <span>{PERSONAL_INFO.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3 h-3 text-emerald-400" />
                        <span>{PERSONAL_INFO.location} • Mobilité Maroc & Int.</span>
                      </div>
                    </div>

                  </div>
                </div>

                {/* 2. Key Metrics Strip */}
                <div className="bg-slate-50 border-b border-slate-200 px-6 py-2.5 grid grid-cols-4 gap-2 text-center text-xs">
                  <div className="border-r border-slate-200 last:border-r-0">
                    <span className="block font-black text-slate-900 text-xs sm:text-sm">+5% BPL</span>
                    <span className="text-[10px] text-slate-500 uppercase">Rendement OCP</span>
                  </div>
                  <div className="border-r border-slate-200 last:border-r-0">
                    <span className="block font-black text-emerald-700 text-xs sm:text-sm">Grade AA+</span>
                    <span className="text-[10px] text-slate-500 uppercase">Audit BRCGS / IFS</span>
                  </div>
                  <div className="border-r border-slate-200 last:border-r-0">
                    <span className="block font-black text-slate-900 text-xs sm:text-sm">8 Normes</span>
                    <span className="text-[10px] text-slate-500 uppercase">Certifications ISO</span>
                  </div>
                  <div>
                    <span className="block font-black text-emerald-700 text-xs sm:text-sm">100%</span>
                    <span className="text-[10px] text-slate-500 uppercase">PAE & PPSPS SGTM</span>
                  </div>
                </div>

                {/* 3. Main Content Body */}
                <div className="p-6 sm:p-7 space-y-5 text-slate-800 text-xs">
                  
                  {/* Section Profil */}
                  <div>
                    <div className="flex items-center gap-2 mb-2 pb-1 border-b border-slate-200">
                      <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                        Profil Professionnel & Synthèse
                      </h2>
                    </div>
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-[11.5px] leading-relaxed text-justify">
                      Ingénieur diplômé en <strong>Génie des Matériaux et des Procédés</strong> de la Faculté des Sciences et Techniques de Fès, alliant rigueur en génie chimique, maîtrise approfondie des <strong>Systèmes de Management Intégrés QHSE</strong> (8 normes ISO, BRCGS Grade AA+, IFS Food) et leadership opérationnel sur chantiers et usines de production. Fort d'expériences réussies en coordination HSE sur projets majeurs (<strong>SGTM</strong>), en management de la qualité et production agroalimentaire (<strong>EVOO Factory</strong>), et en optimisation de procédés miniers (<strong>OCP Phosboucraa</strong> : gain +5% BPL).
                    </div>
                  </div>

                  {/* Section Expériences (Page 1) */}
                  <div>
                    <div className="flex items-center gap-2 mb-3 pb-1 border-b border-slate-200">
                      <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                        Expériences Professionnelles (Chantiers & Production)
                      </h2>
                    </div>

                    <div className="space-y-4">
                      
                      {/* SGTM */}
                      <div className="pb-3.5 border-b border-slate-100 last:border-b-0">
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5">
                          <span className="font-extrabold text-slate-950 text-sm">{EXPERIENCES[0].role}</span>
                          <span className="font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[10.5px]">
                            {EXPERIENCES[0].period} | {EXPERIENCES[0].location}
                          </span>
                        </div>
                        <div className="text-slate-600 font-bold text-[11px] mb-1.5">
                          {EXPERIENCES[0].company} – <span className="text-slate-500 font-medium">{EXPERIENCES[0].projectOrDivision}</span>
                        </div>
                        <ul className="space-y-1 text-slate-700 text-[11.5px]">
                          {EXPERIENCES[0].responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-emerald-500 font-bold text-sm leading-none">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {['Tableaux de bord Power BI', 'PAE & PPSPS', 'PSSR', 'Vérification EPC/EPI', 'Sécurité 0 Accident'].map((t, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-600 border border-slate-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* EVOO Factory */}
                      <div className="pb-3.5 border-b border-slate-100 last:border-b-0">
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5">
                          <span className="font-extrabold text-slate-950 text-sm">{EXPERIENCES[1].role}</span>
                          <span className="font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[10.5px]">
                            {EXPERIENCES[1].period} | {EXPERIENCES[1].location}
                          </span>
                        </div>
                        <div className="text-slate-600 font-bold text-[11px] mb-1.5">
                          {EXPERIENCES[1].company} – <span className="text-slate-500 font-medium">{EXPERIENCES[1].projectOrDivision}</span>
                        </div>
                        <ul className="space-y-1 text-slate-700 text-[11.5px]">
                          {EXPERIENCES[1].responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-emerald-500 font-bold text-sm leading-none">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {['BRCGS Food (Grade AA+)', 'IFS Food', 'PEFC / FSC', 'HACCP', 'Traçabilité & Non-conformités'].map((t, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-600 border border-slate-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Cnexia */}
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-1 mb-0.5">
                          <span className="font-extrabold text-slate-950 text-sm">{EXPERIENCES[2].role}</span>
                          <span className="font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[10.5px]">
                            {EXPERIENCES[2].period} | {EXPERIENCES[2].location}
                          </span>
                        </div>
                        <div className="text-slate-600 font-bold text-[11px] mb-1.5">
                          {EXPERIENCES[2].company} – <span className="text-slate-500 font-medium">{EXPERIENCES[2].projectOrDivision}</span>
                        </div>
                        <ul className="space-y-1 text-slate-700 text-[11.5px]">
                          {EXPERIENCES[2].responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-emerald-500 font-bold text-sm leading-none">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {['Kaizen', 'Méthode 5S', 'Ishikawa', '5 Pourquoi', 'Plans CAPA'].map((t, idx) => (
                            <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-600 border border-slate-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </div>

              {/* Page 1 Footer */}
              <div className="bg-slate-50 px-6 py-2.5 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                <span>Hamza Azzaari • CV Officiel Ingénieur Production & Qualité Industrielle</span>
                <span className="font-bold text-slate-700">Page 1 / 2</span>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* PAGE 2                                     */}
          {/* ========================================== */}
          {(activePageView === 'all' || activePageView === 'p2') && (
            <div 
              id="cv-page-2-render"
              className="cv-print-page w-full max-w-[794px] bg-white text-slate-900 shadow-2xl rounded-2xl border border-slate-200 overflow-hidden flex flex-col justify-between"
              style={{ minHeight: '1123px' }}
            >
              <div>
                {/* 1. Header Page 2 Premium Banner */}
                <div className={`${themeClasses.headerBg} text-white px-6 py-4`}>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center font-mono font-bold text-white text-xs">
                        HA
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h2 className="text-base sm:text-lg font-black uppercase tracking-tight text-white leading-none">
                            {PERSONAL_INFO.name}
                          </h2>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold border border-emerald-500/30">
                            Page 2 / 2
                          </span>
                        </div>
                        <p className={`text-[11px] font-bold ${themeClasses.titleColor} uppercase tracking-wider mt-0.5`}>
                          Procédés • Formations Académiques • 8 Certifications ISO • Compétences & Langues
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 text-[10.5px] text-slate-300 font-mono">
                      <span className="flex items-center gap-1">
                        <Mail className="w-3 h-3 text-emerald-400" />
                        {PERSONAL_INFO.email}
                      </span>
                      <span className="text-slate-600 hidden sm:inline">•</span>
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-emerald-400" />
                        {PERSONAL_INFO.phone}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 2. Content Body Page 2 */}
                <div className="p-6 sm:p-7 space-y-4 text-slate-800 text-xs">
                  
                  {/* SECTION 1: EXPÉRIENCES EN GÉNIE CHIMIQUE & PROCÉDÉS */}
                  <div>
                    <div className="flex items-center gap-2 mb-2.5 pb-1 border-b border-slate-200">
                      <h2 className="text-xs font-black uppercase tracking-wider text-slate-950 flex items-center gap-1.5">
                        <Briefcase className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Expériences Professionnelles (Procédés, Laboratoire & Chimie)</span>
                      </h2>
                    </div>

                    <div className="space-y-2.5">
                      
                      {/* OCP Phosboucraa */}
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 hover:border-slate-300 transition-colors">
                        <div className="flex flex-wrap items-start justify-between gap-1 mb-1">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-black text-slate-950 text-[13px]">{EXPERIENCES[3].role}</span>
                              <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[9.5px] font-black uppercase">
                                Gain +5% BPL
                              </span>
                            </div>
                            <div className="text-slate-600 font-bold text-[11px]">
                              {EXPERIENCES[3].company} – <span className="text-slate-500 font-medium">{EXPERIENCES[3].projectOrDivision}</span>
                            </div>
                          </div>
                          <span className="font-bold text-emerald-800 bg-emerald-100/70 border border-emerald-300 px-2 py-0.5 rounded text-[10.5px]">
                            {EXPERIENCES[3].period} | {EXPERIENCES[3].location}
                          </span>
                        </div>

                        <ul className="space-y-0.5 text-slate-700 text-[11px] mt-1.5">
                          {EXPERIENCES[3].responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-1.5">
                              <span className="text-emerald-600 font-bold leading-none mt-0.5">•</span>
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1 mt-2 pt-1.5 border-t border-slate-200/70">
                          {['Flottation Inverse', 'Génie Chimique', 'BPL & P2O5', 'Walk-down HSE', 'Mechanical Completion', 'Analyses Physico-Chimiques'].map((t, idx) => (
                            <span key={idx} className="px-1.5 py-0.5 rounded bg-white text-[9.5px] font-semibold text-slate-600 border border-slate-200">
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* IMANI & ALF AL MAGHRIB in a balanced 2-column sub-grid */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        
                        {/* IMANI */}
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-1 mb-1">
                              <span className="font-extrabold text-slate-950 text-xs">{EXPERIENCES[4].role}</span>
                              <span className="font-bold text-emerald-800 bg-emerald-100/70 border border-emerald-300 px-1.5 py-0.2 rounded text-[10px]">
                                {EXPERIENCES[4].period}
                              </span>
                            </div>
                            <div className="text-slate-600 font-bold text-[10.5px] mb-1.5">
                              {EXPERIENCES[4].company} – <span className="text-slate-500 font-normal">{EXPERIENCES[4].location}</span>
                            </div>
                            <ul className="space-y-1 text-slate-700 text-[10.5px]">
                              {EXPERIENCES[4].responsibilities.slice(0, 2).map((resp, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-emerald-600 font-bold">•</span>
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2 pt-1.5 border-t border-slate-200/70">
                            {['Contrôle Qualité', 'Normes Export', 'Traçabilité'].map((t, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 rounded bg-white text-[9px] font-semibold text-slate-600 border border-slate-200">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* ALF AL MAGHRIB */}
                        <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/90 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-1 mb-1">
                              <span className="font-extrabold text-slate-950 text-xs">{EXPERIENCES[5].role}</span>
                              <span className="font-bold text-emerald-800 bg-emerald-100/70 border border-emerald-300 px-1.5 py-0.2 rounded text-[10px]">
                                {EXPERIENCES[5].period}
                              </span>
                            </div>
                            <div className="text-slate-600 font-bold text-[10.5px] mb-1.5">
                              {EXPERIENCES[5].company} – <span className="text-slate-500 font-normal">{EXPERIENCES[5].location}</span>
                            </div>
                            <ul className="space-y-1 text-slate-700 text-[10.5px]">
                              {EXPERIENCES[5].responsibilities.slice(0, 2).map((resp, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <span className="text-emerald-600 font-bold">•</span>
                                  <span>{resp}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2 pt-1.5 border-t border-slate-200/70">
                            {['Analyses Chimiques', 'SGH / FDS', 'Étalonnage'].map((t, idx) => (
                              <span key={idx} className="px-1.5 py-0.5 rounded bg-white text-[9px] font-semibold text-slate-600 border border-slate-200">
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  </div>

                  {/* SECTION 2: FORMATION ACADÉMIQUE & PFE (2 Colonnes) */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                    
                    {/* Colonne Gauche: Formations */}
                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 shadow-sm">
                      <div className="flex items-center gap-1.5 mb-2.5 pb-1.5 border-b border-slate-200">
                        <GraduationCap className="w-3.5 h-3.5 text-emerald-600" />
                        <h3 className="text-xs font-black uppercase tracking-wider text-slate-950">
                          Formation Académique
                        </h3>
                      </div>
                      
                      <div className="space-y-2.5">
                        {/* Master */}
                        <div className="relative pl-3 border-l-2 border-emerald-500">
                          <div className="flex items-start justify-between">
                            <span className="font-black text-slate-950 text-xs">Master Sciences & Techniques</span>
                            <span className="text-emerald-800 font-bold text-[10px] bg-emerald-50 px-1.5 rounded border border-emerald-200">2022 – 2024</span>
                          </div>
                          <p className="text-emerald-800 font-bold text-[11px]">Génie des Matériaux & des Procédés</p>
                          <p className="text-slate-500 text-[10px]">Faculté des Sciences et Techniques de Fès (FST Fès)</p>
                        </div>

                        {/* Licence */}
                        <div className="relative pl-3 border-l-2 border-slate-400">
                          <div className="flex items-start justify-between">
                            <span className="font-bold text-slate-950 text-xs">Licence Sciences & Techniques</span>
                            <span className="text-slate-600 font-bold text-[10px] bg-slate-100 px-1.5 rounded">2021 – 2022</span>
                          </div>
                          <p className="text-slate-700 font-semibold text-[10.5px]">Génie Chimique</p>
                          <p className="text-slate-500 text-[10px]">FST Fès</p>
                        </div>

                        {/* DEUST */}
                        <div className="relative pl-3 border-l-2 border-slate-300">
                          <div className="flex items-start justify-between">
                            <span className="font-semibold text-slate-800 text-[11px]">DEUST BCG (Biologie, Chimie, Géologie)</span>
                            <span className="text-slate-500 text-[9.5px]">2019 – 2021</span>
                          </div>
                          <p className="text-slate-500 text-[10px]">FST Fès • Baccalauréat Sciences Physiques & Chimiques (2019)</p>
                        </div>
                      </div>
                    </div>

                    {/* Colonne Droite: Projets Scientifiques & PFE */}
                    <div className="p-3.5 rounded-xl bg-gradient-to-br from-slate-50 to-white border border-slate-200 shadow-sm flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 mb-2.5 pb-1.5 border-b border-slate-200">
                          <Layers className="w-3.5 h-3.5 text-emerald-600" />
                          <h3 className="text-xs font-black uppercase tracking-wider text-slate-950">
                            Projets Scientifiques & PFE
                          </h3>
                        </div>

                        <div className="space-y-2">
                          <div className="p-2.5 rounded-lg bg-emerald-50/60 border border-emerald-200">
                            <div className="flex items-center justify-between">
                              <span className="font-black text-slate-950 text-[11px]">PFE Master (02/2024 – 06/2024)</span>
                              <span className="text-[9.5px] font-black text-emerald-800 bg-white px-1.5 py-0.2 rounded border border-emerald-300">OCP Phosboucraa</span>
                            </div>
                            <p className="text-slate-700 text-[10.5px] mt-1 leading-snug">
                              Optimisation du procédé de flottation inverse des phosphates pour gain de rendement <strong className="text-emerald-900">+5% BPL</strong> et élimination de la silice (SiO2).
                            </p>
                          </div>

                          <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200">
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-slate-950 text-[11px]">PFE Licence (05/2022 – 06/2022)</span>
                              <span className="text-[9.5px] font-bold text-slate-600 bg-white px-1.5 py-0.2 rounded border border-slate-200">FST Fès</span>
                            </div>
                            <p className="text-slate-700 text-[10.5px] mt-1 leading-snug">
                              Démarche globale de prévention des risques chimiques au niveau du laboratoire analytique (conformité FDS, SGH/CLP et stockage sécurisé).
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {/* SECTION 3: 8 CERTIFICATIONS ISO (Grille Élégante) */}
                  <div className="p-3.5 rounded-xl bg-slate-900 text-white shadow-md">
                    <div className="flex items-center justify-between mb-2.5 pb-1.5 border-b border-slate-800">
                      <div className="flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-emerald-400" />
                        <h3 className="text-xs font-black uppercase tracking-wider text-white">
                          8 Certifications ISO & Normes Internationales
                        </h3>
                      </div>
                      <span className="text-[10px] font-mono text-emerald-400 font-bold">100% Qualifié QHSE</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { code: "ISO 14001", label: "Management Environnemental", color: "text-emerald-400" },
                        { code: "ISO 9001", label: "Management de la Qualité", color: "text-emerald-400" },
                        { code: "ISO 17025", label: "Laboratoires d'Essais & Étalonnage", color: "text-blue-400" },
                        { code: "ISO 13485", label: "Dispositifs Médicaux", color: "text-purple-400" },
                        { code: "ISO 15189", label: "Laboratoires Biologie Médicale", color: "text-amber-400" },
                        { code: "ISO 50001", label: "Management de l'Énergie", color: "text-emerald-400" },
                        { code: "ISO 22716", label: "Bonnes Pratiques Cosmétiques", color: "text-pink-400" },
                        { code: "INJAZ", label: "Steer Your Career – Leadership", color: "text-cyan-400" }
                      ].map((cert, idx) => (
                        <div key={idx} className="p-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 flex flex-col justify-between">
                          <span className={`font-mono font-black text-[11px] ${cert.color}`}>{cert.code}</span>
                          <span className="text-[9.5px] text-slate-300 leading-tight mt-0.5">{cert.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* SECTION 4: COMPÉTENCES & LANGUES (2 Colonnes Équilibrées) */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-1">
                    
                    {/* Compétences Clés (7 cols) */}
                    <div className="md:col-span-7 p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <div className="flex items-center gap-1.5 mb-2 pb-1 border-b border-slate-200">
                        <Sliders className="w-3.5 h-3.5 text-emerald-600" />
                        <h3 className="text-xs font-black uppercase tracking-wider text-slate-950">
                          Compétences Techniques & Méthodes
                        </h3>
                      </div>
                      
                      <div className="space-y-1.5 text-[10.5px]">
                        <div>
                          <span className="font-bold text-slate-900">Normes & Audits :</span>{' '}
                          <span className="text-slate-700">BRCGS Food (Grade AA+), IFS Food, PEFC/FSC, HACCP, ISO 9001/14001.</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">Amélioration Continue :</span>{' '}
                          <span className="text-slate-700">Kaizen, Méthode 5S, PDCA, Ishikawa, 5 Pourquoi, Plans CAPA, QCD.</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">QHSE & Chantier :</span>{' '}
                          <span className="text-slate-700">PAE, PPSPS, Risques Chimiques (SGH/CLP), Causeries, PSSR, Tri Déchets.</span>
                        </div>
                        <div>
                          <span className="font-bold text-slate-900">Outils Digitaux :</span>{' '}
                          <span className="text-slate-700">MS Power BI (Dashboards HSE), MS Excel Avancé, Word, PowerPoint.</span>
                        </div>
                      </div>
                    </div>

                    {/* Langues & Mobilité (5 cols) */}
                    <div className="md:col-span-5 p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-1.5 mb-2 pb-1 border-b border-slate-200">
                          <TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                          <h3 className="text-xs font-black uppercase tracking-wider text-slate-950">
                            Langues & Mobilité
                          </h3>
                        </div>

                        <div className="space-y-1.5 text-[10.5px]">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900">Arabe</span>
                            <span className="text-[9.5px] font-extrabold text-emerald-800 bg-emerald-100/80 px-1.5 py-0.2 rounded">Langue Maternelle</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900">Français</span>
                            <span className="text-[9.5px] font-extrabold text-emerald-800 bg-emerald-100/80 px-1.5 py-0.2 rounded">Courant / Bilingue (C1/C2)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-slate-900">Anglais</span>
                            <span className="text-[9.5px] font-bold text-slate-700 bg-slate-200 px-1.5 py-0.2 rounded">Intermédiaire / Tech (B2)</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-slate-800 font-medium">Espagnol (B1) & Allemand (A2)</span>
                            <span className="text-[9.5px] text-slate-500">Notions de base</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 pt-1.5 border-t border-slate-200 flex items-center justify-between text-[10px] text-slate-600">
                        <span><strong>Disponibilité :</strong> Immédiate</span>
                        <span><strong>Permis B :</strong> Oui</span>
                      </div>
                    </div>

                  </div>

                </div>
              </div>

              {/* Page 2 Footer */}
              <div className="bg-slate-50 px-6 py-2.5 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500">
                <span>Hamza Azzaari • CV Officiel Ingénieur Production & Qualité Industrielle</span>
                <span className="font-bold text-slate-700">Page 2 / 2</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
