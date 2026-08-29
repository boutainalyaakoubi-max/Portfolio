import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { ExperienceEducation } from './components/ExperienceEducation';
import { Projects } from './components/Projects';
import { SkillsCertifications } from './components/SkillsCertifications';
import { CvDownloadSection } from './components/CvDownloadSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('accueil');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['accueil', 'a-propos', 'parcours', 'projets', 'competences', 'cv-download', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-white">
      {/* Navigation Bar */}
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Main Content Sections */}
      <main>
        {/* Section 1: Hero */}
        <Hero onNavigate={scrollToSection} />

        {/* Section 2: À Propos & Vision */}
        <About />

        {/* Section 3: Parcours (Expériences & Formations) */}
        <ExperienceEducation />

        {/* Section 4: Projets Phares & Études de Cas */}
        <Projects />

        {/* Section 5: Compétences, Outils & Certifications ISO */}
        <SkillsCertifications />

        {/* Section 6: Téléchargement & Générateur CV (PDF) */}
        <CvDownloadSection />

        {/* Section 7: Formulaire de Contact Réactif */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
