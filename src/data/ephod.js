/**
 * Données institutionnelles réelles d'EPHOD Consulting
 * Source : Offre Technique / Profil Institutionnel
 */

export const EPHOD_INFO = {
  name:    'EPHOD Consulting',
  legal:   'EPHOD CONSULTING SARL',
  rccm:    'CD/KNG/RCCM/25-B-03958',
  idNat:   '01-H5300-N88322C',
  idFisc:  'A2559012X',
  inpp:    '166976',
  ungm:    '1175536',

  tagline: 'EXPERTISE EN PLANIFICATION HUMANITAIRE ET OPERATIONNALISATION DU DEVELOPPEMENT',
  tagline_en: 'EXPERTISE IN HUMANITARIAN PLANNING AND DEVELOPMENT OPERATIONALIZATION',

  description:
    "EPHOD Consulting est un cabinet de consultance congolais spécialisé dans l'évaluation indépendante, " +
    "l'appui stratégique et le renforcement des capacités des organisations humanitaires, de développement " +
    "et des institutions publiques en République Démocratique du Congo. Implanté à Beni, Goma et Kinshasa, " +
    "le cabinet intervient sur l'ensemble du territoire national, y compris dans les zones à accès complexe, " +
    "en proposant des solutions techniques adaptées aux contextes fragiles, d'urgence et post-conflit.",
  description_en:
    "EPHOD Consulting is a Congolese consultancy firm specializing in independent evaluation, " +
    "strategic support and capacity building for humanitarian, development organizations " +
    "and public institutions in the Democratic Republic of Congo. Based in Beni, Goma and Kinshasa, " +
    "the firm operates throughout the national territory, including in areas with complex access, " +
    "offering technical solutions adapted to fragile, emergency and post-conflict contexts.",

  mission:
    "Fort d'une approche méthodologique rigoureuse et alignée sur les standards internationaux " +
    "(OCDE-CAD, ANALP, CHS), EPHOD CONSULTING se distingue par son indépendance analytique, " +
    "sa compréhension fine des dynamiques locales et sa capacité de déploiement opérationnel en " +
    "environnements complexes. Le cabinet accompagne ses partenaires tout au long du cycle de projet, " +
    "en produisant des analyses et recommandations stratégiques orientées vers la performance, la " +
    "redevabilité et l'amélioration durable de l'impact des interventions.",
  mission_en:
    "With a rigorous methodological approach aligned with international standards " +
    "(OECD-DAC, ANALP, CHS), EPHOD CONSULTING distinguishes itself by its analytical independence, " +
    "its fine understanding of local dynamics and its operational deployment capacity in " +
    "complex environments. The firm accompanies its partners throughout the project cycle, " +
    "producing analyses and strategic recommendations oriented towards performance, " +
    "accountability and the sustainable improvement of intervention impact.",

  // ── Contacts ────────────────────────────────────────────────────────────
  phones: ['+243 830 517 419', '+243 975 418 640', '+243 995 350 143'],
  emails: ['direction@ephodconsulting.org', 'zaina.ephodconsulting@gmail.com'],

  offices: [
    {
      city: 'Beni',
      city_en: 'Beni',
      address: 'RN4, en face d\'ENERA, Entrée station KVG, N°6, Av. Opienge, Q. Mabakanga, Com. Ruwenzori',
      address_en: 'RN4, opposite ENERA, KVG station entrance, N°6, Av. Opienge, Q. Mabakanga, Com. Ruwenzori',
    },
    {
      city: 'Goma',
      city_en: 'Goma',
      address: 'Q. Kyeshero, Av. Kituku N°13',
      address_en: 'Q. Kyeshero, Av. Kituku N°13',
    },
    {
      city: 'Kinshasa',
      city_en: 'Kinshasa',
      address: 'Q. Ma Campagne, Av. Kapaya N°03, Commune de Ngaliema',
      address_en: 'Q. Ma Campagne, Av. Kapaya N°03, Ngaliema Municipality',
    },
  ],

  // ── Coordonnées bancaires ────────────────────────────────────────────────
  bank: {
    name:   'EPHOD CONSULTING SARL',
    account:'00011-15066-62002620265-77 USD',
    swift:  'BCDCCDKIxxx',
    currency: 'USD',
  },

  // ── Domaines d'intervention ─────────────────────────────────────────────
  domains: [
    {
      icon: 'Search',
      title: 'Études & Évaluations',
      description:
        'Études de base, évaluations mi-parcours, finales, évaluations rapides multisectorielles ' +
        '(MSNA/ERM), analyses de marché et chaînes de valeur.',
    },
    {
      icon: 'GraduationCap',
      title: 'Formations & Renforcement de Capacités',
      description:
        'Formations thématiques dans le domaine humanitaire, développement et social, ' +
        'renforcement des capacités institutionnelles et diagnostics organisationnels.',
    },
    {
      icon: 'BarChart3',
      title: 'Suivi & Évaluation',
      description:
        'Conception de systèmes MEAL, planification stratégique, cadres logiques, ' +
        "théories du changement et appui au cycle de projet.",
    },
    {
      icon: 'ShieldCheck',
      title: 'Protection & Genre',
      description:
        'Intégration des dimensions transversales : genre, protection, inclusion sociale, ' +
        'redevabilité (AAP) et analyse de sensibilité aux conflits.',
    },
  ],

  // ── Chiffres clés ────────────────────────────────────────────────────────
  stats: [
    { value: '7+',  label: 'Années d\'expérience' },
    { value: '50+', label: 'Projets réalisés' },
    { value: '13',  label: 'Partenaires stratégiques' },
    { value: '16',  label: 'Provinces couvertes' },
  ],

  // ── Moyens Logistiques & Matériels ───────────────────────────────────────
  assets: [
    { label: 'Véhicules 4x4',      value: '1',  icon: 'Car' },
    { label: 'Motos tout-terrain',  value: '3',  icon: 'Bike' },
    { label: 'Ordinateurs Portables',value: '8',  icon: 'Laptop' },
    { label: 'Tablettes (Collecte)', value: '40', icon: 'Tablet' },
    { label: 'GPS Haute Précision',  value: '3',  icon: 'Map' },
    { label: 'Matériel Audiovisuel', value: '4',  icon: 'Camera' },
  ],

  // ── Projets de Référence (Highlights) ────────────────────────────────────
  featured_projects: [
    {
      title: 'PROGERIM II',
      client: 'GIZ',
      desc: 'Collecte et analyse des données relatives à l’état d’avancement du projet de bonne gestion des revenus infranationaux du secteur minier de la RDC.',
    },
    {
      title: 'MSNA 2024',
      client: 'UNICEF',
      desc: 'Évaluation rapide multisectorielle des besoins humanitaires dans les zones de conflit à l\'Est de la RDC.',
    },
  ],

  // ── Réseaux sociaux ──────────────────────────────────────────────────────
  social: {
    linkedin: 'https://linkedin.com/company/ephod-consulting',
  },
};

export default EPHOD_INFO;
