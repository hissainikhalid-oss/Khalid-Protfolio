
// ======================================================
// PROFILE
// ======================================================

export const profile = {
  name: 'Syed Mohammed Khalid Hussaini',
  shortName: 'Khalid Hussaini',
  role: 'AI/ML Engineer | Data Analyst | Python Developer',
  tagline:
    'I build intelligent systems that turn data into useful, real-world applications.',

  location: 'Karnataka, India',
  education: 'B.E. in Computer Science & Engineering',
  cgpa: '7.30/10',

  email: 'hissainikhalid@gmail.com',
  photo: 'profile.jpg',

  resume: '', // Add /resume.pdf to public and set this to '/resume.pdf'.

  github: 'https://github.com/hissainikhalid-oss',
  linkedin:
    'https://www.linkedin.com/in/syed-mohammed-khalid-hissaini-a99777391/',
};


// ======================================================
// SKILLS
// ======================================================

export const skills = [
  {
    group: 'Programming',
    values: [
      'Python',
      'SQL',
      'JavaScript',
      'HTML',
      'CSS',
    ],
  },
  {
    group: 'AI & Machine Learning',
    values: [
      'scikit-learn',
      'Random Forest',
      'XGBoost',
      'LightGBM',
      'Feature Engineering',
      'Model Evaluation',
      'LLMs',
    ],
  },
  {
    group: 'Backend & Applications',
    values: [
      'Django',
      'Django REST Framework',
      'FastAPI',
      'REST APIs',
      'PostgreSQL',
      'SQLite',
    ],
  },
  {
    group: 'Tools & Workflow',
    values: [
      'Git',
      'GitHub',
      'Ollama',
      'Render',
      'Pandas',
      'NumPy',
    ],
  },
];


// ======================================================
// PROJECTS
// ======================================================

export const projects = [
  {
    id: 'fraudshield',
    video: '/projects/fraudshield-ai.mp4',
    number: '01',
    name: 'FraudShield AI',
    label: 'FINTECH / MACHINE LEARNING',

    image: '/projects/fraudshield-cover.png',
    tone: 'purple',
    status: 'Deployed',

    description:
      'An explainable fraud-detection web application with risk analysis, predictions, historical records and AI-assisted explanations.',

    long:
      'A full-stack financial fraud detection system built around transaction classification. It uses a trained Random Forest classifier and exposes predictions through a Django interface, alongside risk visualizations and AI-generated explanations.',

    challenge:
      'Spot potentially fraudulent transactions while making predictions understandable to an end user.',

    contribution:
      'Model tuning, Django integration, inference flow, explanatory UI, dashboard and deployment.',

    stack: [
      'Python',
      'Django',
      'scikit-learn',
      'Random Forest',
      'Groq',
      'Charting',
    ],

    features: [
      'Transaction-level fraud predictions',
      'Risk visualizations and prediction history',
      'AI-assisted explanations',
      'Admin history and deployed interface',
    ],

    metrics: [
      {
        label: 'Test F1',
        value: '0.8409',
      },
      {
        label: 'Model',
        value: 'Random Forest',
      },
    ],

    github: 'https://github.com/hissainikhalid-oss/FraudShield',
    demo: 'https://fraudshield-aid3.onrender.com/',
  },

  {
    id: 'ai-code',
    video: '/projects/cloud-ai-code-studio.mp4',
    number: '02',
    name: 'Cloud AI Code Studio',
    label: 'GENERATIVE AI / FULL STACK',

    image: '',
    tone: 'blue',
    status: 'Built',

    description:
      'An AI-assisted environment for generating, explaining and executing code with response history.',

    long:
      'A capstone project combining a Django API, an Ollama-powered coding model, a Python code executor and a saved execution history. It supports code generation and debugging-style feedback.',

    challenge:
      'Connect generation and execution within a single user-facing workflow while communicating errors clearly.',

    contribution:
      'Backend architecture, Python executor, REST endpoints, testing and frontend workflow design.',

    stack: [
      'Python',
      'Django',
      'DRF',
      'Ollama',
      'PostgreSQL',
      'REST API',
    ],

    features: [
      'Prompt-to-code generation',
      'Code execution and error output',
      'AI explanations and chat',
      'Historical request tracking',
    ],

    metrics: [
      {
        label: 'LLM',
        value: 'Qwen 2.5 Coder',
      },
      {
        label: 'API',
        value: 'Django REST',
      },
    ],

    github: 'https://github.com/hissainikhalid-oss/cloud-ai-code-execution-',
    demo: 'https://cloud-ai-code-execution-frontend.onrender.com/',
  },

  {
    id: 'edupredict',
    video: '/projects/edupredict-ai.mp4',
    number: '03',
    name: 'EduPredict AI',
    label: 'EDTECH / PREDICTIVE AI',

    image: '',
    tone: 'cyan',
    status: 'Deployed',

    description:
      'A student performance predictor with pass/fail classification, expected marks, grade and intuitive risk visualizations.',

    long:
      'A hackathon project which uses student-related features to estimate academic outcomes and display the results using accessible dashboard components.',

    challenge:
      'Translate academic indicators into a transparent, approachable student-facing prediction tool.',

    contribution:
      'Model integration, inputs, result visualization and deployment.',

    stack: [
      'Python',
      'Random Forest',
      'Machine Learning',
      'Web UI',
    ],

    features: [
      'Pass/fail prediction',
      'Estimated marks and grade',
      'Performance gauges and risk charts',
      'Interactive student inputs',
    ],

    metrics: [
      {
        label: 'Type',
        value: 'Hackathon',
      },
      {
        label: 'Model',
        value: 'Random Forest',
      },
    ],

    github: 'https://github.com/hissainikhalid-oss/student_prediction',
    demo: 'https://student-prediction-5y3w.onrender.com/',
  },

  {
    id: 'supply-chain',
    video: '/projects/supply-chain-risk-predictor.mp4',
    number: '04',
    name: 'Supply Chain Risk Predictor',
    label: 'LOGISTICS / APPLIED ML',

    image: '',
    tone: 'orange',
    status: 'Deployed',

    description:
      'A data-driven system exploring supply-chain delays, operational risk and prediction pipelines.',

    long:
      'An internship team project using logistics and warehouse data for predictive insights, with an optimization engine and backend dashboard as collaborating workstreams.',

    challenge:
      'Analyze logistics factors such as inventory, shipping, supplier reliability and weather to anticipate operational risk.',

    contribution:
      'Team lead for ML and integration; preprocessing, XGBoost/LightGBM pipeline, PR integration and final testing.',

    stack: [
      'Python',
      'Pandas',
      'XGBoost',
      'LightGBM',
      'GitHub',
    ],

    features: [
      'Logistics data preprocessing',
      'Feature engineering',
      'Delay and risk modeling',
      'Multi-member workflow integration',
    ],

    metrics: [
      {
        label: 'Dataset',
        value: '113,098 rows',
      },
      {
        label: 'Role',
        value: 'ML Team Lead',
      },
    ],

    github: 'https://github.com/hissainikhalid-oss/axlero-data-analyst-team48',
    demo: 'https://supplyprescript-v2u9.onrender.com/',
  },

  {
    id: 'churn',
    video: '/projects/customer-churn-predictor.mp4',
    number: '05',
    name: 'Customer Churn Predictor',
    label: 'BUSINESS ANALYTICS / ML',

    image: '',
    tone: 'pink',
    status: 'Deployed',

    description:
      'Predicts customer churn using a classification model presented through a deployed web interface.',

    long:
      'A supervised-learning baseline that predicts customer churn and connects a classification model to a web application.',

    challenge:
      'Make business retention risk accessible as a simple prediction workflow.',

    contribution:
      'Data preparation, baseline modeling and app deployment.',

    stack: [
      'Python',
      'Logistic Regression',
      'scikit-learn',
      'Web App',
    ],

    features: [
      'Churn prediction',
      'Structured input form',
      'Classification inference',
      'Deployed application',
    ],

    metrics: [
      {
        label: 'Model',
        value: 'Logistic Regression',
      },
      {
        label: 'Type',
        value: 'Classification',
      },
    ],

    github: 'https://github.com/hissainikhalid-oss/customer-churn-project',
    demo: 'https://customer-churn-project-59zk.onrender.com/',
  },

  {
    id: 'metricmind',
    video: '/projects/metricmind.mp4',
    number: '06',
    name: 'MetricMind',
    label: 'BUSINESS INTELLIGENCE / SEMANTIC BI',

    image: '',
    tone: 'cyan',
    status: 'Deployed',

    description:
      'A governed Semantic BI Engine that turns natural-language business questions into transparent, metric-driven analytics.',

    long:
      'MetricMind is a business intelligence platform built around a governed semantic layer. It resolves natural-language questions into approved business metrics and dimensions, executes queries, and presents results through interactive dashboards with query transparency and audit metadata.',

    challenge:
      'Make business analytics more accessible while maintaining consistent metric definitions, controlled queries and traceability.',

    contribution:
      'Developed the semantic layer, rule-based intent and metric resolution, query execution workflow, FastAPI backend, dashboard integration and audit logging.',

    stack: [
      'Python',
      'FastAPI',
      'SQLite',
      'SQLAlchemy',
      'Pandas',
      'JavaScript',
      'Chart.js',
    ],

    features: [
      'Natural-language Ask MetricMind interface',
      'Governed metrics and semantic definitions',
      'Executive KPI dashboard',
      'Regional analytics',
      'Root-cause margin analysis',
      'Query transparency and audit log',
    ],

    metrics: [
      {
        label: 'Query resolution',
        value: 'Rule-based',
      },
      {
        label: 'Architecture',
        value: 'Semantic BI',
      },
    ],

    github: 'https://github.com/hissainikhalid-oss/MetricMind',
    demo: 'https://metricmind-1-22km.onrender.com/',
  },
];


// ======================================================
// EXPERIENCE
// ======================================================

export const experiences = [
  {
    role: 'Data Analyst Intern',
    company: 'Axlero Solutions',
    period: 'Jul – Oct 2026',
    type: 'Remote Internship',

    details:
      'Worked on a supply chain analytics project; led the ML and integration workstream, coordinating modeling with optimization and dashboard development.',
  },

  {
    role: 'AI/ML Engineering Intern',
    company: 'ERA Foundation / COMED KARES Innovation Hub',
    period: 'Feb – May 2026',
    type: 'AI/ML Internship',

    details:
      'Worked on an end-to-end financial fraud detection pipeline involving data preprocessing, feature selection, class imbalance handling, model evaluation and Groq API integration with LLaMA 3.1 for AI-assisted explanations.',
  },
];


// ======================================================
// CERTIFICATES
// ======================================================

export const certificates = [
  {
    id: 'degree-be-cse',
    title: 'B.E. in Computer Science & Engineering',
    issuer: 'K.C.T. Engineering College',
    date: '2026',
    category: 'Education',
    credential: '',
    file: '',
  },

  {
    id: 'axlero-internship',
    title: 'Data Analyst Internship',
    issuer: 'Axlero Solutions',
    date: '2026',
    category: 'Internship',
    credential: '',
    file: '',
  },

  {
    id: 'era-aiml-internship',
    title: 'AI/ML Engineering Internship',
    issuer: 'ERA Foundation / COMED KARES Innovation Hub',
    date: '2026',
    category: 'Internship',
    credential: '',
    file: '',
  },

  {
    id: 'sql-101',
    title: 'SQL and Relational Databases 101',
    issuer: 'Cognitive Class',
    date: 'June 2026',
    category: 'Data & SQL',
    credential: '',
    file: '',
  },

  {
    id: 'forage',
    title: 'Data Labeling Job Simulation',
    issuer: 'Forage',
    date: 'June 2026',
    category: 'AI & Data',
    credential: '',
    file: '',
  },
];


// ======================================================
// COURSES
// ======================================================

export const courses = [
  // Add confirmed completed courses here.
  // Do not list planned courses as completed.
];


// ======================================================
// ACHIEVEMENTS
// ======================================================

export const achievements = [
  {
    title: 'B.E. Computer Science & Engineering',
    meta: 'Completed in 2026',
    description:
      'Undergraduate engineering degree with a CGPA of 7.3.',
  },

  {
    title: 'Machine Learning Project Leadership',
    meta: 'Axlero Solutions • 2026',
    description:
      'Led ML and integration responsibilities in a collaborative internship project.',
  },
];
