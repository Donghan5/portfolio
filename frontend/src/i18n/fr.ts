// TODO(donghan): 번역 검토
import type { Dictionary } from './en';

export const fr: Dictionary = {
  meta: {
    homeTitle: 'Donghan Kim — Stagiaire Backend / Infrastructure / DevOps',
    statusTitle: 'Statut — donghank.website',
    description:
      'Donghan Kim, étudiant à 42 Paris, recherche un stage backend, infrastructure ou DevOps à Paris ou à Séoul à partir de juillet 2027, pour 6 mois ou plus.',
  },
  skip: 'Aller au contenu',
  nav: {
    label: 'Principal',
    language: 'Langue',
    languageNames: { en: 'English', fr: 'Français', ko: '한국어' },
  },
  sections: {
    rail: 'Sections',
    man: 'Présentation',
  },
  man: {
    header: 'Référence d’ingénierie système',
    name: 'étudiant à 42 Paris, des paquets aux plateformes',
  },
  toolchain: {
    intro:
      'Classés par couche. Chaque outil renvoie aux projets qui l’utilisent.',
    evidence: 'preuves',
    layers: {
      network: {
        title: 'Réseau',
        blurb: 'Paquets, routage et protocoles entre machines.',
      },
      systems: {
        title: 'Systèmes',
        blurb: 'Mémoire, processus et le C en dessous.',
      },
      services: {
        title: 'Services',
        blurb: 'Serveurs et API qui répondent aux requêtes.',
      },
      platform: {
        title: 'Plateforme',
        blurb: 'Clusters, provisionnement et livraison.',
      },
    },
  },
  contact: {
    open: 'Ouvrir',
  },
  hero: {
    contact: 'Me contacter',
    availability: 'Disponibilité',
    github: 'GitHub',
  },
  projects: {
    code: 'repo',
    evidence: 'vérification',
    spotlight: 'à la une',
    more: 'autres projets',
  },
  notes: {
    tagline: '— articles sur Medium',
    all: 'Tous les articles sur Medium',
    planned: 'prévu',
    published: 'lire',
  },
  career: {
    now: 'À la recherche d’un stage backend / infra / DevOps',
  },
  availability: {
    title: 'Disponibilité',
    role: 'Je cherche',
    when: 'Quand',
    where: 'Où',
    languages: 'Langues',
  },
  notFound: {
    title: 'Page introuvable',
    body: 'Il n’y a rien à cette adresse. La page a peut-être été déplacée, ou le lien contient une faute.',
    home: 'Aller à l’accueil',
    status: 'État du système',
  },
  footer: {
    cta: 'Vous recrutez un stagiaire ? Parlons-en.',
    contact: 'Contact',
  },
  status: {
    back: '← donghank.website',
    liveMetrics: 'Métriques en direct : prévues',
    title: 'État du système',
    banner: 'Site opérationnel',
    builtAt: 'build',
    components: 'Composants',
    columns: {
      component: 'Composant',
      status: 'État',
      latency: 'Latence p50',
      uptime: 'Disponibilité 30 j',
    },
    rows: {
      website: 'Site web',
      websiteDetail: 'vercel · static build',
      domain: 'Domaine et TLS',
      domainDetail: 'donghank.website · https',
      ci: 'Pipeline CI',
      ciDetail: 'github actions',
      cd: 'Pipeline CD',
      cdDetail: 'github actions → vercel',
      probe: 'Sonde de disponibilité',
      probeDetail: 'vérification planifiée',
    },
    operational: 'Opérationnel',
    notMonitored: 'Non surveillé',
    planned: 'prévu',
    history: 'Site web · 60 derniers jours',
    noData: 'Pas encore de données',
    historyLabel:
      'Barres de disponibilité quotidienne, aucune donnée collectée pour l’instant',
    daysAgo: 'il y a 60 jours',
    today: 'aujourd’hui',
    lastDeploy: 'Dernier déploiement',
    localBuild: 'build local, non déployé',
    ciTitle: 'CI / CD sur main',
    ciBadgeAlt: 'État de la CI GitHub Actions sur main',
    cdBadgeAlt: 'État du déploiement GitHub Actions sur main',
    pipeline:
      'push → CI → déploiement vercel → smoke test → rollback en cas d’échec',
    ciLink: 'GitHub Actions',
    checks: 'Vérifications',
    tls: 'Expiration du certificat TLS',
    probeFrequency: 'fréquence de la sonde',
    staticValue: 'Statique',
    staticDetail:
      'pas de serveur, pas de base de données, aucun secret à l’exécution',
    howItRuns: 'Fonctionnement',
    architecture: 'Architecture',
    runbookDown: 'Runbook : le site est en panne',
    runbookRollback: 'Runbook : annuler un déploiement',
    runbookDomain: 'Runbook : renouvellement du domaine et TLS',
  },
};
