import type { Profile } from './types';

export const profile: Profile = {
  name: 'Donghan Kim',
  headline: 'I build systems that turn difficult problems into useful software.',
  // TODO(donghan): 확인 필요 — 42 Paris 트랙이 portfolio.json에서 'AI/Data branch'와
  // 'System, Network, Cybersecurity & OS track' 두 가지로 서로 다르게 적혀 있어 summary에서 뺐다.
  summary:
    'Donghan Kim is a software engineer, machine learning engineer, and forward deployment engineer focused on dependable systems and applied ML. He works across low-level C/C++ systems, Python and TypeScript services, model training and evaluation, Docker, Kubernetes, and cloud deployment. He is studying at 42 Paris in an RNCP Level 7 (Master\'s equivalent) program.',
  location: 'Paris, France',
  availability:
    'Open to Software Engineering, Machine Learning Engineering, and Forward Deployment Engineering opportunities in Paris, across Europe, or with remote-friendly teams.',
  focusAreas: [
    'Software engineering: systems, APIs, networking, and reliable service design',
    'Machine learning: model fundamentals, signal preprocessing, evaluation, and retrieval',
    'Forward deployment: integration, cloud infrastructure, Docker, Kubernetes, and operating systems in real environments',
  ],
  interests: ['Philosophy', 'Relativity', 'Robotics', 'AI'],
  links: [
    { label: 'donghank@student.42.fr', href: 'mailto:donghank@student.42.fr' },
    { label: 'linkedin.com/in/donghan-kim01', href: 'https://www.linkedin.com/in/donghan-kim01' },
    { label: 'github.com/Donghan5', href: 'https://github.com/Donghan5' },
  ],
};
