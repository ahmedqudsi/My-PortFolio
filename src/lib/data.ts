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

const profileImage = PlaceHolderImages.find(
  (img) => img.id === 'profile-picture'
);

export const heroData = {
  name: 'Ahmed Qudsi Ghouse Ali Khan',
  title: 'AIML Developer',
  bio: 'An AIML developer specializing in full-stack development and machine learning, with a passion for creating innovative solutions.',
  profileImage,
  socials: [
    {
      name: 'GitHub',
      url: 'https://github.com/ahmedqudsi',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/ahmed-qudsi/',
      icon: Linkedin,
    },
  ],
};

export const experienceData = {
  title: 'Professional Experience',
  icon: Briefcase,
  company: 'Axis Technologies',
  role: 'AIML Developer',
  duration: 'Nov 2025 - Present',
  description:
    'Designed and implemented an end-to-end NLP pipeline for harmful language classification using Python and classical machine learning algorithms.',
  contributions: [
    'Performed advanced text preprocessing including tokenization, stopword removal, and lemmatization to improve model generalization.',
    'Trained and evaluated multiple classifiers including Naive Bayes, Logistic Regression, SVM, Decision Tree, KNN, and Random Forest.',
    'Conducted comprehensive model evaluation using Accuracy, Precision, Recall, F1-score, AUC-ROC, and Precision-Recall metrics.',
    'Validated the system using real-world social media comment data to simulate practical content moderation scenarios.',
    'Authored and published two research papers, one in the (UIRT) (Vol. 12, Issue 7, ISSN 2349-6002) and another in the (IJITCE) (Vol. 13, Issue 4, 2023, pp. 384-388), with official publication certificates from both journals.',
  ],
};

const neuroCareImage = PlaceHolderImages.find(
  (img) => img.id === 'neurocare-project'
);
const recSysImage = PlaceHolderImages.find((img) => img.id === 'recsys-project');
const spamDetectionImage = PlaceHolderImages.find(
  (img) => img.id === 'spam-detection-project'
);
const toxicCommentImage = PlaceHolderImages.find(
  (img) => img.id === 'toxic-comment-project'
);

export const projectsData = {
  title: 'Personal Projects',
  icon: Code2,
  projects: [
    {
      name: 'NeuroCare',
      description:
        'A web application for neurological health monitoring, utilizing ML models to predict potential risks based on user-input data.',
      technologies: ['TypeScript', 'React', 'Python', 'ML'],
      githubUrl: 'https://github.com/ahmedqudsi/NeuroCare',
      image: neuroCareImage,
    },
    {
      name: 'Recommendation System',
      description:
        'A content-based recommendation engine built with Python, providing personalized suggestions based on user preferences.',
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'MySQL'],
      githubUrl: 'https://github.com/ahmedqudsi/Recommendation-System',
      image: recSysImage,
    },
    {
      name: 'Email Spam Detection',
      description:
        'A machine learning model to detect and classify spam emails, built using natural language processing techniques.',
      technologies: ['Python', 'NLP', 'Scikit-learn'],
      githubUrl: 'https://github.com/ahmedqudsi/Spam-Email-Detection',
      image: spamDetectionImage,
    },
    {
      name: 'Toxic Comment Classification',
      description:
        'An intelligent system to classify toxic comments from online platforms, promoting healthier online conversations.',
      technologies: ['Python', 'NLP', 'Machine Learning'],
      githubUrl:
        'https://github.com/ahmedqudsi/Intelligent-Classification-Toxic-Comment',
      image: toxicCommentImage,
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
        { name: 'Python', level: 92 },
        { name: 'JavaScript', level: 48 },
        { name: 'TypeScript', level: 57 },
        { name: 'SQL', level: 45 },
      ],
    },
    {
      name: 'Web Development',
      skills: [
        { name: 'React', level: 98 },
        { name: 'Next.js', level: 43 },
        { name: 'Node.js', level: 41 },
        { name: 'Django', level: 84 },
        { name: 'HTML', level: 98 },
        { name: 'CSS', level: 95 },
      ],
    },
    {
      name: 'Data Science & ML',
      skills: [
        { name: 'Numpy', level: 93 },
        { name: 'Pandas', level: 92 },
        { name: 'Scikit-Learn', level: 87 },
        { name: 'Matplotlib', level: 81 },
      ],
    },
    {
      name: 'Databases & Cloud',
      skills: [
        { name: 'MySQL', level: 91 },
        { name: 'NoSQL', level: 38 },
        { name: 'AWS', level: 72 },
        { name: 'Git & GitHub', level: 94 },
      ],
    },
    {
      name: 'CSE funfamentals',
      skills: [
        { name: 'Operating System', level: 83 },
        { name: 'Networking', level: 77 },
        { name: 'Database Theory', level: 87 },
        { name: 'Data Science', level: 91 },
        { name: 'Artificial Intelligence', level: 86 },
      ],
    },
  ],
};

export const achievementsData = {
  title: 'Achievements & Recognition',
  icon: Trophy,
  achievements: [
    {
      title: '8X Hackathon Winner',
      description: 'Recognized for performance in multiple hackathons.',
      icon: Trophy,
    },
    {
      title: 'SIH: Grand Finalist of Smart India Hackathon 2024',
      description:
        'Achieved the grand finalist position in a national-level hackathon.',
      icon: Trophy,
    },
    {
      title: 'Executive Board Member of Microsoft Learn Students Hub MLSH',
      description:
        'Served as an executive board member, contributing to the student community.',
      icon: GraduationCap,
    },
    {
      title: 'Certificate of Appreciation in Research and Development',
      description:
        'Awarded at the 8th National Conference for contributions to R&D.',
      icon: GraduationCap,
    },
  ],
};

export const contactData = {
  title: 'Get In Touch',
  icon: Contact,
  description:
    "I'm always open to connecting with like-minded professionals. Let's connect on LinkedIn!",
};
