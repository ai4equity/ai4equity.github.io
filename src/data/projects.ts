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

interface Grant extends Project {
  award: number;
}

const grants: Grant[] = [
  {
    title:
      'Strengthening and Assessing K-12 Teachers’ Judgment of AI Feedback to Support Student Mathematical Reasoning',
    subtitle:
      'Florida State University Council on Research and Creativity (CRC), SEED Grant',
    image: '/images/projects/editorial/tabletop/teacher-feedback.jpg',
    imageAlt:
      'A laptop shows arrays of colored squares and a feedback bubble beside a student worksheet and counting cubes.',
    date: '2027-02-01',
    desc: 'PI role. February 2027–January 2029.',
    award: 50_000,
    tech: ['AI Feedback', 'Mathematical Reasoning', 'Teacher PD'],
    featured: true,
  },
  {
    title:
      'A National Consortium for Just-in-Time, AI-Enhanced, Place-Based Environmental Education Training',
    subtitle: 'U.S. Environmental Protection Agency',
    image: '/images/projects/editorial/tabletop/environmental-education.jpg',
    imageAlt:
      'A tablet shows a wetland beside a field notebook, a leaf and a magnifying glass.',
    date: '2027-01-01',
    desc: 'Co-PI role (Education Lead). Funded by the U.S. Environmental Protection Agency. January 2027-December 2028.',
    award: 6_307_106,
    tech: ['Environmental Education', 'AI-Enhanced Learning'],
    featured: true,
  },
  {
    title: 'Bridging the AI Adoption Gap',
    subtitle:
      'Anne Spencer Daves College of Education, Health, and Human Sciences',
    image: '/images/projects/editorial/tabletop/ai-adoption.jpg',
    imageAlt:
      'A chalkboard and a tablet show two ways to draw a right triangle, with a ruler and protractor below.',
    date: '2026-01-01',
    desc: "PI role. Teacher-led design and implementation of generative AI-supported mathematics instruction. Funded by Anne's College, Florida State University.",
    award: 25_214,
    tech: ['Generative AI', 'Mathematics Instruction', 'Teacher-Led Design'],
    featured: true,
  },
  {
    title: 'Advancing Equity in Online Learning',
    subtitle:
      'Florida State University Council on Research and Creativity (CRC), First Year Assistant Professor (FYAP) Grant',
    image: '/images/projects/editorial/tabletop/online-equity.jpg',
    imageAlt:
      'An open book, a tablet and a phone show the same winding path through hills.',
    date: '2025-06-01',
    desc: 'PI role. Examination of an open-source chatbot enhanced by customized datasets and open educational resources.',
    award: 20_000,
    tech: ['Educational Chatbots', 'Open Educational Resources', 'Equity'],
    featured: true,
  },
  {
    title: 'RAG Chatbot and Dashboard Pipelines',
    subtitle: 'Florida State University / Amazon Web Services',
    image: '/images/projects/editorial/tabletop/rag-dashboard.jpg',
    imageAlt:
      'A dotted line links source documents to a chat bubble and a tablet displaying a chart.',
    date: '2025-04-01',
    desc: "PI role. Large language model-powered retrieval-augmented generation chatbot and dashboard pipelines for students' academic success.",
    award: 20_000,
    tech: ['Large Language Models', 'RAG', 'Dashboards'],
    featured: true,
  },
  {
    title: 'Launching AI4Equity Lab',
    subtitle:
      'Anne Spencer Daves College of Education, Health, and Human Sciences',
    image: '/images/projects/editorial/tabletop/lab.jpg',
    imageAlt:
      'Two laptops flank an open research notebook with charts on a shared lab table.',
    date: '2024-08-01',
    desc: 'Director role. Funded support for launching AI4Equity Lab at Florida State University.',
    award: 9_950,
    tech: ['AI4Equity', 'Learning Technologies', 'Online Learning'],
  },
];

export const awardFormat = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

const data = grants.map((grant) => ({
  ...grant,
  desc: `${grant.desc} Total award ${awardFormat.format(grant.award)}.`,
}));

export default data;
