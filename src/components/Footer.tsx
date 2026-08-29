import React from 'react';
import { Linkedin, Mail, Phone, ArrowUp, FileDown, ShieldCheck, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { generateCvPdf } from '../utils/pdfGenerator';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-900">
          
          {/* Identity */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold font-mono text-sm">
                HA
              </div>
              <span className="font-bold text-white text-base">Hamza Azzaari</span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed max-w-md">
              Ingénieur diplômé en Génie des Matériaux et des Procédés (FST Fès). Expertise en Qualité Industrielle, Systèmes de Management QHSE (ISO, BRCGS Grade AA+, IFS), et amélioration continue Kaizen.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-blue-400 border border-slate-800 transition-colors"
                title="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-emerald-400 border border-slate-800 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="p-2 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-teal-400 border border-slate-800 transition-colors"
                title="Téléphone"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="space-y-2.5">
            <span className="font-bold text-white text-xs uppercase tracking-wider block">Navigation</span>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('accueil')} className="hover:text-emerald-400 transition-colors">
                  Accueil
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('a-propos')} className="hover:text-emerald-400 transition-colors">
                  À Propos & Vision
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('parcours')} className="hover:text-emerald-400 transition-colors">
                  Parcours & Expériences
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('projets')} className="hover:text-emerald-400 transition-colors">
                  Projets Phares (OCP, SGTM, EVOO)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('competences')} className="hover:text-emerald-400 transition-colors">
                  Compétences & 8 Normes ISO
                </button>
              </li>
            </ul>
          </div>

          {/* Resources & Contact */}
          <div className="space-y-2.5">
            <span className="font-bold text-white text-xs uppercase tracking-wider block">Candidature</span>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={generateCvPdf}
                  className="flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold"
                >
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Télécharger CV (PDF)</span>
                </button>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-400 transition-colors flex items-center gap-1"
                >
                  <span>Profil LinkedIn</span>
                </a>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition-colors">
                  Formulaire de contact
                </button>
              </li>
              <li className="text-slate-500 pt-1">
                Disponibilité : Immédiate
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-slate-500 text-center sm:text-left">
            © {new Date().getFullYear()} Hamza Azzaari • Portfolio Professionnel Ingénieur Production & Qualité
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 transition-colors text-xs"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
