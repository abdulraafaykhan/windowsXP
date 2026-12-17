/*
 * All portfolio content lives in this one file.
 *
 * Sources (nothing here is invented):
 *   - Resume (PDF, December 2026)
 *   - github.com/abdulraafaykhan (repo descriptions and READMEs)
 *   - github.com/abdulraafaykhan/portfolio (src/messages/en.json, src/data/index.ts)
 *
 * Where the resume and the older portfolio disagree (dates, location), the resume wins.
 */
window.XP = window.XP || {};

XP.data = {
  profile: {
    name: 'Abdul Raafay Khan',
    firstName: 'Raafay',
    initials: 'ARK',
    role: 'AI Developer',
    location: 'Mumbai, India',
    // Monogram tile. Swap for a photo by replacing assets/avatar.svg (or pointing this at a .jpg).
    avatar: 'assets/avatar.svg',
    // Resume headline
    tagline: 'AI developer working on reliable LLM applications that are grounded, testable and safe to act on.',
    // Previous portfolio (hero.about.title)
    headline: 'AI/ML Engineer, Data Scientist, Agentic Systems and automation enthusiast. Always driven by curiosity. Based in Mumbai, India.',
    // Previous portfolio (hero.about.description)
    bio: 'Passionate about making AI systems that are genuinely useful, not just technically impressive. Focused on agentic pipelines, intelligent automation, and the full-stack work needed to get them in front of real users. My main goal is to close the gap between AI research and working software.'
  },

  links: {
    email: 'khanraafay50@gmail.com',
    github: 'https://github.com/abdulraafaykhan',
    linkedin: 'https://www.linkedin.com/in/abdul-raafay-khan/',
    oldPortfolio: 'https://github.com/abdulraafaykhan/portfolio',
    source: 'https://github.com/abdulraafaykhan/windowsXP'
  },

  experience: [
    {
      id: 'graymatrix',
      company: 'Gray Matrix',
      role: 'AI/ML Intern',
      start: 'Oct 2026',
      end: 'Present',
      current: true,
      points: [
        'Built a RAG chatbot for a banking use case with OCR and web scraping.',
        'Developed a CrewAI multi-agent system with human-in-the-loop approval; evaluated both AI systems.',
        'Coded messages, buttons and list options for a live WhatsApp campaign (Python, FastAPI, MongoDB).',
        'Wrote its scheduler for 14-day follow-ups and created a second campaign within the same project.',
        'Fixed QA-reported bugs up to the client demo, coordinating with the project manager, QA and reporting managers.'
      ],
      tags: ['RAG', 'OCR', 'CrewAI', 'Python', 'FastAPI', 'MongoDB']
    },
    {
      id: 'triage',
      company: 'Triage Solutions Private Limited',
      role: 'Python Developer Intern',
      start: 'Jun 2026',
      end: 'Aug 2026',
      points: [
        'Tested a WhatsApp AI assistant (turf, dining, hotel) for groundedness, hallucinations, accuracy and memory.',
        'Verified end to end that single and multi-item guest requests reached the hotel staff and admin panels.',
        'Recommended fixes for AI behaviour, UI/UX, system bugs and performance.'
      ],
      tags: ['LLM Evaluation', 'QA', 'Python']
    },
    {
      id: 'freelance',
      company: 'Freelance',
      role: 'Data Engineer',
      start: 'Mar 2025',
      end: 'May 2026',
      points: [
        "Designed ETL pipelines from the QuestionPro API to MongoDB, feeding the client's Power BI reporting.",
        'Mapped surveys in four languages (incl. English, German, French) into one flattened English structure.',
        'Processed 1,000+ responses and 40+ questions in under 3 seconds, from extraction to MongoDB.'
      ],
      tags: ['ETL', 'MongoDB', 'Power BI', 'Python']
    },
    {
      id: 'spinnaker',
      company: 'Spinnaker Analytics',
      role: 'Data Science Intern',
      location: 'Mumbai',
      link: 'https://spinnakeranalytics.com/',
      start: 'Jul 2023',
      end: 'Oct 2023',
      // The resume uses a single condensed bullet; the longer list comes from the previous portfolio.
      resumePoints: [
        'Built a salary-forecasting model end to end (20% performance gain) and authored a banking-trends white paper.'
      ],
      points: [
        'Built a machine learning model from scratch to forecast salary trends, owning the pipeline end to end from raw data collection to final predictions.',
        'Improved model performance by 20% through systematic feature engineering and hyperparameter tuning in Python.',
        'Authored a white paper on banking sector trends, combining market research with data-driven analysis of customer acquisition strategies.',
        'Cleaned and analyzed complex datasets with Pandas and scikit-learn, surfacing actionable patterns during exploratory data analysis.'
      ],
      tags: ['Machine Learning', 'Pandas', 'Scikit-learn']
    }
  ],

  education: [
    {
      school: 'University of Mumbai',
      degree: 'M.Sc. Data Science',
      place: 'Mumbai',
      link: 'https://www.mu.ac.in/',
      start: 'Nov 2023',
      end: 'Jul 2025',
      points: [
        'Specialized in machine learning, statistical modeling and natural language processing, with applied work spanning computer vision and transformer-based models.',
        'Developed production-minded habits around reproducible Python workflows, honest evaluation and rigorous model comparison.'
      ]
    },
    {
      school: 'Rizvi College of Science, Arts & Commerce',
      degree: 'B.Sc. Information Technology',
      place: 'Mumbai',
      start: 'Jul 2020',
      end: 'May 2023',
      points: [
        'Undergraduate foundation across programming, databases, networking and systems design.',
        'Pivoted toward data science in the final year and began a parallel analytics diploma to build applied machine learning skills.'
      ]
    },
    {
      school: 'Boston Institute of Analytics',
      degree: 'Diploma in Data Science & Business Analytics',
      start: 'Mar 2023',
      end: 'Nov 2025',
      points: [
        'Practitioner program covering supervised learning, exploratory data analysis and business-focused analytics.',
        'Applied statistical modeling and dashboarding with Tableau and Power BI to real business case studies.'
      ]
    }
  ],

  skills: [
    { group: 'Languages & Tools', items: ['Python', 'SQL', 'TypeScript', 'R', 'LaTeX', 'FastAPI', 'React', 'REST APIs', 'Git', 'Docker', 'uv'] },
    { group: 'AI & ML', items: ['LangGraph', 'CrewAI', 'Agentic RAG', 'Multi-Agent Systems', 'LLM Evaluation', 'Supervised ML', 'YOLOv8'] },
    { group: 'NLP & Vision', items: ['Hugging Face Transformers', 'OpenCV', 'EasyOCR', 'RapidOCR', 'NLTK', 'spaCy', 'PyTorch'] },
    { group: 'Data', items: ['ETL', 'MongoDB', 'Azure AI (OpenAI, Search, Video Indexer)', 'Pandas', 'NumPy', 'Scikit-learn', 'Tableau', 'Power BI'] }
  ],

  certifications: [
    { name: 'Diploma in Data Science & Business Analytics', issuer: 'Boston Institute of Analytics' },
    { name: 'OCI AI Foundations Associate 2025', issuer: 'Oracle' },
    { name: 'Data Analysis & Visualization', issuer: 'Udemy' }
  ],

  projects: [
    {
      id: 'mulescope',
      group: 'featured',
      title: 'MuleScope',
      subtitle: 'AML Money-Mule Alert Investigation Platform',
      color: '#b3261e',
      initials: 'MS',
      stack: ['Python', 'LangGraph', 'FastAPI', 'MongoDB', 'Groq LLMs', 'React', 'TypeScript'],
      summary: 'An AML investigation workspace for money-mule alerts: AI agents investigate and write evidence-cited reports, deterministic rules score and decide, and an analyst approves. Built with LangGraph, FastAPI, MongoDB and React on synthetic Indian banking data.',
      points: [
        'Built a 14-step LangGraph workflow with 4 AI agents that investigates alerts and drafts cited reports.',
        'Kept risk decisions in deterministic code with human-in-the-loop approval and a hash-chained audit log.',
        'Matched expected outcomes in 40/40 synthetic scenarios (rule-based mode), closing no planted mule.'
      ],
      design: [
        ['Code decides', 'Metrics, the risk score and the recommended outcome are deterministic code driven by configuration.'],
        ['AI investigates and writes', 'Agents read the profile and transactions, draft the report and review it. Every sentence must cite an evidence item.'],
        ['A person approves', 'The investigation pauses before anything happens. Only the analyst can change the outcome.'],
        ['Nothing is hidden', 'Every step, decision and action goes to a hash-chained audit log, and every AI call is recorded.']
      ],
      note: 'All data in this project is synthetic.',
      onResume: true,
      repo: 'https://github.com/abdulraafaykhan/mulescope'
    },
    {
      id: 'harbourline',
      group: 'featured',
      title: 'Harbourline',
      subtitle: 'Agentic RAG Banking Assistant',
      color: '#0b6e8a',
      initials: 'HL',
      stack: ['Python', 'CrewAI', 'FastAPI', 'MongoDB Atlas Vector Search', 'RapidOCR', 'Gemini', 'Groq', 'React'],
      summary: 'A banking assistant that provides document Q&A, exact rate lookup, session-owned uploads, in-chat demo OTP authentication, balances and statements, and confirmed cheque book and debit card requests.',
      points: [
        'Built hybrid vector and keyword retrieval, reaching 96.7% top-5 hit rate on 30 test questions.',
        'Designed an OCR and vision-LLM pipeline that flags unreadable or mismatched values for review.',
        'Secured account actions with OTP sessions and data masking; added an observability dashboard.'
      ],
      note: 'Demo identities and records are synthetic.',
      onResume: true,
      repo: 'https://github.com/abdulraafaykhan/bank-chatbot'
    },
    {
      id: 'brand-guardian',
      group: 'featured',
      title: 'Brand Guardian',
      subtitle: 'Automated Compliance AI Agent',
      color: '#5b2a9e',
      initials: 'BG',
      stack: ['Python', 'LangGraph', 'Azure OpenAI (GPT-4o)', 'Azure AI Search (RAG)', 'Azure Video Indexer', 'FastAPI', 'Git', 'uv'],
      summary: 'Paste a YouTube link, get a brand compliance report back. Brand Guardian pulls the speech and on-screen text from an ad with Azure Video Indexer, finds the relevant rules in your guideline PDFs, and has GPT-4o flag anything that breaks them, like misleading claims.',
      points: [
        'Architected a multi-modal AI orchestration pipeline using LangGraph to automate the compliance auditing of video advertisements, reducing manual review time by over 80%.',
        'Implemented Retrieval-Augmented Generation (RAG) by integrating Azure AI Search to perform vector-based retrieval of brand guidelines from complex PDF documentation.',
        'Engineered a video intelligence layer using Azure Video Indexer to extract high-fidelity transcripts and OCR data, enabling deep semantic analysis of visual and auditory content.',
        'Developed state-aware AI agents to evaluate video content against brand safety rules, utilizing GPT-4o for high-accuracy violation detection and automated reporting.',
        'Optimized dependency management and environment isolation using uv, ensuring a scalable and reproducible deployment architecture.'
      ],
      onResume: true,
      repo: 'https://github.com/abdulraafaykhan/Compliance_QA_Pipeline'
    },
    {
      id: 'llm-gateway',
      group: 'featured',
      title: 'LLM Gateway',
      subtitle: 'Routing and observability for LLM calls',
      color: '#1b7f3b',
      initials: 'GW',
      stack: ['Python', 'FastAPI', 'Groq', 'Google Gemini', 'SQLite'],
      summary: 'A FastAPI gateway between your app and its AI models (Groq and Google Gemini). It records the cost, speed and outcome of every request, routes each question to a small or big model, and falls back when a model fails.',
      points: [
        'Every call, including failures and cut-off answers, is saved as one row in SQLite with tokens, latency and cost.',
        'Stats report request counts, error rate, tokens, cost and latency at p50, p95 and p99, overall and per model.',
        'Rule-based routing between a small and a big model, with one retry on the big model when the first one fails.',
        'Fake mode and load tests simulate realistic delays, failures and traffic spikes.',
        'Includes eval and load-test tools, offline router replay, and pages for chat, observability and experiments.'
      ],
      repo: 'https://github.com/abdulraafaykhan/llm-gateway-observability'
    },
    {
      id: 'hr-rag',
      group: 'more',
      title: 'HR Assistant RAG',
      subtitle: 'Grounded Q&A over HR documents',
      color: '#c25e00',
      initials: 'HR',
      stack: ['Python', 'RAG', 'Jupyter'],
      summary: 'Retrieval-augmented assistant that answers questions from a corpus of HR documents, keeping every response grounded in the source policy text.',
      repo: 'https://github.com/abdulraafaykhan/hr-assistant-rag'
    },
    {
      id: 'screener',
      group: 'more',
      title: 'PGAGI AI Screening System',
      subtitle: 'Candidate screening monorepo',
      color: '#3b5bdb',
      initials: 'AI',
      stack: ['Python', 'AI'],
      summary: 'Candidate screening system built as a monorepo with separate backend and frontend applications, automating the first pass of applicant evaluation.',
      repo: 'https://github.com/abdulraafaykhan/candidate-screener'
    },
    {
      id: 'license-plate',
      group: 'more',
      title: 'Real-Time License Plate Recognition',
      subtitle: 'YOLOv8 + EasyOCR on live video',
      color: '#2b2b2b',
      initials: 'LP',
      stack: ['Python', 'YOLOv8', 'EasyOCR', 'OpenCV', 'PyTorch', 'NumPy'],
      summary: 'Real-time automatic license plate recognition over live video feeds. YOLOv8 detects plates frame by frame and EasyOCR reads the characters, with OpenCV handling the video pipeline.',
      repo: 'https://github.com/abdulraafaykhan/Smart-License-Plate-Detector'
    },
    {
      id: 'sentiment',
      group: 'more',
      title: 'RoBERTa vs VADER',
      subtitle: 'Comparative sentiment modeling',
      color: '#d6336c',
      initials: 'NL',
      stack: ['Python', 'Hugging Face', 'NLTK', 'Pandas', 'Scikit-learn'],
      summary: 'Benchmarks a fine-tuned RoBERTa transformer against the VADER lexicon model on Amazon product reviews, measuring where rule-based sentiment breaks down and where transformers earn their cost.',
      repo: 'https://github.com/abdulraafaykhan/RoBERTa-VADER-Sentiment'
    },
    {
      id: 'readmission',
      group: 'more',
      title: 'Diabetic Patient Readmission Prediction',
      subtitle: 'Classification study',
      color: '#0c8599',
      initials: 'DR',
      stack: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter'],
      summary: 'End-to-end classification study that predicts hospital readmission risk for diabetic patients, from data cleaning through model comparison and evaluation.',
      repo: 'https://github.com/abdulraafaykhan/Diabetic-Patients-Readmission-Prediction'
    },
    {
      id: 'salary',
      group: 'more',
      title: 'Salary Trend Prediction',
      subtitle: 'Regression model',
      color: '#5c940d',
      initials: 'SP',
      stack: ['Python', 'Scikit-learn', 'Pandas', 'Jupyter'],
      summary: 'Regression model that forecasts salary trends from market data, with the pipeline owned end to end: collection, cleaning, feature engineering and prediction.',
      repo: 'https://github.com/abdulraafaykhan/Salary-Prediction'
    }
  ],

  projectGroups: [
    { id: 'featured', title: 'Featured projects' },
    { id: 'more', title: 'More projects on GitHub' }
  ]
};
