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
    image: '/images/projects/editorial/teacher-feedback.jpg',
    imageAlt:
      'A laptop shows feedback on a math activity beside a student worksheet with a matching grid.',
    date: '2027-02-01',
    desc: 'PI role. February 2027–January 2029. Total award $50,000.',
    tech: ['AI Feedback', 'Mathematical Reasoning', 'Teacher PD'],
    featured: true,
  },
  {
    title:
      'A National Consortium for Just-in-Time, AI-Enhanced, Place-Based Environmental Education Training',
    subtitle: 'U.S. Environmental Protection Agency',
    image: '/images/projects/editorial/environmental-education.jpg',
    imageAlt:
      'A field tablet displays a leaf diagram beside a wetland stream lined with reeds.',
    date: '2027-01-01',
    desc: 'Co-PI role (Education Lead). Funded by the U.S. Environmental Protection Agency. January 2027-December 2028. Total award $6,307,106.',
    tech: ['Environmental Education', 'AI-Enhanced Learning'],
    featured: true,
  },
  {
    title: 'Bridging the AI Adoption Gap',
    subtitle:
      'Anne Spencer Daves College of Education, Health, and Human Sciences',
    image: '/images/projects/editorial/ai-adoption.jpg',
    imageAlt:
      'A bridge connects a chalkboard and a digital display showing the same triangle and protractor.',
    date: '2026-01-01',
    desc: "PI role. Teacher-led design and implementation of generative AI-supported mathematics instruction. Funded by Anne's College, Florida State University. Total award $25,214.",
    tech: ['Generative AI', 'Mathematics Instruction', 'Teacher-Led Design'],
    featured: true,
  },
  {
    title: 'Advancing Equity in Online Learning',
    subtitle: 'Florida State University',
    image: '/images/projects/editorial/online-equity.jpg',
    imageAlt:
      'An open book and a chat bubble connect a computer, tablet and phone to the same reading material.',
    date: '2025-06-01',
    desc: 'PI role. Examination of an open-source chatbot enhanced by customized datasets and open educational resources. Funded by Florida State University. Total award $20,000.',
    tech: ['Educational Chatbots', 'Open Educational Resources', 'Equity'],
    featured: true,
  },
  {
    title: 'RAG Chatbot and Dashboard Pipelines',
    subtitle: 'Florida State University / Amazon Web Services',
    image: '/images/projects/editorial/rag-dashboard.jpg',
    imageAlt:
      'A dotted path connects documents and a database to a chat bubble and an analytics dashboard.',
    date: '2025-04-01',
    desc: "PI role. Large language model-powered retrieval-augmented generation chatbot and dashboard pipelines for students' academic success. Total award $20,000.",
    tech: ['Large Language Models', 'RAG', 'Dashboards'],
    featured: true,
  },
  {
    title: 'Launching AI4Equity Lab',
    subtitle:
      'Anne Spencer Daves College of Education, Health, and Human Sciences',
    image: '/images/projects/editorial/lab.jpg',
    imageAlt:
      'Two computer workstations share a desk beneath a network of connected dots in the lab.',
    date: '2024-08-01',
    desc: 'Director role. Funded support for launching AI4Equity Lab at Florida State University. Total award $9,950.',
    tech: ['AI4Equity', 'Learning Technologies', 'Online Learning'],
  },
];

export default data;
