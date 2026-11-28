import type { Project } from './types';

const featuredProjects: Project[] = [
  {
    slug: 'total-perspective-vortex',
    title: 'Total Perspective Vortex',
    tracks: ['Machine Learning'],
    label: 'Applied ML · EEG classification',
    description:
      'An EEG motor-task classifier that turns raw EDF recordings into subject-specific predictions.',
    evidence:
      'Built evaluation across 109 subjects, six experiments, and 1,962 held-out evaluations; the CSP pipeline reached 68.02% mean accuracy.',
    tags: ['Python', 'MNE', 'scikit-learn', 'Signal processing'],
    repoUrl: 'https://github.com/Donghan5/total-perspective-vortex',
    featured: true,
  },
  {
    // TODO(donghan): 챗봇 제거 후 메인에서 내림(featured: false). 다시 올릴지, 문구가 맞는지 확인.
    slug: 'portfolio',
    title: 'Portfolio Website',
    tracks: ['Software Engineering', 'Forward Deployment'],
    label: 'Web development · Deployed site',
    description:
      'A personal website showcasing projects, experience, and contact details.',
    evidence:
      'Built a React and TypeScript site with track-based project filtering and a shared source for portfolio content.',
    tags: ['React', 'TypeScript', 'Vite', 'Vercel'],
    repoUrl: 'https://github.com/Donghan5/portfolio',
    demoUrl: 'https://www.donghank.website/',
    featured: false,
  },
  {
    slug: 'webserv',
    title: 'webserv',
    tracks: ['Software Engineering'],
    label: 'Systems · HTTP server',
    description:
      'A Nginx-inspired HTTP/1.1 server built from scratch in C++98.',
    evidence:
      'Implemented an epoll event loop, non-blocking CGI pipes, protocol parsing, virtual hosts, and graceful shutdown handling.',
    tags: ['C++', 'epoll', 'HTTP/1.1', 'CGI'],
    repoUrl: 'https://github.com/Donghan5/webserv',
    featured: true,
  },
  {
    slug: 'inception-of-things',
    title: 'Inception of Things',
    tracks: ['Forward Deployment'],
    label: 'Infrastructure · GitOps',
    description:
      'A local Kubernetes environment for deploying applications through repeatable, versioned infrastructure.',
    evidence:
      'Provisioned K3s and k3d environments using Vagrant, then used Argo CD to practice an application delivery workflow.',
    tags: ['Kubernetes', 'Argo CD', 'K3s', 'Vagrant'],
    repoUrl: 'https://github.com/Donghan5/inception-of-things',
    featured: true,
  },
  {
    slug: 'multilayer-perceptron',
    title: 'Multilayer Perceptron',
    tracks: ['Machine Learning', 'Software Engineering'],
    label: 'Model fundamentals · From scratch',
    description:
      'A NumPy neural network for breast-tumor classification with a complete training and inference loop.',
    evidence:
      'Implemented forward and backward propagation, train-only standardization, early stopping, Adam and SGD, and safe model serialization.',
    tags: ['Python', 'NumPy', 'Backpropagation', 'Optimization'],
    repoUrl: 'https://github.com/Donghan5/multilayer_perceptron',
    featured: true,
  },
  {
    slug: 'chatapp',
    title: 'chatapp',
    tracks: ['Software Engineering', 'Forward Deployment'],
    label: 'Distributed application · Delivery',
    description:
      'A real-time chat platform built around messaging, persistence, and deployable services.',
    evidence:
      'Combines TypeScript, PostgreSQL, Kafka, Kubernetes, and CI/CD concerns in a full-stack product.',
    tags: ['TypeScript', 'Kafka', 'PostgreSQL', 'Kubernetes'],
    repoUrl: 'https://github.com/Donghan5/chatapp',
    featured: true,
  },
];

// TODO(donghan): 확인 필요 — 아래 프로젝트는 예전(outdated) portfolio.json(삭제됨) 문구만 옮겼다.
// tracks와 label은 그 문구를 바탕으로 분류했고, 결과 수치는 원본에 없어 넣지 않았다. 최신 내용으로 보강할 것.
const archivedProjects: Project[] = [
  {
    slug: 'cloud-1',
    title: 'cloud-1',
    tracks: ['Forward Deployment'],
    label: 'Infrastructure · Cloud automation',
    description:
      'A multi-service web infrastructure on Scaleway, provisioned from bare cloud VMs to a production-ready stack with Ansible.',
    evidence:
      'Wrote Ansible inventory and playbooks that configure Nginx as a reverse proxy, WordPress with PHP-FPM, and MariaDB with secure credentials, plus UFW firewall rules, SSL/TLS certificate renewal, and idempotent configuration across servers.',
    tags: ['Ansible', 'Nginx', 'WordPress', 'MariaDB', 'Scaleway', 'SSL'],
    repoUrl: 'https://github.com/Donghan5/cloud-1',
    featured: false,
  },
  {
    slug: 'weather-app',
    title: 'Weather app',
    tracks: ['Software Engineering'],
    label: 'Frontend · API client',
    description:
      'A React and TypeScript weather application backed by the OpenWeatherMap API.',
    evidence:
      'Shows current weather and a 5-day forecast, with search for specific locations.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'OpenWeatherMap API'],
    repoUrl: 'https://github.com/Donghan5/weather_app',
    featured: false,
  },
  {
    slug: 'ecommerce-api',
    title: 'E-commerce API',
    tracks: ['Software Engineering'],
    label: 'Backend · REST API',
    description:
      'A RESTful API for an e-commerce platform built with Go (Gin) and TypeScript (NestJS).',
    evidence:
      'Covers user authentication, product management, order processing, and payment integration, with PostgreSQL storage and Docker containerization.',
    tags: ['Go', 'TypeScript', 'NestJS', 'PostgreSQL', 'Docker'],
    repoUrl: 'https://github.com/Donghan5/ecommerce_api',
    featured: false,
  },
  {
    slug: 'weather-api',
    title: 'weather_api',
    tracks: ['Software Engineering'],
    label: 'Backend · Caching',
    description:
      'A weather API service that provides current weather data and forecasts.',
    evidence:
      'Implements two servers, one in Go and one in TypeScript (NestJS), with Redis caching.',
    tags: ['Go', 'TypeScript', 'NestJS', 'Redis'],
    repoUrl: 'https://github.com/Donghan5/weather_api',
    featured: false,
  },
  {
    slug: 'ft-linear-regression',
    title: 'ft_linear_regression',
    tracks: ['Machine Learning'],
    label: 'Model fundamentals · From scratch',
    description:
      'Linear regression implemented from scratch, as a 42 Paris machine learning project.',
    evidence: 'Implemented basic linear regression with Python and NumPy.',
    tags: ['Python', 'NumPy', 'Linear regression'],
    repoUrl: 'https://github.com/Donghan5/ft_linear_regression',
    featured: false,
  },
  {
    slug: 'learning-kafka',
    title: 'learning_kafka',
    tracks: ['Software Engineering'],
    label: 'Data engineering · Study',
    description:
      'Hands-on projects for understanding Kafka concepts and data pipelines.',
    evidence:
      'Uses Python to study the fundamental principles behind Kafka pipelines.',
    tags: ['Kafka', 'Data engineering', 'Python'],
    repoUrl: 'https://github.com/Donghan5/learning_kafka',
    featured: false,
  },
  {
    slug: 'understanding-of-ml',
    title: 'Understanding of ML',
    tracks: ['Machine Learning'],
    label: 'ML fundamentals · Study',
    description:
      'Hands-on projects for understanding machine learning concepts and algorithms.',
    evidence:
      'Works toward implementing Transformers, using Python, C++, and C.',
    tags: ['Python', 'C++', 'C', 'ML'],
    repoUrl: 'https://github.com/Donghan5/Understanding_of_ML',
    featured: false,
  },
  {
    slug: 'libasm',
    title: 'libasm',
    tracks: ['Software Engineering'],
    label: 'Systems · Assembly',
    description: 'A low-level library written in Assembly.',
    evidence:
      'Focuses on Unix system calls and interfacing with them from Assembly.',
    tags: ['Assembly', 'Low-level'],
    repoUrl: 'https://github.com/Donghan5/libasm',
    featured: false,
  },
  {
    slug: 'ft-transcendence',
    title: 'ft_transcendence',
    tracks: ['Software Engineering'],
    label: 'Full-stack · Real-time web app',
    description:
      'A full-stack web application with real-time multiplayer Pong, chat, and user profiles.',
    evidence:
      'Developed the application in TypeScript across frontend and backend.',
    tags: ['TypeScript', 'Full-stack', 'Web app'],
    repoUrl: 'https://github.com/Donghan5/ft_transcendence',
    featured: false,
  },
  {
    slug: 'inception',
    title: 'Inception',
    tracks: ['Forward Deployment'],
    label: 'Infrastructure · Containers',
    description:
      'A multi-container infrastructure built with Docker and docker-compose.',
    evidence:
      'Set up Nginx, WordPress, and MariaDB services as separate containers.',
    tags: ['Docker', 'docker-compose', 'Nginx', 'System administration'],
    repoUrl: 'https://github.com/Donghan5/inception',
    featured: false,
  },
  {
    slug: 'cpp-modules',
    title: 'CPP Modules',
    tracks: ['Software Engineering'],
    label: 'Language fundamentals · C++',
    description:
      'A series of C++ modules (00–09) on object-oriented programming at 42 Paris.',
    evidence:
      'Completed modules 00 through 09 to practice object-oriented programming concepts.',
    tags: ['C++', 'OOP'],
    repoUrl: 'https://github.com/Donghan5/CPP_Modules',
    featured: false,
  },
  {
    slug: 'minirt',
    title: 'miniRT',
    tracks: ['Software Engineering'],
    label: 'Graphics · Ray tracing',
    description: 'A ray tracing engine in C that renders 3D scenes.',
    evidence:
      'Renders scenes with various geometric objects and lighting effects.',
    tags: ['C', 'Graphics', 'Ray tracing'],
    repoUrl: 'https://github.com/Donghan5/miniRT',
    featured: false,
  },
  {
    slug: 'minishell',
    title: 'minishell',
    tracks: ['Software Engineering'],
    label: 'Systems · Unix shell',
    description: 'A simple UNIX shell implementation in C.',
    evidence:
      'Implemented command parsing, execution, and basic job control features.',
    tags: ['C', 'System programming', 'Shell'],
    repoUrl: 'https://github.com/Donghan5/minishell',
    featured: false,
  },
  {
    slug: 'philosophers',
    title: 'Philosophers',
    tracks: ['Software Engineering'],
    label: 'Systems · Concurrency',
    description:
      'A solution to the dining philosophers problem using C threads and mutexes.',
    evidence: 'Prevents deadlocks and ensures fair access to shared resources.',
    tags: ['C', 'Multithreading', 'Concurrency'],
    repoUrl: 'https://github.com/Donghan5/philosopher',
    featured: false,
  },
  {
    slug: 'push-swap',
    title: 'push_swap',
    tracks: ['Software Engineering'],
    label: 'Algorithms · Sorting',
    description:
      'A program that sorts a stack of numbers with a limited set of operations.',
    evidence: 'Designed the sorting algorithm to use as few moves as possible.',
    tags: ['C', 'Algorithms', 'Sorting'],
    repoUrl: 'https://github.com/Donghan5/push_swap',
    featured: false,
  },
  {
    slug: 'ft-printf',
    title: 'ft_printf',
    tracks: ['Software Engineering'],
    label: 'C library · Formatting',
    description: 'A custom implementation of printf in C.',
    evidence: 'Handles formatted output with variable argument lists.',
    tags: ['C', 'Library', 'Formatting'],
    repoUrl: 'https://github.com/Donghan5/ft_printf',
    featured: false,
  },
  {
    slug: 'get-next-line',
    title: 'get_next_line',
    tracks: ['Software Engineering'],
    label: 'C library · File I/O',
    description:
      'A C function that reads one line at a time from a file descriptor.',
    evidence:
      'Handles multiple file descriptors and dynamic memory allocation.',
    tags: ['C', 'File I/O', 'Buffering'],
    repoUrl: 'https://github.com/Donghan5/get_next_line',
    featured: false,
  },
  {
    slug: 'libft',
    title: 'Libft',
    tracks: ['Software Engineering'],
    label: 'C library · Utilities',
    description: 'A custom C library of essential functions.',
    evidence: 'Built to improve programming efficiency and code reusability.',
    tags: ['C', 'Library', 'Utilities'],
    repoUrl: 'https://github.com/Donghan5/Libft',
    featured: false,
  },
];

export const projects: Project[] = [...featuredProjects, ...archivedProjects];
