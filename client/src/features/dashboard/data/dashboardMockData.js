export const dashboardStats = [
  {
    title: 'Total Portfolios',
    value: '4',
    change: '+2 this month',
    trend: 'up',
    iconName: 'FolderKanban',
    color: 'blue',
  },
  {
    title: 'Published Portfolios',
    value: '2',
    change: 'Live online',
    trend: 'neutral',
    iconName: 'Globe',
    color: 'emerald',
  },
  {
    title: 'Total Projects',
    value: '18',
    change: 'Imported from GitHub',
    trend: 'up',
    iconName: 'GitBranch',
    color: 'purple',
  },
  {
    title: 'Total Portfolio Views',
    value: '1,240',
    change: '+18% vs last week',
    trend: 'up',
    iconName: 'Eye',
    color: 'amber',
  },
];

export const mockPortfolios = [
  {
    id: 'p-101',
    title: 'Senior Fullstack Engineer Portfolio',
    role: 'Full Stack Developer',
    templateName: 'Modern Developer Pro',
    updatedAt: '2 hours ago',
    status: 'published',
    slug: 'alex-fullstack-dev',
    completionScore: 92,
  },
  {
    id: 'p-102',
    title: 'AI & Machine Learning Specialist',
    role: 'AI Engineer',
    templateName: 'Minimal AI Tech',
    updatedAt: '1 day ago',
    status: 'draft',
    slug: 'alex-ai-engineer',
    completionScore: 78,
  },
  {
    id: 'p-103',
    title: 'Backend Systems Architect',
    role: 'Backend Developer',
    templateName: 'Executive Dark Mode',
    updatedAt: '3 days ago',
    status: 'published',
    slug: 'alex-backend-architect',
    completionScore: 88,
  },
];

export const recentActivities = [
  {
    id: 'act-1',
    type: 'publish',
    title: 'Published "Senior Fullstack Engineer Portfolio"',
    timestamp: '2 hours ago',
    description: 'Updated URL slug profolio.ai/p/alex-fullstack-dev',
  },
  {
    id: 'act-2',
    type: 'ai',
    title: 'Enhanced Hero Bio with Gemini AI',
    timestamp: '5 hours ago',
    description: 'AI rewritten copy using Action Verbs + Impact Metrics framework',
  },
  {
    id: 'act-3',
    type: 'github',
    title: 'Synced GitHub Repositories',
    timestamp: '1 day ago',
    description: 'Imported 4 new repositories into Master Profile',
  },
  {
    id: 'act-4',
    type: 'edit',
    title: 'Updated Projects Section',
    timestamp: '2 days ago',
    description: 'Added live demo links & tech tags',
  },
];
