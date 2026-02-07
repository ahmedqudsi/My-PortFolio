import {
  Github,
  Linkedin,
  Briefcase,
  Code2,
  Trophy,
  Contact,
  BrainCircuit,
  GraduationCap,
} from 'lucide-react';
import { PlaceHolderImages } from './placeholder-images';

export const navLinks = [
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Contact', href: '#contact' },
];

export const heroData = {
  name: 'Ahmed Qudsi',
  title: 'Software Developer & AI Enthusiast',
  bio: 'Passionate about leveraging technology to build innovative solutions. Experienced in full-stack development, Natural Language Processing, and Machine Learning.',
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: Linkedin,
    },
  ],
  cta: {
    text: 'AI Resume Analyzer',
    href: '/resume-analyzer',
  },
};

export const experienceData = {
  title: 'Professional Experience',
  icon: Briefcase,
  company: 'Axis Technologies',
  role: 'Software Developer Intern',
  duration: 'June 2023 - August 2023',
  description:
    'Contributed to the development and enhancement of NLP and machine learning models. Gained hands-on experience in a fast-paced, collaborative environment.',
  contributions: [
    'Developed a sentiment analysis tool using Python, improving customer feedback processing by 25%.',
    'Assisted in deploying a machine learning model on a cloud platform, enhancing scalability.',
    'Collaborated with a team to integrate an NLP-powered chatbot into the main application.',
  ],
};

const neuroCareImage = PlaceHolderImages.find(
  (img) => img.id === 'neurocare-project'
);
const recSysImage = PlaceHolderImages.find((img) => img.id === 'recsys-project');

export const projectsData = {
  title: 'Personal Projects',
  icon: Code2,
  projects: [
    {
      name: 'NeuroCare',
      description:
        'A web application for neurological health monitoring, utilizing ML models to predict potential risks based on user-input data.',
      technologies: ['TypeScript', 'React', 'Firebase', 'Python', 'ML'],
      githubUrl: 'https://github.com',
      image: neuroCareImage,
    },
    {
      name: 'Recommendation System',
      description:
        'A content-based recommendation engine built with Python, providing personalized suggestions based on user preferences.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'MySQL'],
      githubUrl: 'https://github.com',
      image: recSysImage,
    },
  ],
};

export const skillsData = {
  title: 'Technical Skills',
  icon: BrainCircuit,
  categories: [
    {
      name: 'Programming Languages',
      skills: [
        { name: 'Python', level: 95 },
        { name: 'TypeScript', level: 90 },
        { name: 'JavaScript', level: 90 },
        { name: 'SQL', level: 85 },
      ],
    },
    {
      name: 'Web Technologies',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Next.js', level: 85 },
        { name: 'Node.js', level: 80 },
        { name: 'Firebase', level: 85 },
      ],
    },
    {
      name: 'Databases & Other',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'MongoDB', level: 75 },
        { name: 'Git', level: 95 },
        { name: 'Docker', level: 70 },
      ],
    },
  ],
};

export const achievementsData = {
  title: 'Achievements & Recognition',
  icon: Trophy,
  achievements: [
    {
      title: '1st Place, University Hackathon 2023',
      description:
        'Led a team to victory by developing a prize-winning mobile application in under 24 hours.',
      icon: Trophy,
    },
    {
      title: 'Dean\'s List for Academic Excellence',
      description:
        'Recognized for outstanding academic performance for three consecutive semesters.',
      icon: GraduationCap,
    },
  ],
};

export const contactData = {
  title: 'Get In Touch',
  icon: Contact,
  description:
    "I'm always open to discussing new projects, creative ideas, or opportunities to be part of an ambitious vision. Feel free to reach out.",
};
