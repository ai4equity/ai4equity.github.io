export interface Project {
  title: string;
  subtitle?: string;
  link?: string;
  image?: string;
  imageAlt?: string;
  visualTone?: 'teal' | 'coral' | 'gold' | 'violet';
  date: string;
  desc: string;
  tech?: string[];
  featured?: boolean;
}

const data: Project[] = [
  {
    title:
      'Strengthening and Assessing K-12 Teachers’ Judgment of AI Feedback to Support Student Mathematical Reasoning',
    subtitle:
      'Florida State University Council on Research and Creativity (CRC), SEED Grant',
    image: '/images/projects/crc-math-lesson-planning.jpg',
    imageAlt:
      'Two teachers use a laptop to review AI feedback on a math lesson plan with a 4-by-6 array of colored tiles.',
    date: '2027-02-01',
    desc: 'PI role. February 2027–January 2029. Total award $50,000.',
    tech: ['AI Feedback', 'Mathematical Reasoning', 'Teacher PD'],
    featured: true,
  },
  {
    title:
      'A National Consortium for Just-in-Time, AI-Enhanced, Place-Based Environmental Education Training',
    subtitle: 'U.S. Environmental Protection Agency',
    image: '/images/projects/epa-environmental-education.jpg',
    date: '2027-01-01',
    desc: 'Co-PI role (Education Lead). Funded by the U.S. Environmental Protection Agency. January 2027-December 2028. Total award $6,307,106.',
    tech: ['Environmental Education', 'AI-Enhanced Learning'],
    featured: true,
  },
  {
    title: 'Bridging the AI Adoption Gap',
    subtitle:
      'Anne Spencer Daves College of Education, Health, and Human Sciences',
    image: '/images/projects/generative-ai-math-instruction.jpg',
    date: '2026-01-01',
    desc: "PI role. Teacher-led design and implementation of generative AI-supported mathematics instruction. Funded by Anne's College, Florida State University. Total award $25,214.",
    tech: ['Generative AI', 'Mathematics Instruction', 'Teacher-Led Design'],
    featured: true,
  },
  {
    title: 'Advancing Equity in Online Learning',
    subtitle: 'Florida State University',
    image: '/images/projects/equity-online-learning.jpg',
    date: '2025-06-01',
    desc: 'PI role. Examination of an open-source chatbot enhanced by customized datasets and open educational resources. Funded by Florida State University. Total award $20,000.',
    tech: ['Educational Chatbots', 'Open Educational Resources', 'Equity'],
    featured: true,
  },
  {
    title: 'RAG Chatbot and Dashboard Pipelines',
    subtitle: 'Florida State University / Amazon Web Services',
    image: '/images/projects/rag-dashboard-pipelines.jpg',
    date: '2025-04-01',
    desc: "PI role. Large language model-powered retrieval-augmented generation chatbot and dashboard pipelines for students' academic success. Total award $20,000.",
    tech: ['Large Language Models', 'RAG', 'Dashboards'],
    featured: true,
  },
  {
    title: 'Launching AI4Equity Lab',
    subtitle:
      'Anne Spencer Daves College of Education, Health, and Human Sciences',
    image: '/images/projects/ai4equity-lab.jpg',
    date: '2024-08-01',
    desc: 'Director role. Funded support for launching AI4Equity Lab at Florida State University. Total award $9,950.',
    tech: ['AI4Equity', 'Learning Technologies', 'Online Learning'],
  },
];

export default data;
