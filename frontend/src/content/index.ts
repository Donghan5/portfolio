import type { Portfolio } from './types';
import { profile } from './profile';
import { projects } from './projects';
import { experience } from './experience';
import { skills } from './skills';
import { faq } from './faq';

export type { Track, Link, Profile, Project, Experience, SkillGroup, FAQ, Portfolio } from './types';
export { capabilities } from './skills';

export const portfolio: Portfolio = { profile, projects, experience, skills, faq };
