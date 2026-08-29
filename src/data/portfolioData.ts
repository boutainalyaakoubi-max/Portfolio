import { Experience, Education, Project, Certification, SkillCategory, Language } from '../types';

export const PERSONAL_INFO = {
  name: "Hamza Azzaari",
  title: "Ingénieur Production | Qualité Industrielle & HSE",
  headline: "Ingénieur en Génie des Matériaux & Procédés spécialisé en Pilotage de la Performance Industrielle, Systèmes de Management QHSE et Optimisation Continue (Kaizen, 5S, PDCA).",
  email: "Hamzazzaari36@gmail.com",
  phone: "0656984296",
  phoneInternational: "+212 656 984 296",
  location: "Fès / Rabat, Maroc",
  linkedin: "https://www.linkedin.com/in/hamza-azzaari",
  availability: "Immédiate / En poste (À l'écoute d'opportunités)",
  mobility: "Maroc & International",
  bio: "Ingénieur rigoureux et orienté résultats, diplômé d'un Master en Génie des Matériaux et des Procédés de la Faculté des Sciences et Techniques de Fès. Fort d'expériences multisectorielles significatives (BTP/Génie Civil avec SGTM sur projet royal, Industrie Agroalimentaire certifiée BRCGS Grade AA+ et IFS, Industrie Minière chez OCP Phosboucraa, et analyses physico-chimiques en laboratoire), j'allie maîtrise technique des procédés, rigueur normative (ISO 9001, 14001, 17025, BRCGS) et leadership terrain pour piloter la qualité, garantir la sécurité et maximiser les rendements industriels.",
  stats: [
    { value: "+5%", label: "Gain rendement BPL (OCP)", detail: "Amélioration par flottation inverse" },
    { value: "Grade AA+", label: "Audit BRCGS réussi", detail: "IFS Niveau Supérieur inopiné" },
    { value: "8+", label: "Certifications QHSE & ISO", detail: "Management Qualité & Environnement" },
    { value: "100%", label: "Conformité PAE & PPSPS", detail: "Chantiers majeurs SGTM" },
  ]
};

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "Coordinateur HSE et Responsable Environnemental",
    company: "SGTM (Société Générale des Travaux du Maroc)",
    projectOrDivision: "Projet RROA – Résidence Royale Oum Azza",
    location: "Rabat, Maroc",
    period: "07/2026 – Présent",
    isCurrent: true,
    type: "Contrat",
    category: "HSE",
    badgeColor: "emerald",
    summary: "Pilotage stratégique et opérationnel de la sécurité, de la santé au travail et du respect de l'environnement sur un chantier d'envergure nationale à haute sensibilité environnementale.",
    responsibilities: [
      "Création, déploiement et suivi d’un tableau de bord dynamique Power BI pour le pilotage en temps réel des actions et indicateurs HSE.",
      "Prévention active des risques environnementaux et des pollutions accidentelles des sols aux abords du barrage.",
      "Pilotage intégral du tri sélectif, de la traçabilité, du stockage réglementaire et de l’évacuation des déchets de chantier.",
      "Application stricte du Plan d’Assurance Environnement (PAE) en zone protégée/barrage.",
      "Réalisation des inspections quotidiennes et suivi rigoureux des plans d’actions correctives et préventives (CAPA).",
      "Animation des accueils sécurité pour les nouveaux arrivants, causeries thématiques hebdomadaires et sensibilisation continue des équipes terrain.",
      "Rédaction, mise à jour et diffusion du PPSPS (Plan Particulier de Sécurité et de Protection de la Santé) et des plans de prévention.",
      "Supervision quotidienne de la sécurité sur le chantier (phases gros œuvre et finitions)."
    ],
    keyAchievements: [
      "Digitalisation du reporting HSE via Microsoft Power BI réduisant de 40% le temps de compilation des rapports.",
      "Maintien d'un taux de conformité environnementale exemplaire sur un site riverain d'un barrage hydraulique stratégique.",
      "Sensibilisation de plus de 150 ouvriers et techniciens aux règles de sécurité critiques."
    ],
    toolsAndStandards: ["Power BI", "PAE", "PPSPS", "ISO 14001", "Gestion des Déchets", "Inspections Terrain", "Causeries Sécurité"]
  },
  {
    id: "exp-2",
    role: "Chargé Qualité / Production",
    company: "EVOO FACTORY MOROCCO",
    projectOrDivision: "Unité de Production et Conditionnement Agroalimentaire",
    location: "Fès, Maroc",
    period: "05/2025 – 06/2026",
    type: "CDI",
    category: "Qualité",
    badgeColor: "cyan",
    summary: "Management global de la qualité produit, de la conformité aux référentiels internationaux stricts de sécurité des aliments et pilotage des lignes de production.",
    responsibilities: [
      "Accompagnement et maintien du Système de Management de la Sécurité des Denrées Alimentaires (SMSDA) selon les référentiels BRCGS et IFS FOOD.",
      "Garantie de la sécurité et de la santé au travail au sein des ateliers de transformation.",
      "Conception et animation des programmes de sensibilisation et formation pour cultiver l’esprit QHSE auprès du personnel de production.",
      "Encadrement et animation des équipes de production, suivi journalier des indicateurs de performance clés KPIs (rendement, taux de rebut, cadence, productivité) et formulation de plans d'action d'amélioration.",
      "Garantie du bon déroulement des opérations de production en respectant le triptyque Qualité – Sécurité – Coût – Délais (QCD).",
      "Planification ordonnancée des activités de production selon le planning prévisionnel et les commandes clients.",
      "Analyse statistique des données qualité, identification des axes d’amélioration continue et pilotage des actions correctives et préventives.",
      "Préparation et réussite remarquable des audits inopinés BRCGS et IFS."
    ],
    keyAchievements: [
      "Obtention des certifications BRCGS (Grade AA+) et IFS (Niveau Supérieur) lors d’audits inopinés sans non-conformité critique.",
      "Réduction significative du taux de non-conformité emballage et optimisation des flux de conditionnement.",
      "Standardisation des bonnes pratiques d'hygiène et de traçabilité HACCP."
    ],
    toolsAndStandards: ["BRCGS (Grade AA+)", "IFS Food", "KPIs QCD", "Kaizen / 5S", "Traçabilité HACCP", "Audits Inopinés", "Excel Avancé"]
  },
  {
    id: "exp-3",
    role: "Conseiller Technique – Analyse et Amélioration Continue",
    company: "Cnexia",
    projectOrDivision: "Service Support & Optimisation Opérationnelle",
    location: "Fès, Maroc",
    period: "10/2024 – 04/2025",
    type: "Contrat",
    category: "Amélioration Continue",
    badgeColor: "blue",
    summary: "Investigation technique, diagnostic des anomalies et montée en compétences des utilisateurs dans une logique de satisfaction et d'excellence de service.",
    responsibilities: [
      "Analyse méthodique des dysfonctionnements matériels et logiciels pour identifier les causes racines (Root Cause Analysis).",
      "Élaboration et proposition de solutions pérennes d'amélioration technique et d'optimisation des flux de travail.",
      "Formation des utilisateurs aux bonnes pratiques et accompagnement pédagogique pour une utilisation optimale des outils et produits.",
      "Contribution aux retours d'expérience et à la mise à jour des bases de connaissances techniques."
    ],
    keyAchievements: [
      "Résolution proactive des goulots d'étranglement récurrents avec un taux de satisfaction élevé.",
      "Création de fiches réflexes de bonnes pratiques et guides d'auto-dépannage."
    ],
    toolsAndStandards: ["Analyse Causes Racines (5 Pourquoi)", "Documentation Technique", "Support Utilisateur", "Amélioration Continue"]
  },
  {
    id: "exp-4",
    role: "Ingénieur Étude Process",
    company: "OCP PHOSBOUCRAA (Groupe OCP)",
    projectOrDivision: "Direction Industrielle – Laverie et Flottation",
    location: "Laâyoune, Maroc",
    period: "02/2024 – 06/2024",
    type: "Stage",
    category: "Procédés",
    badgeColor: "amber",
    summary: "Projet de recherche appliquée et optimisation industrielle de la valorisation des phosphates sédimentaires par flottation inverse.",
    responsibilities: [
      "Étude approfondie de la performance de la laverie et de l’utilisation du procédé de flottation inverse pour la décarbonatation et la désilification des phosphates.",
      "Optimisation des paramètres opératoires (pH, conditionnement, débits d'air, dosage des collecteurs et déprimants) pour améliorer le rendement en P2O5 / BPL.",
      "Élimination sélective des éléments indésirables (notamment la silice SiO2 et carbonates) pour atteindre les spécifications commerciales internationales.",
      "Participation active aux formations HSE Groupe OCP et aux séances de Walk-down entre la phase de construction et le Mechanical Completion pour l’évaluation de la conformité des installations."
    ],
    keyAchievements: [
      "Augmentation du rendement en BPL (Bone Phosphate of Lime) de 5% tout en minimisant les pertes en P2O5 dans les rejets.",
      "Validation des seuils critiques d'élimination de SiO2 à l'échelle pilote et pré-industrielle.",
      "Participation réussie aux revues de sécurité pré-démarrage (PSSR) et walk-downs techniques."
    ],
    toolsAndStandards: ["Flottation Inverse", "Génie Chimique", "BPL & P2O5", "Walk-down HSE", "Mechanical Completion", "Analyses Physico-Chimiques"]
  },
  {
    id: "exp-5",
    role: "Responsable Qualité Industrielle",
    company: "IMANI IMPORT/EXPORT SARL AU",
    projectOrDivision: "Département Contrôle Qualité & Export",
    location: "Fès, Maroc",
    period: "06/2023 – 08/2023",
    type: "Stage",
    category: "Qualité",
    badgeColor: "purple",
    summary: "Contrôle de conformité analytique et validation réglementaire des lots de produits manufacturés destinés aux marchés exports.",
    responsibilities: [
      "Réalisation des contrôles qualité analytiques (analyses physico-chimiques et organoleptiques des matières premières et produits finis).",
      "Assistance technique à la fabrication et surveillance du respect des fiches d'instructions de production.",
      "Vérification minutieuse des conditions de stockage, d’emballage, d’étiquetage réglementaire et de palettisation avant expédition internationale."
    ],
    keyAchievements: [
      "Zéro rejet client sur les expéditions contrôlées durant la période.",
      "Mise en place d'une check-list de contrôle avant empotage des conteneurs."
    ],
    toolsAndStandards: ["Contrôle Qualité", "Analyses Physico-Chimiques", "Normes Export", "Traçabilité", "Conditionnement"]
  },
  {
    id: "exp-6",
    role: "Technicien de Laboratoire – Analyses Physico-Chimiques",
    company: "ALF AL MAGHRIB",
    projectOrDivision: "Laboratoire Central de Contrôle Analytique",
    location: "Fès, Maroc",
    period: "05/2021 – 06/2021",
    type: "Stage",
    category: "Procédés",
    badgeColor: "indigo",
    summary: "Exécution des protocoles d'analyses de laboratoire sur matières premières et sécurisation du parc de réactifs chimiques.",
    responsibilities: [
      "Vérification analytique de la conformité des matières premières entrantes et des produits finis selon les cahiers des charges.",
      "Gestion stricte des risques liés au stockage, à la manipulation et à l’élimination des produits et réactifs chimiques (FDS, incompatibilités).",
      "Entretien, étalonnage de base et préparation des solutions titrées du laboratoire."
    ],
    keyAchievements: [
      "Réorganisation du stockage des produits chimiques par classe de risque et mise à jour de l'étiquetage selon le SGH/CLP.",
      "Réalisation de plus de 80 essais physico-chimiques avec rigueur et précision."
    ],
    toolsAndStandards: ["Analyses Chimiques", "Gestion Risques Chimiques", "SGH / FDS", "Étalonnage", "Bonnes Pratiques de Laboratoire"]
  }
];

export const EDUCATIONS: Education[] = [
  {
    id: "edu-1",
    degree: "Master Sciences et Techniques",
    field: "Génie des Matériaux et des Procédés",
    institution: "Faculté des Sciences et Techniques de Fès (FST Fès)",
    location: "Fès, Maroc",
    period: "09/2022 – 07/2024",
    description: "Formation d'excellence axée sur la modélisation des procédés industriels, les opérations unitaires, le génie chimique, la science des matériaux, les systèmes de management de la qualité et l'optimisation énergétique.",
    highlights: [
      "Mémoire PFE : Étude de l’utilisation de la flottation inverse pour l’amélioration du rendement de P2O5 pour les phosphates de Phosboucraa (OCP).",
      "Modules clés : Opérations unitaires, Cinétique & Réacteurs, Thermodynamique appliquée, Caractérisation physico-chimique, Management QHSE."
    ]
  },
  {
    id: "edu-2",
    degree: "Licence Sciences et Techniques",
    field: "Génie Chimique",
    institution: "Faculté des Sciences et Techniques de Fès (FST Fès)",
    location: "Fès, Maroc",
    period: "09/2021 – 07/2022",
    description: "Spécialisation dans les procédés de transformation de la matière, bilans matière et énergie, chimie industrielle et sécurité des laboratoires.",
    highlights: [
      "Projet PFE : Démarche de prévention des risques chimiques au niveau du laboratoire des analyses physico-chimiques.",
      "Modules clés : Bilans de matière & énergie, Chimie analytique, Phénomènes de transfert, Sécurité des procédés chimiques."
    ]
  },
  {
    id: "edu-3",
    degree: "DEUST (Diplôme d'Études Universitaires en Sciences et Techniques)",
    field: "BCG (Biologie, Chimie, Géologie)",
    institution: "Faculté des Sciences et Techniques de Fès (FST Fès)",
    location: "Fès, Maroc",
    period: "09/2019 – 07/2021",
    description: "Tronc commun scientifique rigoureux développant les bases en chimie générale et organique, biochimie, géosciences et méthodologie expérimentale.",
    highlights: [
      "Solides compétences acquises en travaux pratiques de chimie, dosages, titrages et protocoles d'analyses expérimentales."
    ]
  },
  {
    id: "edu-4",
    degree: "Baccalauréat Scientifique",
    field: "Sciences Physiques et Chimiques",
    institution: "Lycée Ibn Hazem",
    location: "Fès, Maroc",
    period: "07/2019",
    description: "Cursus scientifique axé sur les sciences physiques, la chimie appliquée et les mathématiques fondamentales.",
    highlights: [
      "Mention bien, base solide pour l'ingénierie et les sciences appliquées."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "proj-1",
    title: "Optimisation du Procédé de Flottation Inverse des Phosphates",
    subtitle: "Amélioration du rendement BPL & Désilification sélective",
    category: "Procédés & Chimie",
    period: "02/2024 – 06/2024",
    clientOrContext: "Groupe OCP – Phosboucraa, Laâyoune",
    impactMetric: "+5%",
    impactLabel: "Gain de Rendement BPL",
    description: "Projet de recherche appliquée et d'expérimentation industrielle visant à optimiser les opérations de la laverie OCP par l'introduction et le réglage précis d'une flottation inverse pour valoriser les minerais à forte teneur en gangue siliceuse et carbonatée.",
    objectives: [
      "Augmenter la teneur marchande en P2O5 du concentré final.",
      "Éliminer efficacement la silice libre (SiO2) et les carbonates.",
      "Réduire la consommation de réactifs et minimiser l'impact environnemental des rejets."
    ],
    methodology: [
      "Caractérisation minéralogique et granulométrique fine des échantillons de minerai brut.",
      "Essais paramétriques de flottation en cellules de laboratoire et banc pilote (variation pH, collecteurs anioniques/cationiques, temps d'agitation).",
      "Évaluation des walk-downs et revues de sécurité pré-mise en service (Mechanical Completion)."
    ],
    results: [
      "Augmentation validée de 5% du rendement global en BPL (Bone Phosphate of Lime).",
      "Abattement majeur de la fraction SiO2 conformément au cahier des charges commercial export.",
      "Rédaction d'un rapport technique de synthèse recommandé pour le scaling industriel."
    ],
    technologies: ["Flottation Inverse", "Spectrophotométrie", "Analyses Physico-Chimiques", "Bilan Matière", "Walk-down HSE"],
    imageAlt: "Procédé de traitement chimique et minier des phosphates"
  },
  {
    id: "proj-2",
    title: "Système de Pilotage HSE & Tableau de Bord Power BI",
    subtitle: "Digitalisation des indicateurs et suivi du Plan d'Assurance Environnement",
    category: "Data & Power BI",
    period: "07/2026 – Présent",
    clientOrContext: "SGTM – Projet RROA (Résidence Royale Oum Azza)",
    impactMetric: "100%",
    impactLabel: "Traçabilité Actions Correctives",
    description: "Conception et déploiement d'un tableau de bord de pilotage dynamique Power BI pour centraliser l'ensemble des données HSE d'un chantier BTP complexe situé à proximité immédiate d'un barrage hydraulique.",
    objectives: [
      "Automatiser le reporting hebdomadaire et mensuel des causeries, incidents et audits.",
      "Assurer un suivi sans faille de l'évacuation des déchets et de la protection des nappes phréatiques (PAE).",
      "Faciliter la prise de décision managériale par des KPIs visuels interactifs."
    ],
    methodology: [
      "Modélisation des flux de données HSE depuis les fiches d'inspection terrain.",
      "Création de visuels interactifs dans Power BI (taux de fréquence, gravité, clôture des CAPA).",
      "Formation des chefs de chantier et des animateurs HSE à la saisie standardisée."
    ],
    results: [
      "Réduction de 40% du temps de consolidation des rapports HSE.",
      "Zéro incident environnemental majeur enregistré à proximité de la zone du barrage.",
      "Amélioration de 35% de la rapidité de traitement des non-conformités relevées."
    ],
    technologies: ["Microsoft Power BI", "PAE", "PPSPS", "Modélisation KPI", "Gestion des Risques BTP"],
    imageAlt: "Tableau de bord Power BI de suivi HSE"
  },
  {
    id: "proj-3",
    title: "Accompagnement Certifications BRCGS & IFS Food",
    subtitle: "Obtention Grade AA+ & Niveau Supérieur lors d'audits inopinés",
    category: "Qualité & Agroalimentaire",
    period: "05/2025 – 06/2026",
    clientOrContext: "EVOO Factory Morocco",
    impactMetric: "Grade AA+",
    impactLabel: "Score Audit Inopiné BRCGS",
    description: "Mise en place, audit à blanc et fiabilisation continue du système de management de la sécurité des denrées alimentaires (SMSDA) pour l'unité de production et conditionnement d'huile d'olive de qualité supérieure.",
    objectives: [
      "Aligner les processus d'atelier avec les exigences normatives BRCGS Global Standard v9 et IFS Food v8.",
      "Instaurer une culture qualité et sécurité hygiène au sein des équipes d'opérateurs.",
      "Éliminer les risques de contamination croisée et garantir la traçabilité ascendante et descendante en moins de 2 heures."
    ],
    methodology: [
      "Révision complète du plan HACCP et des prérequis opérationnels (PRPo).",
      "Déploiement des 5S dans les zones de stockage et sur les lignes de soutirage.",
      "Animations de sessions de formation pratique 'Culture Sécurité des Aliments'."
    ],
    results: [
      "Certification BRCGS décrochée avec la note maximale Grade AA+ lors d'un audit inopiné.",
      "Certification IFS Food validée au 'Niveau Supérieur'.",
      "Diminution de 25% des micro-arrêts de ligne et baisse des rebuts d'emballage."
    ],
    technologies: ["BRCGS v9", "IFS Food v8", "HACCP", "Méthode Kaizen / 5S", "Audits Qualité"],
    imageAlt: "Ligne de conditionnement agroalimentaire et management qualité"
  },
  {
    id: "proj-4",
    title: "Prévention et Maîtrise des Risques Chimiques en Laboratoire",
    subtitle: "Mise en conformité SGH/CLP, FDS et optimisation du stockage",
    category: "QHSE & Sécurité",
    period: "05/2022 – 06/2022",
    clientOrContext: "Laboratoire Central des Analyses Physico-Chimiques",
    impactMetric: "0 Risque",
    impactLabel: "Conformité SGH & Incompatibilités",
    description: "Projet d'ingénierie HSE dédié à l'évaluation méthodique du risque chimique dans un laboratoire d'analyses, intégrant la réorganisation des stocks et la formation du personnel.",
    objectives: [
      "Inventorier et classifier l'ensemble des réactifs chimiques selon les normes SGH/CLP.",
      "Éliminer les risques de réactions violentes par séparation des produits incompatibles.",
      "Mettre en place des procédures d'urgence et des protocoles d'élimination des déchets dangereux."
    ],
    methodology: [
      "Matrice d'incompatibilité chimique et plan de stockage compartimenté (acides, bases, solvants, comburants).",
      "Création de classeurs FDS (Fiches de Données de Sécurité) simplifiées et signalétique normalisée.",
      "Formation des techniciens à l'utilisation appropriée des EPI et sorbonnes."
    ],
    results: [
      "Sécurisation intégrale de plus de 120 références chimiques en stock.",
      "Procédure de déversement accidentel formalisée avec kits absorbants dédiés.",
      "Validation avec mention très honorable du projet de fin d'études."
    ],
    technologies: ["Réglementation CLP / SGH", "Gestion Risques Chimiques", "FDS", "EPI & Sorbonnes", "Audits Sécurité"],
    imageAlt: "Sécurité et gestion des produits chimiques en laboratoire"
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: "cert-1",
    code: "ISO 14001",
    title: "Système de Management Environnemental",
    issuer: "The Knights of Safety Academy",
    category: "Environnement & Énergie",
    description: "Maîtrise de l'analyse environnementale, identification des aspects et impacts, veille réglementaire et déploiement de programmes d'amélioration environnementale.",
    badge: "Environnement"
  },
  {
    id: "cert-2",
    code: "ISO 9001",
    title: "Système de Management de la Qualité",
    issuer: "The Knights of Safety Academy",
    category: "Qualité",
    description: "Orientation client, approche processus, management des risques et opportunités, gestion des non-conformités et conduite d'audits internes de conformité.",
    badge: "Qualité"
  },
  {
    id: "cert-3",
    code: "ISO 17025",
    title: "Compétence des Laboratoires d’Étalonnages et d’Essais",
    issuer: "The Knights of Safety Academy",
    category: "Laboratoire & Santé",
    description: "Exigences organisationnelles et techniques régissant l'impartialité, la traçabilité métrologique, l'estimation des incertitudes et la validation des méthodes d'essai.",
    badge: "Laboratoire"
  },
  {
    id: "cert-4",
    code: "ISO 13485",
    title: "Système de Management de la Qualité pour Dispositifs Médicaux",
    issuer: "The Knights of Safety Academy",
    category: "Laboratoire & Santé",
    description: "Exigences réglementaires strictes appliquées à la conception, la traçabilité, la gestion des risques et la fabrication sécurisée de dispositifs médicaux.",
    badge: "Santé / Médical"
  },
  {
    id: "cert-5",
    code: "ISO 15189",
    title: "Qualité et Compétence des Laboratoires de Biologie Médicale",
    issuer: "The Knights of Safety Academy",
    category: "Laboratoire & Santé",
    description: "Maîtrise des phases pré-analytique, analytique et post-analytique, contrôles qualité internes et externes (CQI/EEQ) et sécurité biologique.",
    badge: "Biologie / Santé"
  },
  {
    id: "cert-6",
    code: "ISO 50001",
    title: "Système de Gestion de l’Énergie",
    issuer: "The Knights of Safety Academy",
    category: "Environnement & Énergie",
    description: "Sensibilisation à la revue énergétique, indicateurs de performance énergétique (IPÉ) et plans d'action pour la décarbonation et l'efficacité énergétique.",
    badge: "Énergie"
  },
  {
    id: "cert-7",
    code: "ISO 22716",
    title: "Bonnes Pratiques de Fabrication (BPF) Cosmétiques",
    issuer: "The Knights of Safety Academy",
    category: "Agro & Cosmétique",
    description: "Lignes directrices pour la production, le contrôle, le conditionnement, le stockage et l'expédition de produits cosmétiques dans des conditions d'hygiène rigoureuses.",
    badge: "Cosmétique / BPF"
  },
  {
    id: "cert-8",
    code: "INJAZ",
    title: "Steer Your Career – Leadership & Soft Skills",
    issuer: "INJAZ Al-Maghrib",
    category: "Soft Skills",
    description: "Programme d'excellence professionnelle axé sur la communication interpersonnelle, la gestion du leadership d'équipe, la négociation et la résolution créative de problèmes.",
    badge: "Leadership"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "QHSE & Management Normatif",
    iconName: "ShieldCheck",
    skills: [
      { name: "Normes ISO (9001, 14001, 17025, 13485, 15189, 50001, 22716)", level: 95, details: "Systèmes de management intégrés, audits et conformité réglementaire" },
      { name: "Référentiels Agroalimentaires (BRCGS v9, IFS Food v8)", level: 95, details: "Préparation d'audits inopinés réussis (Grade AA+ et Niveau Supérieur)" },
      { name: "Gestion de Chantiers HSE (PPSPS, PAE, Risques Sols & Eau)", level: 92, details: "Application sur projets d'envergure royale et sites à proximité de barrages" },
      { name: "Chaîne de Contrôle (Chain of Custody) PEFC et FSC", level: 88, details: "Traçabilité matière, conformité des flux certifiés et approvisionnement durable" },
      { name: "Gestion du Risque Chimique (CLP / SGH / FDS)", level: 90, details: "Stockage sécurisé, fiches de sécurité, incompatibilités et EPI" }
    ]
  },
  {
    title: "Génie des Procédés & Qualité Industrielle",
    iconName: "Factory",
    skills: [
      { name: "Flottation Inverse & Valorisation des Minerais (Phosphates / P2O5)", level: 92, details: "Désilification, décarbonatation et optimisation du rendement BPL (+5%)" },
      { name: "Pilotage QCD & Suivi des Lignes de Production", level: 90, details: "Planification d'ordonnancement, cadence, diminution des temps d'arrêt" },
      { name: "Analyses Physico-Chimiques & Contrôle Qualité", level: 92, details: "Dosages, titrages, étalonnage d'instruments, validation de conformité matière" },
      { name: "Walk-down & Mechanical Completion", level: 85, details: "Évaluation de conformité des installations industrielles entre construction et mise en route" }
    ]
  },
  {
    title: "Excellence Opérationnelle & Outils Lean",
    iconName: "TrendingUp",
    skills: [
      { name: "Méthode Kaizen, 5S & Amélioration Continue", level: 92, details: "Standardisation des postes de travail, réduction des gaspillages et 5S atelier" },
      { name: "Cycle PDCA & Analyse des Causes Racines", level: 94, details: "Méthodes 5 Pourquoi, diagrammes d'Ishikawa / causes-effets, plans CAPA" },
      { name: "Suivi des Indicateurs Clés de Performance (KPIs)", level: 92, details: "Taux de rebut, rendement, TRS/OEE, taux de gravité et fréquence HSE" }
    ]
  },
  {
    title: "Outils Numériques & Systèmes d'Analyse",
    iconName: "BarChart3",
    skills: [
      { name: "Microsoft Power BI", level: 90, details: "Conception de dashboards dynamiques temps réel pour le pilotage HSE et Qualité" },
      { name: "Microsoft Excel Avancé (Formules, TCD, Macros)", level: 94, details: "Modélisation de données, statistiques industrielles et reporting automatisé" },
      { name: "MS Office Suite (PowerPoint, Word)", level: 95, details: "Rapports d'audit, procédures opératoires standardisées (SOP) et présentations exécutives" },
      { name: "Logiciels de documentation & d'analyse de données", level: 88, details: "Gestion électronique de documents (GED) et traçabilité" }
    ]
  },
  {
    title: "Management Humain & Leadership Terrain",
    iconName: "Users",
    skills: [
      { name: "Encadrement, animation et motivation d'équipes terrain", level: 92, details: "Leadership bienveillant, animation de causeries et cohésion d'équipe" },
      { name: "Gestion de conflits & Communication interpersonnelle", level: 90, details: "Médiation constructive, écoute active et communication claire avec les parties prenantes" },
      { name: "Pédagogie & Formation du personnel", level: 92, details: "Transmission des bonnes pratiques d'hygiène, sécurité et excellence opérationnelle" },
      { name: "Esprit de synthèse, adaptabilité et réactivité", level: 96, details: "Capacité d'analyse rapide des incidents et mise en place immédiate de solutions viables" }
    ]
  }
];

export const LANGUAGES: Language[] = [
  {
    name: "Arabe",
    level: "Langue Maternelle (Natif)",
    proficiency: 100,
    comment: "Expression orale et écrite parfaite, communication fluide."
  },
  {
    name: "Français",
    level: "Courant / Professionnel",
    proficiency: 95,
    comment: "Maîtrise technique et managériale complète (rédaction de rapports, audits, présentations)."
  },
  {
    name: "Anglais",
    level: "Intermédiaire (B2)",
    proficiency: 75,
    comment: "Capacité d'échange technique, lecture de normes internationales et documentation."
  },
  {
    name: "Espagnol",
    level: "Intermédiaire (B1/B2)",
    proficiency: 65,
    comment: "Communication opérationnelle et échanges professionnels de base."
  },
  {
    name: "Allemand",
    level: "Notions de base (A1/A2)",
    proficiency: 35,
    comment: "Vocabulaire élémentaire et structures fondamentales."
  }
];
