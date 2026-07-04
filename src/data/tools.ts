import type { Tool, Workflow, ToolCategory } from '@/types/tools';

export const tools: Tool[] = [
  // Thinking Tools
  {
    id: 'super_think',
    name: 'Super Think',
    description: 'Advanced AI-powered thinking and reasoning assistant with multi-modal analysis',
    category: 'Thinking',
    icon: 'Brain',
    color: '#8b5cf6',
    features: ['Reasoning chains', 'OCR analysis', 'Voice input', 'Session management'],
    externalUrl: 'Super Think.html'
  },
  {
    id: 'thinking_coach',
    name: 'Thinking Coach',
    description: 'Guided reasoning modes with book frameworks and critical thinking',
    category: 'Thinking',
    icon: 'GraduationCap',
    color: '#ec4899',
    features: ['Clarify mode', 'Critic mode', 'Planner mode', 'Book frameworks'],
    externalUrl: 'Thinking Coach.html'
  },
  {
    id: 'decision_framework',
    name: 'Decision Making Framework',
    description: 'Structured decision-making with 8 frameworks and scorecard visualization',
    category: 'Thinking',
    icon: 'Scale',
    color: '#f59e0b',
    features: ['8 decision frameworks', 'Scorecards', 'Pros/cons analysis', 'Decision trees'],
    externalUrl: 'Decision Making Framework.html'
  },
  {
    id: 'bias_detector',
    name: 'Cognitive Bias Detector',
    description: 'Detect and analyze cognitive biases with mitigation strategies',
    category: 'Thinking',
    icon: 'Search',
    color: '#ef4444',
    features: ['50+ bias types', 'Mitigation strategies', 'Bias reports', 'Training mode'],
    externalUrl: 'Cognitive Bias Detector.html'
  },
  {
    id: 'systems_analyzer',
    name: 'Systems Thinking Analyzer',
    description: 'Holistic analysis with causal loops, leverage points, and system mapping',
    category: 'Thinking',
    icon: 'Network',
    color: '#06b6d4',
    features: ['Causal loop diagrams', 'Leverage points', 'Stock & flow', 'Archetypes'],
    externalUrl: 'Systems Thinking Analyzer.html'
  },
  {
    id: 'creative_solver',
    name: 'Creative Problem Solver',
    description: '8 creativity techniques with SCAMPER, brainstorming, and analogical thinking',
    category: 'Thinking',
    icon: 'Lightbulb',
    color: '#eab308',
    features: ['SCAMPER', 'Brainstorming', 'Analogical thinking', 'Reverse thinking'],
    externalUrl: 'Creative Problem Solver.html'
  },
  {
    id: 'mental_models',
    name: 'Mental Models Library',
    description: '18 mental models across decision making, psychology, and strategy',
    category: 'Thinking',
    icon: 'BookOpen',
    color: '#10b981',
    features: ['18 core models', 'Charlie Munger collection', 'Application guides', 'Quizzes'],
    externalUrl: 'Mental Models Library.html'
  },
  {
    id: 'argument_analyzer',
    name: 'Argument Structure Analyzer',
    description: 'Analyze arguments with fallacy detection and Toulmin model analysis',
    category: 'Thinking',
    icon: 'MessageSquare',
    color: '#6366f1',
    features: ['Fallacy detection', 'Toulmin model', 'Logic mapping', 'Strength scoring'],
    externalUrl: 'Argument Structure Analyzer.html'
  },
  
  // Data Tools
  {
    id: 'ai_data_analysis',
    name: 'AI-Powered Data Analysis',
    description: 'Transform raw data into actionable insights with machine learning algorithms',
    category: 'Data',
    icon: 'BarChart3',
    color: '#14b8a6',
    features: ['Auto-visualization', 'Pattern detection', 'Predictions', 'Export reports'],
    externalUrl: 'AI-Powered Data Analysis.html'
  },
  {
    id: 'data_analysis',
    name: 'Data Analysis Tool',
    description: 'Comprehensive data analysis and visualization for complex datasets',
    category: 'Data',
    icon: 'PieChart',
    color: '#0ea5e9',
    features: ['CSV/JSON import', 'Charts & graphs', 'Statistical analysis', 'Data cleaning'],
    externalUrl: 'Data Analysis Tool.html'
  },
  {
    id: 'ai_data_lab',
    name: 'AI Data Lab',
    description: 'Advanced data science laboratory with ML model building and training',
    category: 'Data',
    icon: 'FlaskConical',
    color: '#a855f7',
    features: ['Model builder', 'Training pipeline', 'Evaluation', 'Deployment'],
    isNew: true,
    externalUrl: 'ai_data_lab.html'
  },
  
  // Analysis Tools
  {
    id: 'multi_perspective',
    name: 'Multi-Perspective Analyzer',
    description: 'Gain comprehensive insights from multiple viewpoints with advanced analysis',
    category: 'Analysis',
    icon: 'Eye',
    color: '#f97316',
    features: ['Stakeholder views', 'Contrarian analysis', 'Temporal perspectives', 'Cultural lenses'],
    externalUrl: 'multi_perspective.html'
  },
  {
    id: 'mpa',
    name: 'MPA Advanced',
    description: 'Multi-perspective analysis with enhanced visualization and reporting',
    category: 'Analysis',
    icon: 'Scan',
    color: '#84cc16',
    features: ['Perspective matrix', 'Conflict detection', 'Synthesis engine', 'Report builder'],
    externalUrl: 'mpa.html'
  },
  
  // Health Tools
  {
    id: 'blueprint_health',
    name: 'Blueprint Health Tool',
    description: 'Comprehensive health tracking and optimization with AI insights',
    category: 'Health',
    icon: 'Heart',
    color: '#ef4444',
    features: ['Health metrics', 'Protocol tracking', 'Biomarkers', 'Recommendations'],
    externalUrl: 'Blueprint Health Tool 🚀.html'
  },
  {
    id: 'health_blueprint',
    name: 'Health Blueprint',
    description: 'Create personalized health and wellness roadmaps using AI insights',
    category: 'Health',
    icon: 'Activity',
    color: '#22c55e',
    features: ['Personalized plans', 'Supplement stack', 'Exercise protocols', 'Sleep optimization'],
    externalUrl: 'Health_Blueprint.html'
  },
  {
    id: 'bp_advance',
    name: 'BP ADVANCE',
    description: 'Advanced business process optimization and strategic planning tool',
    category: 'Health',
    icon: 'TrendingUp',
    color: '#3b82f6',
    features: ['Process mapping', 'Optimization', 'KPI tracking', 'Automation'],
    externalUrl: 'BP ADVANCE.html'
  },
  {
    id: 'bryan_lessons',
    name: "Bryan's Life Lessons",
    description: 'AI-curated insights and lessons from longevity research',
    category: 'Health',
    icon: 'Sparkles',
    color: '#eab308',
    features: ['Life lessons', 'Protocols', 'Research summaries', 'Action items'],
    externalUrl: 'Bryan_Johnson\'s_Life_Lessons.html'
  },
  
  // AI Tools
  {
    id: 'gpt_pro',
    name: 'GPT PRO',
    description: 'Professional-grade GPT-powered assistant for advanced tasks',
    category: 'AI',
    icon: 'Bot',
    color: '#10b981',
    features: ['Local LLM support', 'Conversation history', 'File attachments', 'Image gen'],
    externalUrl: 'GPT_PRO.html'
  },
  {
    id: 'gpt_pro_star',
    name: 'GPT PRO 🌟',
    description: 'Enhanced GPT PRO with advanced features and integrations',
    category: 'AI',
    icon: 'Bot',
    color: '#8b5cf6',
    features: ['Multi-model', 'Plugins', 'Custom agents', 'API access'],
    externalUrl: 'GPT_PRO🌟.html'
  },
  {
    id: 'prompt_lab',
    name: 'Prompt Lab',
    description: 'Design, test, and compare prompts with variables, A/B runs, and scoring',
    category: 'AI',
    icon: 'TestTube',
    color: '#ec4899',
    features: ['Prompt versions', 'A/B testing', 'Variable injection', 'Performance scoring'],
    externalUrl: 'Prompt Lab.html'
  },
  {
    id: 'sci_brain',
    name: 'Sci Brain',
    description: 'Scientific reasoning and research assistant with citation support',
    category: 'AI',
    icon: 'Microscope',
    color: '#06b6d4',
    features: ['Citation management', 'Literature review', 'Hypothesis testing', 'Methodology'],
    isNew: true,
    externalUrl: 'sci brain.html'
  },
  
  // Development Tools
  {
    id: 'protool',
    name: 'Protool',
    description: 'Prototype and test your ideas faster with AI assistance',
    category: 'Development',
    icon: 'Code',
    color: '#6366f1',
    features: ['Rapid prototyping', 'Code generation', 'Testing', 'Deployment'],
    externalUrl: 'Protool.html'
  },
  {
    id: 'offline_ai',
    name: 'Offline AI System',
    description: 'Complete offline AI capabilities with local model support',
    category: 'Development',
    icon: 'WifiOff',
    color: '#64748b',
    features: ['Local models', 'Offline mode', 'Privacy-first', 'No cloud required'],
    isNew: true,
    externalUrl: 'Offline_AI_System.html'
  },
  
  // Productivity Tools
  {
    id: 'time_ownership',
    name: '12 Ways to Own Your Time',
    description: 'Master your schedule and maximize productivity with AI-powered time management',
    category: 'Productivity',
    icon: 'Clock',
    color: '#f59e0b',
    features: ['Time blocking', 'Priority matrix', 'Habit tracking', 'Focus mode'],
    externalUrl: '12 Ways to Own Your Time.html'
  },
  {
    id: 'charlie_munger',
    name: 'Charlie Munger Mental Models',
    description: 'Complete collection of Charlie Munger mental models and wisdom',
    category: 'Productivity',
    icon: 'BrainCircuit',
    color: '#1e40af',
    features: ['Mental models', 'Investing wisdom', 'Decision making', 'Life philosophy'],
    externalUrl: 'charlie_munger_mental.html'
  },
  {
    id: 'munger_mind',
    name: 'MungerMind',
    description: 'Interactive mental model explorer inspired by Charlie Munger',
    category: 'Productivity',
    icon: 'Network',
    color: '#7c3aed',
    features: ['Model explorer', 'Latticework', 'Applications', 'Case studies'],
    externalUrl: 'MungerMind.html'
  },
  
  // Research Tools
  {
    id: 'research_ai',
    name: 'Research AI Dashboard',
    description: 'Comprehensive research assistant with paper analysis and synthesis',
    category: 'Research',
    icon: 'BookMarked',
    color: '#0d9488',
    features: ['Paper analysis', 'Literature synthesis', 'Citation networks', 'Research gaps'],
    isNew: true,
    externalUrl: 'research_ai_dashboard.html'
  },
  {
    id: 'book_knowledge',
    name: 'Book Knowledge Tools',
    description: 'Extract, organize, and apply knowledge from books efficiently',
    category: 'Research',
    icon: 'Library',
    color: '#be123c',
    features: ['Book summaries', 'Key insights', 'Action extraction', 'Knowledge base'],
    externalUrl: 'Book_Knowledge_Tools.html'
  },
  
  // Creative Tools
  {
    id: 'mind_mapper',
    name: 'Mind Mapper Local AI',
    description: 'AI-powered mind mapping with local processing for brainstorming',
    category: 'Creative',
    icon: 'GitBranch',
    color: '#059669',
    features: ['Auto mind maps', 'Idea clustering', 'Relationship mapping', 'Export options'],
    isNew: true,
    externalUrl: 'mind_mapper_local_ai.html'
  },
  {
    id: 'idea_map_pro',
    name: 'Idea Map Pro',
    description: 'Professional idea mapping with advanced visualization and collaboration',
    category: 'Creative',
    icon: 'Map',
    color: '#7c2d12',
    features: ['Infinite canvas', 'Real-time collab', 'Templates', 'Presentations'],
    isNew: true,
    externalUrl: 'idea_map_pro.html'
  },
  {
    id: 'think',
    name: 'Think Visual',
    description: 'Visual thinking and ideation tool with AI enhancement',
    category: 'Creative',
    icon: 'Palette',
    color: '#db2777',
    features: ['Visual canvas', 'AI suggestions', 'Concept mapping', 'Export formats'],
    externalUrl: 'think.html'
  },
  {
    id: 'extraordinary',
    name: 'Extraordinary',
    description: 'Unlock extraordinary thinking and creative problem solving',
    category: 'Creative',
    icon: 'Star',
    color: '#fbbf24',
    features: ['Creative prompts', 'Idea generation', 'Innovation techniques', 'Challenges'],
    externalUrl: 'extraordinary.html'
  },
  {
    id: 'startup_plan',
    name: 'Startup Plan',
    description: 'AI-powered startup planning and business model generation',
    category: 'Creative',
    icon: 'Rocket',
    color: '#dc2626',
    features: ['Business models', 'Pitch decks', 'Market analysis', 'Financial projections'],
    externalUrl: 'startup_plan.html'
  },
  {
    id: 'mentor_ai',
    name: 'Mentor AI',
    description: 'Personal AI mentor for guidance across various domains',
    category: 'Creative',
    icon: 'UserCircle',
    color: '#4f46e5',
    features: ['Domain experts', 'Goal tracking', 'Feedback', 'Learning paths'],
    externalUrl: 'mentor_ai.html'
  },
  {
    id: 'datascience',
    name: 'Data Science Suite',
    description: 'Complete data science toolkit with notebooks and visualization',
    category: 'Data',
    icon: 'Database',
    color: '#0891b2',
    features: ['Jupyter-style notebooks', 'Data pipelines', 'Model registry', 'Experiments'],
    externalUrl: 'datascience.html'
  }
];

export const categories: { id: ToolCategory; name: string; icon: string; color: string }[] = [
  { id: 'Thinking', name: 'Thinking Tools', icon: 'Brain', color: '#8b5cf6' },
  { id: 'Data', name: 'Data Science', icon: 'BarChart3', color: '#14b8a6' },
  { id: 'Analysis', name: 'Analysis', icon: 'Search', color: '#f97316' },
  { id: 'Health', name: 'Health & Wellness', icon: 'Heart', color: '#ef4444' },
  { id: 'AI', name: 'AI Assistants', icon: 'Bot', color: '#10b981' },
  { id: 'Development', name: 'Development', icon: 'Code', color: '#6366f1' },
  { id: 'Productivity', name: 'Productivity', icon: 'Clock', color: '#f59e0b' },
  { id: 'Research', name: 'Research', icon: 'BookMarked', color: '#0d9488' },
  { id: 'Creative', name: 'Creative', icon: 'Lightbulb', color: '#eab308' },
];

export const predefinedWorkflows: Workflow[] = [
  {
    id: 'analysis-to-decision',
    name: 'Analysis → Decision → Action',
    description: 'Analyze data, make informed decisions, and create action plans',
    steps: [
      { id: '1', toolId: 'multi_perspective', action: 'analyze', params: {} },
      { id: '2', toolId: 'decision_framework', action: 'evaluate', params: {} },
      { id: '3', toolId: 'systems_analyzer', action: 'plan', params: {} }
    ],
    createdAt: Date.now()
  },
  {
    id: 'data-to-insights',
    name: 'Data → Insights → Report',
    description: 'Transform raw data into actionable insights and reports',
    steps: [
      { id: '1', toolId: 'ai_data_analysis', action: 'process', params: {} },
      { id: '2', toolId: 'data_analysis', action: 'visualize', params: {} },
      { id: '3', toolId: 'research_ai', action: 'report', params: {} }
    ],
    createdAt: Date.now()
  },
  {
    id: 'problem-to-solution',
    name: 'Problem → Creative → Solution',
    description: 'Identify problems, brainstorm creatively, and develop solutions',
    steps: [
      { id: '1', toolId: 'systems_analyzer', action: 'identify', params: {} },
      { id: '2', toolId: 'creative_solver', action: 'brainstorm', params: {} },
      { id: '3', toolId: 'decision_framework', action: 'select', params: {} }
    ],
    createdAt: Date.now()
  },
  {
    id: 'research-to-knowledge',
    name: 'Research → Knowledge → Application',
    description: 'Research topics, extract knowledge, and apply to projects',
    steps: [
      { id: '1', toolId: 'research_ai', action: 'research', params: {} },
      { id: '2', toolId: 'book_knowledge', action: 'extract', params: {} },
      { id: '3', toolId: 'mental_models', action: 'apply', params: {} }
    ],
    createdAt: Date.now()
  },
  {
    id: 'health-optimization',
    name: 'Health Tracking → Analysis → Optimization',
    description: 'Track health metrics, analyze patterns, and optimize protocols',
    steps: [
      { id: '1', toolId: 'blueprint_health', action: 'track', params: {} },
      { id: '2', toolId: 'health_blueprint', action: 'analyze', params: {} },
      { id: '3', toolId: 'bryan_lessons', action: 'optimize', params: {} }
    ],
    createdAt: Date.now()
  }
];

export const getToolsByCategory = (category: ToolCategory) => 
  tools.filter(tool => tool.category === category);

export const getNewTools = () => 
  tools.filter(tool => tool.isNew);

export const getAdvancedTools = () => 
  tools.filter(tool => tool.isAdvanced);

export const getToolById = (id: string) => 
  tools.find(tool => tool.id === id);
