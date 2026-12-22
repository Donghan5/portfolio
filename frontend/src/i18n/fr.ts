// TODO(donghan): review translation
import type { Dictionary } from './en';

export const fr: Dictionary = {
  meta: {
    homeTitle: 'Donghan Kim — Ingénieur logiciel, systèmes et infrastructure',
    statusTitle: 'Statut — donghank.website',
    description:
      'Donghan Kim, étudiant à 42 Paris, recherche un stage backend, infrastructure ou DevOps à Paris ou à Séoul à partir de juillet 2027, pour 6 mois ou plus.',
  },
  skip: 'Aller au contenu',
  nav: {
    label: 'Principal',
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
    title: 'Projets choisis',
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
    role: 'Je cherche',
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
    status: 'Statut',
    source: 'Code du site',
  },
  notFound: {
    title: 'Page introuvable',
    body: 'Il n’y a rien à cette adresse. La page a peut-être été déplacée, ou le lien contient une faute.',
    home: 'Aller à l’accueil',
    status: 'Statut du site',
  },
  status: {
    title: 'Statut',
    intro:
      'Comment ce site est construit et déployé. Aucune surveillance de disponibilité ni de latence n’est encore en place : cette page montre les métadonnées du build et les liens vers le pipeline, pas des mesures en direct.',
    deployment: 'Déploiement',
    platform: 'Plateforme',
    platformValue:
      'Vercel · build statique, sans serveur, base de données ni secrets',
    commit: 'Commit',
    branch: 'Branche',
    builtAt: 'Build',
    localBuild: 'Build local, non déployé',
    pipelineTitle: 'CI/CD',
    pipeline:
      'Un push sur main lance la CI. Une fois la CI réussie, le workflow CD déploie sur Vercel, promeut le déploiement, lance un smoke test sur le domaine en production et revient automatiquement en arrière si ce test échoue.',
    badges: 'Dernières exécutions des workflows sur main',
    ciBadgeAlt: 'État de la CI GitHub Actions sur main',
    cdBadgeAlt: 'État du déploiement GitHub Actions sur main',
    allRuns: 'Toutes les exécutions sur GitHub Actions',
    docs: 'Documentation',
    architecture: 'Architecture',
    runbookPipeline: 'Runbook : pipeline de déploiement',
    cdRecord: 'Journal de vérification du CD',
    runbookDown: 'Runbook : le site est en panne',
    runbookRollback: 'Runbook : annuler un déploiement',
    runbookDomain: 'Runbook : renouvellement du domaine et TLS',
  },
};
