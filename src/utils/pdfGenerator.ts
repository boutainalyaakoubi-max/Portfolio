import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, EXPERIENCES, EDUCATIONS, CERTIFICATIONS, LANGUAGES } from '../data/portfolioData';

export type CvPdfTheme = 'emerald' | 'sapphire' | 'classic';

/**
 * Triggers a celebratory confetti effect
 */
export const triggerConfetti = () => {
  try {
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#10b981', '#059669', '#3b82f6', '#0f172a']
    });
  } catch (e) {
    // Ignore confetti errors
  }
};

/**
 * High-Definition DOM-to-PDF Exporter using html2canvas & jsPDF.
 * Renders the exact pixel-perfect design from the webpage into an A4 PDF.
 */
export const exportCvFromDom = async (
  page1Id: string = 'cv-page-1-render',
  page2Id: string = 'cv-page-2-render',
  fileName: string = 'Hamza_Azzaari_CV_Ingenieur_Production_Qualite.pdf'
): Promise<boolean> => {
  try {
    const page1El = document.getElementById(page1Id);
    const page2El = document.getElementById(page2Id);

    if (!page1El || !page2El) {
      console.warn('DOM elements not found for high-res PDF generation, falling back to direct vector generator.');
      generateVectorCvPdf('emerald');
      return true;
    }

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true
    });

    const pdfWidth = 210;
    const pdfHeight = 297;

    // Render Page 1
    const canvas1 = await html2canvas(page1El, {
      scale: 2.2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData1 = canvas1.toDataURL('image/jpeg', 0.95);
    pdf.addImage(imgData1, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

    // Render Page 2
    const canvas2 = await html2canvas(page2El, {
      scale: 2.2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    });

    const imgData2 = canvas2.toDataURL('image/jpeg', 0.95);
    pdf.addPage('a4', 'portrait');
    pdf.addImage(imgData2, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');

    pdf.save(fileName);
    triggerConfetti();
    return true;
  } catch (err) {
    console.error('Error generating DOM-based PDF, triggering vector fallback:', err);
    generateVectorCvPdf('emerald');
    return false;
  }
};

/**
 * Direct Vector jsPDF Generator (Clean, crisp, standalone)
 */
export const generateVectorCvPdf = (theme: CvPdfTheme = 'emerald') => {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 13;
  const contentWidth = pageWidth - (marginX * 2);

  // Palette definitions
  const primaryNavy = theme === 'sapphire' ? [15, 23, 42] : [15, 23, 42];
  const accentColor = theme === 'sapphire' ? [37, 99, 235] : theme === 'classic' ? [51, 65, 85] : [5, 150, 105];
  const textDark = [30, 41, 59];
  const textMuted = [100, 116, 139];
  const borderLight = [226, 232, 240];
  const bgCard = [248, 250, 252];

  let y = 0;

  const drawSectionHeader = (title: string, currentY: number): number => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
    doc.text(title.toUpperCase(), marginX, currentY + 4);

    const titleWidth = doc.getTextWidth(title.toUpperCase());
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.35);
    doc.line(marginX + titleWidth + 3, currentY + 3.2, marginX + contentWidth, currentY + 3.2);

    return currentY + 7.5;
  };

  const drawBulletPoint = (text: string, currentY: number, customWidth: number = contentWidth - 8, indent: number = marginX + 5): number => {
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.circle(indent - 2, currentY - 0.9, 0.65, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);

    const lines = doc.splitTextToSize(text, customWidth);
    doc.text(lines, indent, currentY);
    return currentY + (lines.length * 3.6) + 0.6;
  };

  const drawFooter = (pageNum: number, totalPages: number) => {
    doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
    doc.setLineWidth(0.3);
    doc.line(marginX, pageHeight - 10, marginX + contentWidth, pageHeight - 10);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(
      `Hamza Azzaari • Ingénieur Génie des Matériaux & Procédés | Qualité Industrielle & HSE • ${PERSONAL_INFO.email} • ${PERSONAL_INFO.phone}`,
      marginX,
      pageHeight - 6
    );

    doc.setFont('helvetica', 'bold');
    doc.text(
      `Page ${pageNum}/${totalPages}`,
      pageWidth - marginX,
      pageHeight - 6,
      { align: 'right' }
    );
  };

  // ==========================================
  // PAGE 1 : EN-TÊTE + SYNTHÈSE + EXPÉRIENCES 1-3
  // ==========================================
  y = marginX - 1;

  // Header Banner
  doc.setFillColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.roundedRect(marginX, y, contentWidth, 36, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(255, 255, 255);
  doc.text(PERSONAL_INFO.name.toUpperCase(), marginX + 8, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(110, 231, 183);
  doc.text("INGÉNIEUR GÉNIE DES MATÉRIAUX & PROCÉDÉS | QUALITÉ INDUSTRIELLE & HSE", marginX + 8, y + 13.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(203, 213, 225);
  doc.text("Master FST Fès • Systèmes de Management QHSE (8 Normes ISO, BRCGS Grade AA+, IFS) • Lean (Kaizen, 5S) • Power BI", marginX + 8, y + 18);

  doc.setDrawColor(51, 65, 85);
  doc.setLineWidth(0.3);
  doc.line(marginX + 8, y + 21.5, marginX + contentWidth - 8, y + 21.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(241, 245, 249);
  doc.text(`Email : ${PERSONAL_INFO.email}   |   Tél : ${PERSONAL_INFO.phone}   |   Ville : ${PERSONAL_INFO.location}`, marginX + 8, y + 26.5);
  doc.text(`LinkedIn : ${PERSONAL_INFO.linkedin}   |   Disponibilité : Immédiate   |   Mobilité : Nationale & Internationale`, marginX + 8, y + 31.5);

  y += 41;

  // Profil
  y = drawSectionHeader("Profil Professionnel & Synthèse", y);

  doc.setFillColor(bgCard[0], bgCard[1], bgCard[2]);
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.roundedRect(marginX, y, contentWidth, 21, 1.5, 1.5, 'FD');

  doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.rect(marginX, y, 1.5, 21, 'F');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  const profileSummary = 
    "Ingénieur diplômé en Génie des Matériaux et des Procédés de la Faculté des Sciences et Techniques de Fès, alliant rigueur en génie chimique, maîtrise des Systèmes de Management Intégrés QHSE (8 normes ISO, BRCGS Grade AA+, IFS Food) et leadership opérationnel sur chantiers et usines de production. Fort d'expériences réussies en coordination HSE sur projets majeurs (SGTM), en management de la qualité et production agroalimentaire (EVOO Factory), et en optimisation de procédés miniers (OCP Phosboucraa : gain +5% BPL).";

  const profileLines = doc.splitTextToSize(profileSummary, contentWidth - 8);
  doc.text(profileLines, marginX + 4, y + 4.2);
  y += 25;

  // Expériences (SGTM, EVOO, Cnexia)
  y = drawSectionHeader("Expériences Professionnelles (Chantiers & Production)", y);

  // Exp 1: SGTM
  const exp1 = EXPERIENCES[0];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text(exp1.role, marginX + 1, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text(`${exp1.period} | ${exp1.location}`, pageWidth - marginX, y, { align: 'right' });
  y += 3.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(71, 85, 105);
  doc.text(`${exp1.company} – ${exp1.projectOrDivision}`, marginX + 1, y);
  y += 4.2;

  exp1.responsibilities.forEach((resp) => {
    y = drawBulletPoint(resp, y);
  });
  y += 2.5;

  // Exp 2: EVOO Factory
  const exp2 = EXPERIENCES[1];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text(exp2.role, marginX + 1, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text(`${exp2.period} | ${exp2.location}`, pageWidth - marginX, y, { align: 'right' });
  y += 3.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(71, 85, 105);
  doc.text(`${exp2.company} – ${exp2.projectOrDivision}`, marginX + 1, y);
  y += 4.2;

  exp2.responsibilities.forEach((resp) => {
    y = drawBulletPoint(resp, y);
  });
  y += 2.5;

  // Exp 3: Cnexia
  const exp3 = EXPERIENCES[2];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text(exp3.role, marginX + 1, y);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
  doc.text(`${exp3.period} | ${exp3.location}`, pageWidth - marginX, y, { align: 'right' });
  y += 3.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(71, 85, 105);
  doc.text(`${exp3.company} – ${exp3.projectOrDivision}`, marginX + 1, y);
  y += 4.2;

  exp3.responsibilities.forEach((resp) => {
    y = drawBulletPoint(resp, y);
  });

  drawFooter(1, 2);

  // ==========================================
  // PAGE 2 : EXPÉRIENCES SUITE + FORMATIONS + CERTIFICATIONS + COMPÉTENCES + LANGUES
  // ==========================================
  doc.addPage();
  y = marginX - 1;

  // Header Page 2 Premium Banner
  doc.setFillColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.roundedRect(marginX, y, contentWidth, 14, 1.5, 1.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(255, 255, 255);
  doc.text("HAMZA AZZAARI", marginX + 6, y + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(110, 231, 183);
  doc.text("Ingénieur Production | Qualité Industrielle & HSE (Page 2/2)", marginX + 6, y + 10.8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(203, 213, 225);
  doc.text(`${PERSONAL_INFO.email}   |   ${PERSONAL_INFO.phone}`, pageWidth - marginX - 6, y + 8.5, { align: 'right' });

  y += 18;

  // Expériences suite
  y = drawSectionHeader("Expériences Professionnelles (Procédés, Laboratoire & Chimie)", y);

  const expsSuite = [EXPERIENCES[3], EXPERIENCES[4], EXPERIENCES[5]];
  expsSuite.forEach((exp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.8);
    doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
    doc.text(exp.role, marginX + 1, y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(`${exp.period} | ${exp.location}`, pageWidth - marginX, y, { align: 'right' });
    y += 3.6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(71, 85, 105);
    doc.text(`${exp.company} – ${exp.projectOrDivision}`, marginX + 1, y);
    y += 3.8;

    exp.responsibilities.forEach((resp) => {
      y = drawBulletPoint(resp, y);
    });
    y += 1.8;
  });

  y += 2;

  // Double Column layout for bottom of page 2
  const colWidth = (contentWidth - 6) / 2;
  const col1X = marginX;
  const col2X = marginX + colWidth + 6;

  let leftY = y;
  let rightY = y;

  // LEFT COLUMN: FORMATION & PFE
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text("FORMATION ACADÉMIQUE", col1X, leftY + 3.8);
  const formWidth = doc.getTextWidth("FORMATION ACADÉMIQUE");
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.setLineWidth(0.35);
  doc.line(col1X + formWidth + 2.5, leftY + 3, col1X + colWidth, leftY + 3);
  leftY += 7;

  EDUCATIONS.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
    doc.text(edu.degree, col1X + 1, leftY);
    leftY += 3.4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.text(edu.field, col1X + 1, leftY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.2);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(edu.period, col1X + colWidth, leftY, { align: 'right' });
    leftY += 3.4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(textMuted[0], textMuted[1], textMuted[2]);
    doc.text(`${edu.institution} | ${edu.location}`, col1X + 1, leftY);
    leftY += 4.5;
  });

  leftY += 2;

  // PFE
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text("PROJETS SCIENTIFIQUES & PFE", col1X, leftY + 3.8);
  const pfeHeaderWidth = doc.getTextWidth("PROJETS SCIENTIFIQUES & PFE");
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.setLineWidth(0.35);
  doc.line(col1X + pfeHeaderWidth + 2.5, leftY + 3, col1X + colWidth, leftY + 3);
  leftY += 7;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text("PFE Master (02/2024 – 06/2024) – OCP Laâyoune", col1X + 1, leftY);
  leftY += 3.4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.3);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  const pfeText1 = "Flottation inverse des phosphates de Phosboucraa pour gain de rendement P2O5 / BPL (+5%).";
  const pfeLines1 = doc.splitTextToSize(pfeText1, colWidth - 2);
  doc.text(pfeLines1, col1X + 1, leftY);
  leftY += pfeLines1.length * 3.3 + 3;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text("PFE Licence (05/2022 – 06/2022) – FST Fès", col1X + 1, leftY);
  leftY += 3.4;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.3);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  const pfeText2 = "Prévention des risques chimiques en laboratoire d'analyses (FDS, SGH/CLP).";
  const pfeLines2 = doc.splitTextToSize(pfeText2, colWidth - 2);
  doc.text(pfeLines2, col1X + 1, leftY);

  // RIGHT COLUMN: CERTIFICATIONS & SKILLS & LANGUES
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text("8 CERTIFICATIONS ISO & NORMES", col2X, rightY + 3.8);
  const certHeaderWidth = doc.getTextWidth("8 CERTIFICATIONS ISO & NORMES");
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.setLineWidth(0.35);
  doc.line(col2X + certHeaderWidth + 2.5, rightY + 3, col2X + colWidth, rightY + 3);
  rightY += 7;

  const certItems = [
    { code: "ISO 14001", label: "Management Environnemental" },
    { code: "ISO 9001", label: "Management de la Qualité" },
    { code: "ISO 17025", label: "Laboratoires d'Essais & Étalonnage" },
    { code: "ISO 13485", label: "Dispositifs Médicaux" },
    { code: "ISO 15189", label: "Laboratoires Biologie Médicale" },
    { code: "ISO 50001", label: "Management de l'Énergie" },
    { code: "ISO 22716", label: "Bonnes Pratiques Cosmétiques" },
    { code: "INJAZ", label: "Steer Your Career – Leadership" }
  ];

  certItems.forEach((c) => {
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.circle(col2X + 2, rightY - 0.8, 0.6, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
    doc.text(c.code, col2X + 4.5, rightY);

    const codeWidth = doc.getTextWidth(c.code);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    doc.text(`: ${c.label}`, col2X + 4.5 + codeWidth, rightY);
    rightY += 3.6;
  });

  rightY += 2.5;

  // Compétences & Outils
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text("COMPÉTENCES & OUTILS", col2X, rightY + 3.8);
  const compHeaderWidth = doc.getTextWidth("COMPÉTENCES & OUTILS");
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.setLineWidth(0.35);
  doc.line(col2X + compHeaderWidth + 2.5, rightY + 3, col2X + colWidth, rightY + 3);
  rightY += 7;

  const skillsShort = [
    "Normes : BRCGS (AA+), IFS Food, PEFC/FSC, ISO 9001/14001",
    "Méthodes : Kaizen, 5S, PDCA, Ishikawa, 5 Pourquoi, CAPA",
    "QHSE : PAE, PPSPS, Risques Chimiques, Causeries, PSSR",
    "Logiciels : MS Power BI (Dashboards HSE), Excel avancé"
  ];

  skillsShort.forEach((s) => {
    doc.setFillColor(accentColor[0], accentColor[1], accentColor[2]);
    doc.circle(col2X + 2, rightY - 0.8, 0.6, 'F');

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(textDark[0], textDark[1], textDark[2]);
    const lines = doc.splitTextToSize(s, colWidth - 6);
    doc.text(lines, col2X + 4.5, rightY);
    rightY += lines.length * 3.3 + 0.6;
  });

  rightY += 2;

  // Langues
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(primaryNavy[0], primaryNavy[1], primaryNavy[2]);
  doc.text("LANGUES", col2X, rightY + 3.8);
  const langHeaderWidth = doc.getTextWidth("LANGUES");
  doc.setDrawColor(borderLight[0], borderLight[1], borderLight[2]);
  doc.setLineWidth(0.35);
  doc.line(col2X + langHeaderWidth + 2.5, rightY + 3, col2X + colWidth, rightY + 3);
  rightY += 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.2);
  doc.setTextColor(textDark[0], textDark[1], textDark[2]);
  doc.text("• Arabe (Maternelle)   |   Français (Courant C1/C2)", col2X + 2, rightY); rightY += 3.3;
  doc.text("• Anglais (B2 Technique)   |   Espagnol (B1)   |   Allemand (A2)", col2X + 2, rightY);

  drawFooter(2, 2);

  doc.save('Hamza_Azzaari_CV_Ingenieur_Production_Qualite.pdf');
  triggerConfetti();
};

export const generateCvPdf = (theme: CvPdfTheme = 'emerald') => {
  return exportCvFromDom('cv-page-1-render', 'cv-page-2-render', 'Hamza_Azzaari_CV_Ingenieur_Production_Qualite.pdf');
};
