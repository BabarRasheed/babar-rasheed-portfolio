export interface SEOConfig {
  siteName: string;
  domain: string;
  defaultTitle: string;
  titleTemplate: string;
  defaultDescription: string;
  socialImage: string;
  authorName: string;
  contactEmail: string;
  socialLinks: {
    github: string;
    linkedin: string;
  };
  enableAnalytics: boolean;
}

export interface Profile {
  name: string;
  primaryTitle: string;
  secondaryTitle: string;
  location: string;
  workPreference: string;
  email: string;
  github: string;
  linkedin: string;
  backendExperienceYears: string;
  govconExperienceYears: string;
  aboutSnippet: string;
  aboutFull: string;
  engineeringApproach: string[];
  technicalLeadership: string[];
  internationalCollaboration: string;
  education: {
    degree: string;
    field: string;
    institution: string;
  };
  resumePdfBackend: string;
  resumePdfGovcon: string;
}

export interface SkillCategory {
  categoryName: string;
  skills: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  role: string;
  category: 'Backend' | 'AI & RAG' | 'Automation' | 'Data Engineering' | 'Cloud' | 'Real-Time Systems';
  techStack: string[];
  keyResult: string;
  status: 'Production' | 'In Development' | 'Portfolio Lab';
  businessProblem: string;
  responsibilities: string[];
  systemArchitecture: string;
  technicalImplementation: string[];
  challenges: string;
  solutions: string;
  resultsDetail: string;
  lessonsLearned: string;
  githubLink?: string;
  liveLink?: string;
}

export interface Service {
  id: string;
  title: string;
  problemSolved: string;
  deliverables: string[];
  technologies: string[];
  customEngagement?: string;
  engagementType: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  technologies?: string[];
  isHighlight?: boolean;
}

export interface Article {
  slug: string;
  title: string;
  summary: string;
  content: string; // Markdown format content
  publishDate: string;
  readingTime: string;
  category: string;
  tags: string[];
  isDraft: boolean;
}

export const seoConfig: SEOConfig = {
  siteName: "Babar Rasheed | Backend & AI Engineer",
  domain: "https://babarrasheed-portfolio.vercel.app", // Temporary Vercel URL, editable by user
  defaultTitle: "Babar Rasheed - Backend & AI Engineer",
  titleTemplate: "%s | Babar Rasheed",
  defaultDescription: "Portfolio of Babar Rasheed, a backend & AI engineer specializing in Python, Django, FastAPI, cloud infrastructure (AWS/Docker), RAG, and AI automation systems.",
  socialImage: "/images/og-image.png",
  authorName: "Babar Rasheed",
  contactEmail: "babar.gsa@gmail.com",
  socialLinks: {
    github: "https://github.com/BabarRasheed", // EDITABLE PLACEHOLDER
    linkedin: "https://www.linkedin.com/in/babarrasheed/", // EDITABLE PLACEHOLDER
  },
  enableAnalytics: true, // Set to false to disable Vercel analytics
};

export const personalProfile: Profile = {
  name: "Babar Rasheed",
  primaryTitle: "Backend & AI Engineer",
  secondaryTitle: "U.S. Public-Sector Business Development & Proposal Consultant",
  location: "Pakistan",
  workPreference: "Remote and International",
  email: "babar.gsa@gmail.com", // EDITABLE
  github: "https://github.com/BabarRasheed", // EDITABLE
  linkedin: "https://www.linkedin.com/in/babarrasheed/", // EDITABLE
  backendExperienceYears: "4+",
  govconExperienceYears: "8+",
  aboutSnippet: "I am a backend and AI engineer with 4+ years of experience designing, developing, deploying, and maintaining scalable production systems. I specialize in Python, Django, FastAPI, RAG systems, databases, automation, and AWS.",
  aboutFull: "I hold a Bachelor of Science in Computer Science and bring 4+ years of dedicated software engineering experience, specializing in Python-based ecosystems. Over my career, I have designed and engineered secure REST APIs, WebSocket-driven real-time applications, workflow automations, RAG (Retrieval-Augmented Generation) architectures, data ingestion pipelines, and resilient cloud infrastructure for local and international clients. I pride myself on translating complex business requirements into clean, scalable technical solutions, working effectively across all phases of the software life cycle—from system design to automated deployment, troubleshooting, and code mentoring. In addition, I hold a separate secondary expertise of 8+ years supporting U.S. government contracting, helping small and medium-sized firms navigate SAM.gov, proposal compliance, and RFP/RFI responses.",
  engineeringApproach: [
    "Design for Scale: Prioritizing stateless backends, efficient database access, caching layers, and decoupled worker queues (Celery/Redis).",
    "Type Safety & Performance: Leveraging TypeScript on the frontend and Pydantic/FastAPI type verification on the backend to minimize runtime bugs.",
    "Observability & Reliability: Building systems with automated health monitoring, unit tests, and production logging.",
    "Automation-First: Scripting manual processes to optimize development pipelines and deploy repeatable containerized configurations."
  ],
  technicalLeadership: [
    "Conducting rigorous code reviews to enforce style, security compliance, and query efficiency.",
    "Mentoring junior developers and helping resolve complex production incidents.",
    "Creating clear architectural diagrams and developer documentation to align cross-functional teams."
  ],
  internationalCollaboration: "I have worked with international software agencies and startup clients across multiple timezones. I am comfortable with async communications, Agile sprints, and maintaining transparent progress tracking via Jira, Slack, and GitHub.",
  education: {
    degree: "Bachelor of Science",
    field: "Computer Science",
    institution: "Recognized University in Pakistan", // EDITABLE
  },
  resumePdfBackend: "/resumes/Babar-Rasheed-Backend-AI-Engineer-Placeholder.txt", // EDITABLE
  resumePdfGovcon: "/resumes/Babar-Rasheed-Government-Contracting-Placeholder.txt", // EDITABLE
};

export const skillsData: SkillCategory[] = [
  {
    categoryName: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL (PostgreSQL, MySQL)"]
  },
  {
    categoryName: "Backend Frameworks",
    skills: ["Django", "Django REST Framework (DRF)", "FastAPI", "Flask"]
  },
  {
    categoryName: "AI, RAG & Automation",
    skills: [
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "LangGraph",
      "LangSmith",
      "LLM Integrations (OpenAI, AWS Bedrock)",
      "Semantic Embeddings & Vector Search",
      "Hybrid Search (Lexical + Vector)",
      "AI Workflow Agents"
    ]
  },
  {
    categoryName: "Backend Architecture",
    skills: [
      "RESTful API Design",
      "WebSockets (Real-time Messaging)",
      "Microservices Architecture",
      "Background Workers (Celery, Redis queues)",
      "Authentication & Security (OAuth, JWT)",
      "Third-Party API Integrations",
      "System Design & Multi-Tenant Databases"
    ]
  },
  {
    categoryName: "Databases & Data",
    skills: [
      "PostgreSQL",
      "MySQL",
      "Redis Caching",
      "Database Schema Design",
      "SQL Query Optimization",
      "ETL Data Pipelines",
      "Search Indexing (BM25, Vector Indexes)"
    ]
  },
  {
    categoryName: "Cloud & Deployment",
    skills: [
      "AWS (EC2, ECS, S3, RDS, ALB)",
      "Docker Containerization",
      "Kubernetes (Basic cluster deployments)",
      "Nginx Server configuration",
      "CI/CD (GitHub Actions)",
      "Platform Hostings (Railway, Render, Vercel)"
    ]
  },
  {
    categoryName: "Quality & Collaboration",
    skills: [
      "Unit & Integration Testing (pytest)",
      "Code Refactoring & Technical Debt reduction",
      "Production Database Migrations",
      "Detailed Technical Documentation",
      "Agile & Scrum Methodologies",
      "Team Mentoring & Pair Programming"
    ]
  }
];

export const projectsData: Project[] = [
  {
    slug: "karaydaar",
    title: "Karaydaar.com — Scalable Property Rental Platform",
    description: "A production property-rental platform supporting residential and commercial listings, user subscriptions, real-time communication, analytics, payment workflows, and web/mobile clients.",
    role: "Lead Backend Developer",
    category: "Backend",
    techStack: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Celery", "WebSockets", "FCM", "AWS", "Docker", "Nginx"],
    keyResult: "Architected a scalable multitenant property backend supporting secure payments, real-time broker messaging, and instant mobile push alerts.",
    status: "Production",
    businessProblem: "The client needed a highly available and secure real estate portal that could handle active listing creation, subscription tiers with restricted quotas, and high volumes of real-time landlord-tenant chats without degradation under load.",
    responsibilities: [
      "Designed and maintained the core database structure and REST APIs using Django and Django REST Framework.",
      "Implemented real-time messaging between landlords and tenants using WebSockets and Redis channel layers.",
      "Configured Firebase Cloud Messaging (FCM) for push notifications across web and mobile clients.",
      "Coded the listing subscription logic, handling microtransactions and listing-quota rules.",
      "Built a custom analytics engine to track leads, click-through rates, views, and broker responses.",
      "Optimized slow-running PostgreSQL queries and introduced Redis query caching."
    ],
    systemArchitecture: "A decoupled architecture where a Django API server connects to PostgreSQL for transactions and Redis/Celery for handling email queues and WebSocket message exchanges, containerized with Docker and fronted by Nginx on AWS ECS.",
    technicalImplementation: [
      "Implemented JWT-based authentication for secure cross-platform API calls.",
      "Created a robust background billing worker via Celery that processes subscription expiries daily.",
      "Developed a custom PostgreSQL schema optimized with indexing on geographic coordinate columns and listing dates."
    ],
    challenges: "WebSocket connections would intermittently drop under high concurrent traffic, locking Redis memory.",
    solutions: "Configured proper Redis connection pools, scaled WebSocket handlers behind an AWS Application Load Balancer with sticky sessions, and set up automatic heartbeat pings on the clients.",
    resultsDetail: "Successfully launched the production platform with stable low-latency landlord-tenant chats, zero data loss in transaction processing, and optimized API response times.",
    lessonsLearned: "Handling stateful WebSocket connections alongside stateless HTTP requires strict load balancer configurations and isolated worker pools."
  },
  {
    slug: "lookin-marketplace",
    title: "Lookin Marketplace — Real-Time Marketplace Backend",
    description: "A FastAPI-based marketplace backend supporting listings, buyer-seller interactions, real-time chat, location-based functionality, background processing, and media delivery.",
    role: "Backend & Performance Engineer",
    category: "Real-Time Systems",
    techStack: ["Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "WebSockets", "AWS", "Docker"],
    keyResult: "Reduced selected API response times by approximately 60% through background processing, caching, and query optimization.",
    status: "Production",
    businessProblem: "The marketplace backend was suffering from high latency during search queries and listing details retrieval due to unoptimized database lookups and blocking image-processing tasks.",
    responsibilities: [
      "Developed high-performance REST endpoints and WebSockets for real-time customer negotiations.",
      "Offloaded media processing and location computations to background Celery workers.",
      "Integrated AWS S3 for secure file uploads and CloudFront for content delivery optimization.",
      "Debugged database deadlocks and introduced Redis-based temporary locks."
    ],
    systemArchitecture: "FastAPI asynchronous endpoints communicating with PostgreSQL using SQLAlchemy. A Celery queue processes heavy jobs, and Redis acts as both a cache and broker.",
    technicalImplementation: [
      "Wrote async database calls with SQLAlchemy and databases libraries to leverage FastAPI's concurrency.",
      "Integrated Redis cache decorator to store static listing details, expiring them on listing edits.",
      "Configured S3 presigned URLs to handle direct client uploads, reducing server bandwidth usage."
    ],
    challenges: "Slow response times (exceeding 800ms) on product search queries due to heavy media payload serialization and location calculations.",
    solutions: "Migrated image resize calculations to Celery workers, optimized database query joins, and indexed coordinates. Implemented caching on search terms.",
    resultsDetail: "Drastically improved user experience, reducing average response times by 60% (from ~800ms down to ~300ms) under concurrent simulation.",
    lessonsLearned: "Asynchronous frameworks only shine if the database driver and all third-party network calls are fully non-blocking, otherwise they bottleneck easily."
  },
  {
    slug: "oryoniq-rag",
    title: "OryonIQ — Hybrid Search and RAG Intelligence Platform",
    description: "A scalable search and question-answering platform combining lexical search, semantic embeddings, approximate nearest-neighbor retrieval, reranking, and LLM-generated responses.",
    role: "AI & Search Architect",
    category: "AI & RAG",
    techStack: ["Python", "FastAPI", "BM25", "BGE Embeddings", "HNSW Search", "LLMs (AWS Bedrock)", "S3", "EC2", "PostgreSQL", "Docker"],
    keyResult: "Designed a hybrid (lexical + semantic) retrieval engine with cross-encoder reranking that feeds precise context to LLMs, reducing AI hallucinations.",
    status: "Production",
    businessProblem: "The client needed a tool to search through millions of technical documents and yield highly accurate responses based only on approved context, avoiding generic LLM hallucinated answers.",
    responsibilities: [
      "Built the hybrid search index combining traditional BM25 lexical search with vector embeddings.",
      "Configured HNSW indexing for fast semantic vector searches (Approximate Nearest Neighbors).",
      "Implemented a fusion layer and Cross-Encoder reranking model to score search results.",
      "Designed the retrieval loop (RAG) using FastAPI and AWS Bedrock (Claude models).",
      "Created scheduled data ingestion pipelines to index new documents from Amazon S3."
    ],
    systemArchitecture: "Documents uploaded to S3 trigger an ingestion worker that chunks text, generates embeddings, and updates the local search indices. FastAPI serves queries, querying Bedrock for final generation.",
    technicalImplementation: [
      "Used LangChain and local tokenizers to construct optimized context windows.",
      "Deployed local sentence-transformers models inside Docker containers to compute semantic embeddings efficiently.",
      "Set up memory caching for recurring queries to bypass LLM generation costs entirely."
    ],
    challenges: "Semantic search alone was failing to match specific exact part numbers, whereas keyword search was failing to match contextual questions.",
    solutions: "Built a hybrid search pipeline that queries both BM25 and HNSW, combines results using Reciprocal Rank Fusion (RRF), and then applies a Cross-Encoder reranker.",
    resultsDetail: "Delivered highly accurate, sourced answers with zero reported system hallucinations, reducing documentation lookup times for support agents.",
    lessonsLearned: "RAG performance is heavily dependent on chunking strategy and metadata filtering. Pure semantic search is rarely enough for corporate data with codes or product IDs."
  },
  {
    slug: "ecommerce-referral",
    title: "E-Commerce and Automated Referral System",
    description: "A backend system for product management, inventory, secure payments, customer referrals, and automated reward distribution.",
    role: "Backend Developer",
    category: "Backend",
    techStack: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "Celery", "Stripe", "REST APIs"],
    keyResult: "Designed and built a secure, audit-compliant referral validation and commission payouts system.",
    status: "Production",
    businessProblem: "The system needed to automate user referral verification, calculate multi-tier rewards, prevent self-referral fraud, and integrate with Stripe for checkout.",
    responsibilities: [
      "Developed APIs for product search, shopping carts, and inventory updates.",
      "Created the referral logic tracking parent-child signup loops and payout distributions.",
      "Integrated Stripe checkout and webhook listeners to process transactions and trigger reward fulfillment.",
      "Implemented Redis rate-limiters on checkout endpoints to prevent billing spam."
    ],
    systemArchitecture: "Monolithic Django application with Celery workers processing Stripe payment webhooks, database state changes, and automated email receipts.",
    technicalImplementation: [
      "Utilized database transactions (`transaction.atomic`) to guarantee referral bonuses are only credited when the Stripe webhook reports a successful charge.",
      "Implemented idempotency keys on payment operations to avoid double-charging users during network retry storms."
    ],
    challenges: "Webhook delays and duplicate notifications from Stripe occasionally causing duplicate referral bonuses to be created.",
    solutions: "Introduced a database idempotency log that tracks Stripe event IDs. If an event ID was already processed, the webhook handler returns success immediately.",
    resultsDetail: "Successfully handled referral bonuses with 100% financial accuracy, preventing double-credits and processing over thousands of payments.",
    lessonsLearned: "Webhooks must always be treated as untrusted and potentially duplicated. Designing operations to be idempotent is critical in financial workflows."
  },
  {
    slug: "healthcare-crm",
    title: "Healthcare and CRM Backend Systems",
    description: "Secure backend modules and APIs supporting healthcare and customer-relationship workflows.",
    role: "Backend Engineer",
    category: "Data Engineering",
    techStack: ["Python", "Django", "DRF", "PostgreSQL", "Redis", "OAuth", "REST APIs"],
    keyResult: "Built secure CRM and patient communication modules utilizing JWT/OAuth authentication patterns under strict privacy boundaries.",
    status: "Production",
    businessProblem: "The client required an administrative CRM to manage practitioner schedules, automate follow-ups, and log patient communications while keeping access restricted and audited.",
    responsibilities: [
      "Programmed secure Django/DRF modules for patient registration and follow-up reminders.",
      "Configured robust role-based access control (RBAC) via custom permissions and OAuth scopes.",
      "Engineered data models in PostgreSQL for audit logs to track who viewed or edited any record.",
      "Developed external integrations with SMS and calendar APIs for automated scheduling."
    ],
    systemArchitecture: "Secure multi-tenant REST API with database-level isolation per organization, caching schedules using Redis to speed up daily planner lookups.",
    technicalImplementation: [
      "Wrote custom Django middleware to enforce strict tenant scoping on all querysets.",
      "Implemented field-level encryption for sensitive database columns using cryptography libraries."
    ],
    challenges: "Ensuring patient record lookups are fast while running database-level row checks and audit logging on every single access request.",
    solutions: "Optimized database indices and loaded active user permissions directly into Redis cache session store, reducing DB permission checks to O(1).",
    resultsDetail: "Launched the CRM securely, providing administrators with a reliable tool for scheduling and tracking follow-ups with a clean, responsive interface.",
    lessonsLearned: "When designing data models for fields requiring strict audit histories, soft deletes and immutable log tables are essential."
  },
  {
    slug: "ai-automation-lab",
    title: "AI Workflow and Research Automation",
    description: "An AI-assisted workflow that collects information, performs structured analysis, uses retrieval and LLM reasoning, and produces traceable outputs with human review.",
    role: "Developer & Creator",
    category: "Automation",
    techStack: ["Python", "FastAPI", "LangChain", "LangGraph", "LangSmith", "RAG", "PostgreSQL", "Redis", "Docker"],
    keyResult: "Designed a multi-agent orchestration pipeline using LangGraph to conduct automated web research and document analysis.",
    status: "Portfolio Lab",
    businessProblem: "A research project investigating how to automate web-scraping, semantic search, and summary compilation into structured briefs while maintaining citation traceability.",
    responsibilities: [
      "Designed the state-graph flow using LangGraph, linking scraper agents with synthesis agents.",
      "Integrated LangSmith to debug agent trajectories, evaluate prompts, and track latency.",
      "Built a FastAPI dashboard backend to monitor ongoing research tasks and accept human feedback edits."
    ],
    systemArchitecture: "An event-driven state machine where agents trigger as nodes, updating a shared state containing retrieved documents, syntheses, and review logs.",
    technicalImplementation: [
      "Configured LangGraph state serialization to allow resuming runs from checkpoints.",
      "Used Pydantic models for structured agent outputs (tool calls, citation structures)."
    ],
    challenges: "LLM agents would get stuck in infinite research loops, continuously querying similar search phrases without summarizing.",
    solutions: "Introduced a supervisor agent node that limits maximum research steps and checks for semantic overlap in searches, forcing synthesis if a threshold is hit.",
    resultsDetail: "Created a functional pipeline that generates research reports with verifiable inline citations in markdown format, complete with a review interface.",
    lessonsLearned: "Autonomous agents require hard constraints, structured schemas, and comprehensive tracing (e.g. LangSmith) to be reliable enough for practical business tasks."
  }
];

export const servicesData: Service[] = [
  {
    id: "python-backend",
    title: "Python Backend Development",
    problemSolved: "Legacy, unmaintainable, or slow server-side systems that slow down feature development and crash under moderate loads.",
    deliverables: [
      "Custom, modular Python server code following Clean Architecture guidelines",
      "High-coverage pytest suites ensuring core calculations remain robust",
      "Stateless logic structures designed to scale horizontally across servers"
    ],
    technologies: ["Python", "Unit Testing", "pytest", "System Design"],
    engagementType: "Contract / Project-Based / Remote Full-time"
  },
  {
    id: "django-drf",
    title: "Django & Django REST Framework (DRF)",
    problemSolved: "The need to build highly secure, transactional databases, and admin management panels in short development timelines.",
    deliverables: [
      "Secure, relational database schemas mapped through Django ORM",
      "Fine-grained REST APIs with built-in pagination and search filtering",
      "Instrumented Django Admin consoles for operational content managers",
      "Robust data migrations tracking schema changes accurately"
    ],
    technologies: ["Python", "Django", "Django REST Framework", "PostgreSQL", "MySQL"],
    engagementType: "Project-Based / Contract Consulting"
  },
  {
    id: "fastapi-microservices",
    title: "FastAPI Services & Microservices",
    problemSolved: "High-concurrency, asynchronous API needs that choke traditional synchronous WSGI thread setups.",
    deliverables: [
      "Asynchronous endpoints utilizing SQLAlchemy or SQLModel drivers",
      "Type-safe payload serialization powered by Pydantic models",
      "Self-documenting OpenAPI/Swagger endpoints generated live",
      "Decoupled microservice layers communicating via JSON payloads"
    ],
    technologies: ["Python", "FastAPI", "Pydantic", "SQLAlchemy", "Uvicorn"],
    engagementType: "Contract / Architecture Design"
  },
  {
    id: "rest-api-integrations",
    title: "REST API Design & Third-Party Integrations",
    problemSolved: "Integrating complex external payment gateways, mapping notifications, or synchronizing CRM modules with your core app.",
    deliverables: [
      "Secure payment processing checkouts and webhook handlers (Stripe)",
      "Push notification systems (Firebase Cloud Messaging) and WebSockets",
      "Robust rate-limiting, OAuth2 authorizations, and JWT credentials"
    ],
    technologies: ["REST APIs", "Stripe API", "FCM", "JWT", "OAuth"],
    engagementType: "Project-Based Integration"
  },
  {
    id: "rag-ai-workflows",
    title: "RAG Systems & AI-Agent Workflows",
    problemSolved: "Off-the-shelf LLMs hallucinating facts, leaking context, or lacking access to your internal documentation logs.",
    deliverables: [
      "Custom RAG retrieval flows (embeddings, fusion, and Cross-Encoder reranking)",
      "Multi-agent state machines and loops designed through LangGraph",
      "Agent telemetry, prompt validation, and cost tracking with LangSmith"
    ],
    technologies: ["LangChain", "LangGraph", "LangSmith", "Vector Search", "AWS Bedrock"],
    engagementType: "AI Consulting / Prototype to Production"
  },
  {
    id: "process-automation",
    title: "Business Process Automation",
    problemSolved: "Manual, error-prone data scraping, report collection, or CSV parsing workflows that waste operations bandwidth.",
    deliverables: [
      "Distributed task queues and cron workers powered by Celery & Redis",
      "Robust data extraction scripts targeting public portals or text PDFs",
      "Automated PDF or Excel report builders delivered direct to email/Slack"
    ],
    technologies: ["Python", "Celery", "Redis", "BeautifulSoup", "ETL"],
    engagementType: "Freelance / Workflow Optimization"
  },
  {
    id: "data-pipelines-search",
    title: "Data Pipelines & Search Systems",
    problemSolved: "Generic database queries failing to handle full-text semantic searches or slow data loading scripts.",
    deliverables: [
      "Hybrid search configurations merging BM25 keywords and Vector HNSW indices",
      "Custom ETL pipelines ingesting data from AWS S3 buckets periodically",
      "Optimized search reranking pipelines generating hyper-focused matches"
    ],
    technologies: ["Python", "FastAPI", "BM25", "HNSW", "Vector Search", "ETL"],
    engagementType: "Database & Search Optimization"
  },
  {
    id: "aws-docker-deployment",
    title: "AWS & Docker Deployment",
    problemSolved: "Configuration drifts where code runs locally but fails or suffers from memory leaks in production environments.",
    deliverables: [
      "Multi-stage Docker configurations packaging clean production runtimes",
      "Provisioning of AWS infrastructure (EC2, RDS database, S3 buckets, ALB)",
      "Automated CI/CD pipelines deploying container assets via GitHub Actions"
    ],
    technologies: ["AWS", "Docker", "Nginx", "GitHub Actions", "Vercel", "Railway"],
    engagementType: "DevOps Setup / Infrastructure Support"
  },
  {
    id: "backend-performance",
    title: "Backend Performance Optimization",
    problemSolved: "Slow page loads, high database CPU utilization, and expensive, redundant server calculation costs.",
    deliverables: [
      "ORM query refactoring (select_related, prefetch_related, database indices)",
      "Key-value cache layers using Redis to store static catalog structures",
      "Profilers diagnosing database lockups or serialization bottlenecks"
    ],
    technologies: ["Python", "PostgreSQL", "MySQL", "Redis", "Database Tuning"],
    engagementType: "Audit & Tuning / Performance Consulting"
  },
  {
    id: "debugging-modernization",
    title: "Production Debugging & Modernization",
    problemSolved: "Undocumented code bases generating random production crashes and missing telemetry logs.",
    deliverables: [
      "Isolating system memory leaks, thread locks, and database deadlocks",
      "Refactoring legacy monolith configurations into clean, separated packages",
      "Instrumenting tracing logs and system health endpoints for monitoring"
    ],
    technologies: ["Python", "Debugging Tools", "System Profilers", "Refactoring"],
    engagementType: "Emergency Support / Modernization Sprint"
  },
  {
    id: "tech-architecture",
    title: "Technical Architecture & Consulting",
    problemSolved: "Underspecified requirements causing development teams to rewrite core systems multiple times.",
    deliverables: [
      "Detailed system block diagrams detailing data flow and boundaries",
      "Technical risk assessments and framework comparison audits",
      "Detailed engineering implementation guides for development squads"
    ],
    technologies: ["System Design", "Technical Writing", "AWS Architecture"],
    engagementType: "Consulting / Advisory Sessions"
  },
  {
    id: "code-review-leadership",
    title: "Code Review & Engineering Leadership",
    problemSolved: "Inconsistent code quality, lack of test coverages, and junior developer stagnation.",
    deliverables: [
      "Conducting secure, rigorous code reviews to enforce software standards",
      "Pair-programming sessions to debug complex issues and share methods",
      "Mentoring engineers to build architectural awareness and pytest coverage"
    ],
    technologies: ["Agile Sprints", "Code Quality", "pytest", "Git Workflows"],
    engagementType: "Mentorship / Team Leadership Support"
  }
];

export const experienceData: {
  softwareEngineering: ExperienceItem[];
  governmentContracting: ExperienceItem[];
} = {
  softwareEngineering: [
    {
      id: "se-1",
      role: "Backend & AI Engineer",
      company: "Contract / Independent Consultancy",
      location: "Remote / International",
      period: "2022 - Present",
      description: [
        "Architect and implement production-ready Python backend services using Django, DRF, and FastAPI for international clients.",
        "Design, build, and deploy hybrid search index models and RAG architectures (OryonIQ) that combine semantic vectors with BM25 lexical searches, feeding context to AWS Bedrock models to produce hallucination-free outputs.",
        "Build WebSockets and message queue layers (Celery, Redis) to handle real-time landlord-tenant chat systems, notifications, and scheduled background task processing.",
        "Perform extensive SQL query tuning, indexing, and Redis caching implementations, reducing targeted API response times by up to 60%.",
        "Deploy and monitor containerized microservices on AWS ECS, EC2, and S3 using Docker and Nginx configurations, ensuring high availability and secure data access.",
        "Maintain clean code standards, writing thorough pytest units, conducting peer reviews, and writing complete developer manuals."
      ],
      technologies: ["Python", "Django", "DRF", "FastAPI", "PostgreSQL", "Redis", "Celery", "AWS", "Docker", "RAG", "LangChain"],
      isHighlight: true
    },
    {
      id: "se-2",
      role: "Software Engineer (Backend)",
      company: "Software Development & Tech Agencies",
      location: "Pakistan",
      period: "2020 - 2022",
      description: [
        "Developed scalable API backends for e-commerce, real estate, and CRM systems using Django, Flask, and PostgreSQL.",
        "Integrated payment gateways (Stripe), email providers, SMS platforms, and Firebase Cloud Messaging for cross-platform apps.",
        "Collaborated closely with frontend React/React Native, mobile, QA, and project management teams in agile sprints.",
        "Drafted database schema upgrades and handled complex data migrations while preserving historical CRM logs.",
        "Troubleshot live production issues, resource memory leaks, and third-party webhook dropouts."
      ],
      technologies: ["Python", "Django", "Flask", "PostgreSQL", "MySQL", "Redis", "REST APIs", "Git", "Docker"]
    }
  ],
  governmentContracting: [
    {
      id: "gc-1",
      role: "U.S. Public-Sector Business Development & Proposal Consultant",
      company: "Independent Government Contracting Consulting",
      location: "Remote",
      period: "2018 - Present",
      description: [
        "Support small-to-medium businesses in opportunity identification, lead research, and bid/no-bid analysis across federal, state, and local portals.",
        "Review complex federal solicitations (RFPs, RFQs, RFIs) to build detailed compliance matrices and proposal structures.",
        "Write and manage clear, compliant proposal sections, covering technical solutions, management approaches, and corporate experience.",
        "Provide SAM.gov registration guidance, SBA certification research (HUBZone, 8a, WOSB), and GSA Multiple Award Schedule (MAS) catalog modifications.",
        "Coordinate vendor outreach, price comparison, distributor quotes, and post-submission clarification letters.",
        "Act as a bridge between technical team capabilities and government requirement lists to ensure seamless proposal alignment."
      ],
      isHighlight: true
    }
  ]
};

export const insightsData: Article[] = [
  {
    slug: "designing-scalable-apis-django-rest-framework",
    title: "Designing Scalable APIs with Django REST Framework",
    summary: "A practical guide to structuring Django REST Framework applications for high traffic, covering pagination, select_related, prefetch_related, and caching.",
    publishDate: "August 12, 2026",
    readingTime: "6 min read",
    category: "Backend",
    tags: ["Python", "Django", "DRF", "API Design", "Performance"],
    isDraft: false,
    content: `
High-traffic backend development is about minimizing unnecessary database operations, limiting serialization overhead, and designing clean endpoints. When using **Django REST Framework (DRF)**, it is easy to write code that works locally but grinds to a halt in production.

Here are the critical practices I apply to build production-ready, low-latency DRF backends:

## 1. Eliminate the N+1 Query Problem
By default, Django's ORM loads foreign keys lazily. In DRF, when serializing a list of records with related fields, this triggers a database lookup for *every single item* (N+1 queries).

**Solution**: Always use \`select_related\` for single foreign key relations (SQL JOINs) and \`prefetch_related\` for many-to-many or reverse foreign relations (multiple optimized SQL queries).

\`\`\`python
# Bad: Triggers queries for each user profile during serialization
queryset = Order.objects.all()

# Good: Joins the user table in a single database query
queryset = Order.objects.select_related('user').all()
\`\`\`

## 2. Serialize Only What You Need
DRF Serializers are powerful but can be CPU-heavy due to reflection.
* Avoid nesting deep serializers. If you only need a related model's ID, serialize it as a primary key (\`PrimaryKeyRelatedField\`).
* Use \`QuerySet.values()\` or \`values_list()\` for read-only endpoints that don't need full ORM model instantiation.

## 3. Implement Redis-Backed Caching
For heavy endpoints with data that updates infrequently (such as catalog items or configuration maps), cache responses at the view level using Redis.

\`\`\`python
from django.utils.decorators import method_decorator
from django.views.decorators.cache import cache_page

class ProductCatalogView(APIView):
    @method_decorator(cache_page(60 * 15)) # Cache for 15 minutes
    def get(self, request):
        # Heavy query logic here
        ...
\`\`\`

## 4. Leverage Pagination from Day One
Never return un-paginated lists of resources. Implement cursor pagination (\`CursorPagination\`) for large datasets or real-time lists, as it is significantly faster than offset-based pagination on deep tables.
    `
  },
  {
    slug: "django-vs-fastapi-selecting-right-backend",
    title: "Django versus FastAPI: Selecting the Right Backend Framework",
    summary: "An objective comparison of Django and FastAPI. Learn when to choose Django's 'batteries-included' model versus FastAPI's lightweight, asynchronous performance.",
    publishDate: "July 24, 2026",
    readingTime: "5 min read",
    category: "Backend",
    tags: ["Python", "Django", "FastAPI", "System Design"],
    isDraft: false,
    content: `
When starting a new Python backend, the two most common choices today are **Django** (alongside Django REST Framework) and **FastAPI**. Having built production platforms with both, I've realized the choice isn't about which is \"better,\" but which matches your project's architectural constraints.

## Django: The Batteries-Included Monolith
Django excels when you need structure, safety, and rapid development of administrative-heavy systems.

### Strengths
* **Built-in Admin Panel**: Unmatched for internal data management.
* **Mature ORM & Migrations**: Safe, robust database migrations out of the box.
* **Security Defaults**: Automatic protection against CSRF, SQL Injection, and XSS.
* **Unified Ecosystem**: Auth, forms, and validation are all pre-integrated.

### Best For
Complex business logic, multi-tenant B2B portals, content management, and platforms that require rapid admin instrumentation.

---

## FastAPI: The Lightweight, Asynchronous Speedster
FastAPI is built on ASGI (rather than WSGI), utilizing Python's modern \`asyncio\` and Pydantic for high-concurrency workloads.

### Strengths
* **Extreme Performance**: Low latency, comparable to Go or Node.js.
* **Automatic OpenAPI Docs**: Live Swagger endpoints are generated from type hints.
* **First-Class Async**: Native support for WebSockets, background tasks, and long-polling.
* **Micro-Dependencies**: Lightweight footprint; pick your own ORM (SQLAlchemy, SQLModel) and migrations library (Alembic).

### Best For
Microservices, high-performance RAG and search query APIs, streaming data, and applications centered around machine learning or LLM pipelines.
    `
  },
  {
    slug: "building-hybrid-search-bm25-vector-embeddings",
    title: "Building Hybrid Search with BM25 and Vector Embeddings",
    summary: "How to combine lexical keyword matching with semantic vector retrieval to build a production search pipeline that offers the best of both worlds.",
    publishDate: "June 15, 2026",
    readingTime: "8 min read",
    category: "AI & RAG",
    tags: ["AI", "Search", "RAG", "Embeddings", "FastAPI"],
    isDraft: false,
    content: `
In search and Retrieval-Augmented Generation (RAG) systems, semantic search (vector search) is often hailed as the ultimate solution. However, in production, semantic search alone often fails on exact queries like part numbers, product models, or specific brand names.

To solve this, we implement **Hybrid Search**, combining **lexical search (BM25)** and **semantic search (vector embeddings)**, followed by **reranking**.

## The Architecture of Hybrid Search

\`\`\`
               [ User Search Query ]
                         │
         ┌───────────────┴───────────────┐
         ▼                               ▼
  [ Lexical Search ]             [ Semantic Search ]
   - Algorithm: BM25              - Model: BGE-Embeddings
   - Matches exact keywords       - Matches meaning & intent
         │                               │
         └───────────────┬───────────────┘
                         ▼
             [ Reciprocal Rank Fusion ]
              - Merges ranking scores
                         │
                         ▼
             [ Cross-Encoder Reranker ]
              - Re-evaluates exact context
                         │
                         ▼
            [ Highly Relevant Context ]
\`\`\`

## Step 1: Lexical Search (BM25)
BM25 ranks documents based on term frequency and inverse document frequency. It ensures that if a user searches for *\"DRF-1025-V2\"*, the document containing that exact serial string is found immediately, even if the embedding model doesn't understand the \"context\" of that specific model code.

## Step 2: Semantic Search (HNSW Indexing)
Using an embedding model (like \`bge-large-en\`), we represent chunks as high-dimensional vectors. We store these vectors in an index configured with **HNSW (Hierarchical Navigable Small World)** for sub-millisecond similarity lookups. This captures queries where the user searches for concept-level phrases (e.g., *\"How do I speed up database calls?\"* matching documents about *select_related*).

## Step 3: Reciprocal Rank Fusion (RRF)
To combine the two different scoring metrics (BM25 scores vs cosine similarity), we use **RRF**. It assigns a new score based on the rank position in both retrieval lists:

$$RRF\\_Score(d) = \\sum_{m \\in M} \\frac{1}{k + r_m(d)}$$

Where $r_m(d)$ is the rank of document $d$ in retrieval system $m$, and $k$ is a constant (typically $60$).

## Step 4: Cross-Encoder Reranking
Finally, we pass the top 15-20 fusion results through a Cross-Encoder reranker (such as MS MARCO). The Cross-Encoder compares the query and document chunk simultaneously, outputting a precise score representing how well the text answers the query. We select the top 3-5 results as the final context window for the LLM.
    `
  }
];
