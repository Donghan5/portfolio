import type { FAQ } from './types';

export const faq: FAQ[] = [
  {
    q: 'How can I contact Donghan?',
    a: 'Email donghank@student.42.fr, connect on LinkedIn at https://www.linkedin.com/in/donghan-kim01, or see his code at https://github.com/Donghan5.',
  },
  {
    q: 'Is Donghan open to new roles, and which ones?',
    a: 'Yes. He is open to Software Engineering, Machine Learning Engineering, and Forward Deployment Engineering opportunities.',
  },
  {
    q: 'Where is Donghan based, and where can he work?',
    a: 'He is based in Paris and is open to opportunities in Paris, across Europe, or with remote-friendly teams.',
  },
  {
    // TODO(donghan): 확인 필요 — Total Perspective Vortex 수치는 projects.ts의 TODO와 함께 재확인.
    q: 'What is his most representative machine learning project?',
    a: 'Total Perspective Vortex, an EEG motor-task classifier built on raw EDF recordings. He built an evaluation across 109 subjects, six experiments, and 1,962 held-out evaluations, and the CSP pipeline reached 68.02% mean accuracy. Multilayer Perceptron is a second example: a NumPy neural network written from scratch with forward and backward propagation, early stopping, and Adam and SGD optimizers.',
  },
  {
    q: 'Which programming languages does Donghan use?',
    a: 'C and C++ for systems work, Python for machine learning, Go and TypeScript for services and web applications, plus Bash and some Assembly (libasm).',
  },
  {
    q: 'What is his educational background?',
    a: "He has been studying at 42 Paris since 2024 in a project-based computer science program leading to an RNCP Level 7 (Master's equivalent) qualification, covering systems, infrastructure, web applications, data, and AI.",
  },
  {
    q: 'What did Donghan do before 42 Paris?',
    a: 'He served as a Sergeant in the Republic of Korea Army from 2020 to 2022, training and leading a team of soldiers in the field, maintaining equipment, working under strict safety procedures, and participating in demining operations.',
  },
  {
    q: 'Does he have low-level systems experience?',
    a: 'Yes. webserv is an HTTP/1.1 server in C++98 with an epoll event loop, non-blocking CGI, and virtual hosts. He also built minishell (a UNIX shell), Philosophers (threads and mutexes without deadlocks), and libasm (Assembly and Unix system calls).',
  },
  {
    q: 'What deployment and infrastructure experience does he have?',
    a: 'Inception of Things uses Vagrant, K3s, k3d, and Argo CD for a GitOps delivery workflow. cloud-1 provisions Nginx, WordPress, and MariaDB on Scaleway with Ansible, including SSL/TLS and firewall rules. Inception builds a multi-container stack with Docker and docker-compose.',
  },
  {
    q: 'Has he built distributed or real-time applications?',
    a: 'Yes. chatapp is a real-time chat platform using TypeScript, PostgreSQL, Kafka, and Kubernetes with CI/CD. ft_transcendence is a full-stack web app with real-time multiplayer Pong, chat, and user profiles.',
  },
  {
    // TODO(donghan): 최종 문구 확인 — 새 채팅 백엔드 구조가 확정되면 맞출 것.
    q: 'How does the chat on this portfolio work?',
    a: 'A single serverless function places the full portfolio content in the prompt and answers questions from it; the endpoint is rate limited. It replaced an earlier retrieval (RAG) backend.',
  },
  {
    q: 'What is Donghan interested in outside of code?',
    a: 'Philosophy, relativity, robotics, and AI. He is drawn to roles where rigorous engineering and careful model work meet real data.',
  },
];
