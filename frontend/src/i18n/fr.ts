// TODO(donghan): review translation
import type { Dictionary } from './en';

export const fr: Dictionary = {
  meta: {
    homeTitle: 'Donghan Kim — Ingénieur logiciel, systèmes et infrastructure',
    statusTitle: 'État — donghank.website',
    description:
      'Donghan Kim, étudiant à 42 Paris, recherche un stage backend, infrastructure ou DevOps de 6 mois minimum, à Paris ou à Séoul, à partir de juillet 2027.',
  },
  skip: 'Aller au contenu',
  nav: {
    label: 'Navigation principale',
    language: 'Langue',
    languageNames: { en: 'English', fr: 'Français', ko: '한국어' },
    theme: {
      toDark: 'Passer en mode sombre',
      toLight: 'Passer en mode clair',
    },
    projects: 'Projets',
    about: 'À propos',
    contact: 'Contact',
  },
  hero: {
    viewProjects: 'Voir les projets',
  },
  projects: {
    title: 'Sélection de projets',
    more: 'Autres projets',
    source: 'Code source',
    verification: 'Vérification',
    inProgress: 'En cours',
  },
  skills: {
    title: 'Compétences techniques',
    groups: {
      systems: 'Systèmes',
      networking: 'Réseau',
      infrastructure: 'Infrastructure',
      development: 'Développement',
    },
  },
  about: {
    title: 'À propos',
    background: 'Parcours',
  },
  availability: {
    role: 'Recherche',
    when: 'Quand',
    where: 'Où',
    languages: 'Langues',
  },
  notes: {
    title: 'Articles',
    all: 'Tous les articles sur Medium',
  },
  contact: {
    title: 'Contact',
    lead: 'Vous recrutez un stagiaire ? L’e-mail est le moyen le plus rapide de me joindre.',
    labels: {
      email: 'E-mail',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      medium: 'Medium',
    },
  },
  footer: {
    status: 'État',
    source: 'Code source du site',
  },
  notFound: {
    title: 'Page introuvable',
    body: 'Il n’y a rien à cette adresse. La page a peut-être été déplacée ou le lien contient une faute de frappe.',
    home: 'Aller à l’accueil',
    status: 'État du site',
  },
  status: {
    title: 'État',
    intro:
      'Voici comment ce site est généré et déployé. La disponibilité et la latence ne sont pas encore surveillées. Cette page présente donc les métadonnées du build et les liens vers le pipeline, sans mesures en temps réel.',
    deployment: 'Déploiement',
    platform: 'Plateforme',
    platformValue:
      'Vercel · build statique, sans serveur, base de données ni secrets',
    commit: 'Commit',
    branch: 'Branche',
    builtAt: 'Date du build',
    localBuild: 'Build local, non déployé',
    pipelineTitle: 'CI/CD',
    pipeline:
      'Un push sur main lance la CI. Une fois la CI validée, le workflow CD déploie le site sur Vercel, le promeut en production, lance un smoke test sur le domaine de production et déclenche automatiquement un rollback en cas d’échec.',
    badges: 'Dernières exécutions des workflows sur main',
    ciBadgeAlt: 'État de la CI GitHub Actions sur main',
    cdBadgeAlt: 'État du CD GitHub Actions sur main',
    allRuns: 'Toutes les exécutions sur GitHub Actions',
    docs: 'Documentation',
    architecture: 'Architecture',
    runbookPipeline: 'Runbook : pipeline de déploiement',
    cdRecord: 'Journal de vérification du CD',
    runbookDown: 'Runbook : site indisponible',
    runbookRollback: 'Runbook : rollback d’un déploiement',
    runbookDomain: 'Runbook : renouvellement du domaine et du certificat TLS',
  },
};
