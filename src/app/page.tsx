import React from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  Terminal, 
  Cpu, 
  Database, 
  Zap, 
  Cloud, 
  CheckCircle2, 
  FileText, 
  MessageSquare,
  Sparkles,
  Layers,
  Search,
  Settings,
  ChevronRight,
  MonitorSmartphone,
  Bot,
  Workflow,
  BarChart3
} from 'lucide-react';
import { personalProfile, projectsData, insightsData } from '@/data/portfolioData';

export default function HomePage() {
  // Grab the first 3 projects for the home page
  const featuredProjects = projectsData.slice(0, 3);
  
  // Grab the first 2 insights for the home page
  const latestInsights = insightsData.slice(0, 2);

  return (
    <div className="w-full">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[calc(100vh-4rem)] sm:min-h-[calc(100vh-5rem)] flex items-center py-12 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            {/* Availability Badge */}
            <div className="inline-flex items-center space-x-2 bg-success-bg border border-success/30 px-3 py-1.5 rounded-full text-xs font-medium text-success animate-pulse">
              <span className="w-2 h-2 rounded-full bg-success"></span>
              <span>Available for remote backend, AI, and automation opportunities</span>
            </div>

            {/* Title & Eyebrow */}
            <div className="space-y-4">
              <p className="text-accent font-mono text-sm tracking-widest uppercase font-semibold">
                Backend Engineering · AI Systems · Cloud Infrastructure
              </p>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
                I build scalable <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-secondary">backend and AI</span> systems.
              </h1>
              <p className="text-base sm:text-lg md:text-xl text-text-muted max-w-xl font-normal leading-relaxed">
                I’m <span className="text-foreground font-semibold">Babar Rasheed</span>, a Python backend and AI engineer with 4+ years of experience building production APIs, real-time applications, automation workflows, RAG systems, data pipelines, and cloud infrastructure for local and international clients.
              </p>
            </div>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/projects"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-medium rounded-lg text-white bg-accent hover:bg-accent-hover transition-colors shadow-md shadow-accent/20 group"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/resume"
                className="inline-flex items-center justify-center px-6 py-3 border border-card-border text-sm font-medium rounded-lg text-foreground hover:bg-card-bg transition-colors"
              >
                <FileText className="w-4 h-4 mr-2 text-accent" />
                <span>Download Technical Resume</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center px-3 py-2 text-sm font-medium text-text-muted hover:text-accent transition-colors font-mono"
              >
                <span>Contact Me</span>
                <span className="text-accent ml-1 group-hover:translate-x-1 transition-transform">-&gt;</span>
              </Link>
            </div>
          </div>

          {/* Right Column: Terminal Panel Visual */}
          <div className="lg:col-span-5 w-full flex justify-center">
            <div className="w-full max-w-md bg-card-bg border border-card-border rounded-xl shadow-2xl overflow-hidden font-mono text-xs text-text-muted">
              {/* Window Controls */}
              <div className="bg-card-border/50 px-4 py-3 flex items-center justify-between border-b border-card-border">
                <div className="flex space-x-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
                </div>
                <span className="text-[10px] text-text-muted select-none">babar@backend-ai-shell</span>
                <Terminal className="w-3.5 h-3.5 text-accent" />
              </div>
              {/* Terminal Screen */}
              <div className="p-5 space-y-3.5 bg-black/40 min-h-[300px]">
                <div>
                  <span className="text-accent">~</span> <span className="text-foreground">cat developer.json</span>
                </div>
                <div className="text-foreground/90 pl-3 leading-relaxed">
                  <span className="text-purple-400">&#123;</span>
                  <div className="pl-4">
                    <span className="text-blue-400">&quot;name&quot;</span>: <span className="text-green-400">&quot;Babar Rasheed&quot;</span>,
                    <br />
                    <span className="text-blue-400">&quot;role&quot;</span>: <span className="text-green-400">&quot;Backend &amp; AI Systems Engineer&quot;</span>,
                    <br />
                    <span className="text-blue-400">&quot;experience&quot;</span>: <span className="text-green-400">&quot;4+ Years&quot;</span>,
                    <br />
                    <span className="text-blue-400">&quot;specialties&quot;</span>: <span className="text-purple-400">[</span>
                    <div className="pl-4">
                      <span className="text-green-400">&quot;FastAPI / Django REST Framework&quot;</span>,
                      <br />
                      <span className="text-green-400">&quot;RAG &amp; Vector Databases&quot;</span>,
                      <br />
                      <span className="text-green-400">&quot;Scalable Microservices&quot;</span>,
                      <br />
                      <span className="text-green-400">&quot;AWS Deployments &amp; Docker&quot;</span>
                    </div>
                    <span className="text-purple-400">]</span>,
                    <br />
                    <span className="text-blue-400">&quot;status&quot;</span>: <span className="text-green-400">&quot;Available for Remote Contracts&quot;</span>
                  </div>
                  <span className="text-purple-400">&#125;</span>
                </div>
                <div className="pt-2">
                  <span className="text-accent">~</span> <span className="text-foreground">python -m engine status</span>
                </div>
                <div className="text-foreground pl-3 space-y-1">
                  <div className="text-green-400 flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                    <span>PostgreSQL database connected (100% active)</span>
                  </div>
                  <div className="text-green-400 flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                    <span>Redis Cache / Celery Workers: Running</span>
                  </div>
                  <div className="text-cyan-400 flex items-center space-x-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse"></span>
                    <span>OryonIQ RAG Ingestion Pipeline: Standby</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 2. TECHNICAL CAPABILITIES SECTION */}
      <section className="py-16 md:py-24 border-t border-card-border bg-card-bg/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Core Engineering Capabilities
            </h2>
            <p className="text-text-muted">
              Design and integration of production-grade systems optimized for speed, scalability, and security.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Capability 1: Backend */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Backend Architectures</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                RESTful APIs and microservices using FastAPI and Django REST Framework. Clean schemas, type-safety, and secure authentication (OAuth/JWT).
              </p>
            </div>

            {/* Capability 2: AI & RAG */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">AI &amp; RAG Systems</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Retrieval-Augmented Generation architectures combining vector embeddings (BGE) and semantic search (HNSW) to drive hallucination-free context.
              </p>
            </div>

            {/* Capability 3: Async & Workers */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Real-Time &amp; Async</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Asynchronous event processing using Celery task workers, Redis message brokers, and low-latency WebSockets for landlord-broker messaging.
              </p>
            </div>

            {/* Capability 4: Databases & Cloud */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <Database className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Cloud &amp; Databases</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                PostgreSQL index optimization, schema design, Docker containerization, and automated multi-tenant deployment setups on AWS (EC2/S3/ECS).
              </p>
            </div>

            {/* Capability 5: React & Full Stack */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <MonitorSmartphone className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">React &amp; Full-Stack</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Building responsive, accessible, and highly optimized user interfaces using React, Next.js App Router, TypeScript, and Tailwind CSS.
              </p>
            </div>

            {/* Capability 6: LLM Integration */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">LLM Integrations</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Integrating OpenAI, Anthropic, and open-source models using LangChain. Advanced prompt engineering and custom agent development.
              </p>
            </div>

            {/* Capability 7: Workflow Automation */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <Workflow className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">n8n &amp; Automation</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Designing complex, multi-step automated workflows using n8n and Zapier to connect APIs, reduce manual tasks, and scale business operations.
              </p>
            </div>

            {/* Capability 8: Data Engineering & Viz */}
            <div className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/40 transition-colors space-y-4">
              <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
                <BarChart3 className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-lg text-foreground">Data Engineering &amp; Viz</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Developing robust ETL pipelines for data ingestion, and building dynamic, insightful data visualizations and dashboards for decision-makers.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ENGINEERING IMPACT / RESULTS */}
      <section className="py-16 bg-accent/[0.02] border-y border-card-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 text-center space-y-1 bg-card-bg/40 border border-card-border/50 rounded-xl">
              <div className="text-3xl md:text-4xl font-mono font-bold text-accent">60%</div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-semibold font-mono">
                API Latency Reduction
              </div>
              <p className="text-xs text-text-muted pt-2 leading-relaxed">
                Achieved on Lookin Marketplace via Redis caching, Celery workers, and query joins optimization.
              </p>
            </div>

            <div className="p-6 text-center space-y-1 bg-card-bg/40 border border-card-border/50 rounded-xl">
              <div className="text-3xl md:text-4xl font-mono font-bold text-accent">4+ Years</div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-semibold font-mono">
                Backend Engineering
              </div>
              <p className="text-xs text-text-muted pt-2 leading-relaxed">
                Developing, debugging, and operating Python, Django, FastAPI, and AWS server-side deployments.
              </p>
            </div>

            <div className="p-6 text-center space-y-1 bg-card-bg/40 border border-card-border/50 rounded-xl">
              <div className="text-3xl md:text-4xl font-mono font-bold text-accent">100%</div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-semibold font-mono">
                RAG Data Traceability
              </div>
              <p className="text-xs text-text-muted pt-2 leading-relaxed">
                Provided on OryonIQ search platform, combining BM25 exact matches and vector HNSW indexes.
              </p>
            </div>

            <div className="p-6 text-center space-y-1 bg-card-bg/40 border border-card-border/50 rounded-xl">
              <div className="text-3xl md:text-4xl font-mono font-bold text-accent">8+ Years</div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-semibold font-mono">
                U.S. Proposal Consulting
              </div>
              <p className="text-xs text-text-muted pt-2 leading-relaxed">
                Supporting SAM.gov, compliance reviews, opportunity analysis, and writing federal RFQ/RFP responses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SELECTED PROJECTS */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
                Featured Production Work
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground mt-1">
                Selected Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center text-sm font-medium text-accent hover:text-accent-hover transition-colors font-mono"
            >
              <span>Explore all projects</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <article
                key={project.slug}
                className="bg-card-bg border border-card-border rounded-xl shadow-sm hover:shadow-md hover:border-accent/30 transition-all flex flex-col h-full"
              >
                <div className="p-6 flex-grow space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono bg-accent-glow text-accent px-2.5 py-1 rounded-full uppercase tracking-wider font-bold">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-mono text-text-muted uppercase font-semibold">
                      {project.status}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground hover:text-accent transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {project.description}
                  </p>
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-mono bg-card-border/50 text-foreground/80 px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 4 && (
                      <span className="text-[9px] font-mono text-text-muted px-1.5 py-0.5">
                        +{project.techStack.length - 4} more
                      </span>
                    )}
                  </div>
                </div>
                {/* Footer details */}
                <div className="px-6 py-4 bg-card-border/10 border-t border-card-border rounded-b-xl flex items-center justify-between">
                  <span className="text-xs text-text-muted font-mono italic">Role: {project.role}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors inline-flex items-center"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. TECHNOLOGY STACK GRID */}
      <section className="py-16 md:py-24 border-t border-card-border bg-card-bg/10 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
              The Engineering Toolkit
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              Core Technologies I Work With
            </h2>
            <p className="text-text-muted">
              Proven stack for building performant services, data scrapers, semantic indexes, and automated pipelines.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {[
              { name: 'Python', cat: 'Language' },
              { name: 'Django / DRF', cat: 'Framework' },
              { name: 'FastAPI', cat: 'Framework' },
              { name: 'PostgreSQL', cat: 'Database' },
              { name: 'Redis', cat: 'Caching/Queue' },
              { name: 'Celery Workers', cat: 'Queue' },
              { name: 'AWS Cloud', cat: 'Infrastructure' },
              { name: 'Docker', cat: 'Container' },
              { name: 'LangChain', cat: 'AI/RAG' },
              { name: 'LangGraph', cat: 'AI Agents' },
              { name: 'WebSockets', cat: 'Real-time' },
              { name: 'GitHub Actions', cat: 'CI/CD' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="bg-card-bg border border-card-border p-4 rounded-xl text-center hover:border-accent/30 hover:scale-[1.02] transition-all space-y-1"
              >
                <div className="font-semibold text-sm text-foreground">{tech.name}</div>
                <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
                  {tech.cat}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. U.S. PUBLIC-SECTOR BD Teaser (20% Balance) */}
      <section className="py-16 md:py-20 border-t border-card-border bg-accent/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-card-bg border border-card-border rounded-2xl p-8 md:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="text-[10px] font-mono bg-purple-500/10 text-purple-600 dark:text-purple-400 px-3 py-1.5 rounded-full uppercase tracking-wider font-bold">
                Secondary Professional Specialization (20%)
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                U.S. Public-Sector Business Development &amp; Proposal Consulting
              </h2>
              <p className="text-sm md:text-base text-text-muted leading-relaxed">
                Beyond software engineering, I hold 8+ years of experience helping small businesses and government suppliers successfully identify, qualify, and capture federal, state, and local government contracts. I combine a technical understanding of engineering requirements with federal solicitation compliance.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-xs font-mono text-text-muted">
                <span className="flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent mr-1.5" />
                  RFP/RFI Response Writing
                </span>
                <span className="flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent mr-1.5" />
                  Compliance Matrices
                </span>
                <span className="flex items-center">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent mr-1.5" />
                  SAM.gov &amp; GSA Schedules
                </span>
              </div>
            </div>
            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <Link
                href="/govcon"
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-lg text-white bg-purple-600 hover:bg-purple-700 transition-colors shadow-md shadow-purple-600/20 group w-full lg:w-auto"
              >
                <span>Explore GovCon Services</span>
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HOW I WORK SECTION */}
      <section className="py-16 md:py-24 border-t border-card-border bg-card-bg/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
              The Engineering Creed
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground">
              My Engineering Approach
            </h2>
            <p className="text-text-muted">
              Writing production software is a discipline. Here is how I approach client projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card-bg border border-card-border p-6 rounded-xl space-y-4">
              <div className="w-8 h-8 rounded bg-accent-glow flex items-center justify-center text-accent text-sm font-bold font-mono">
                01
              </div>
              <h3 className="font-semibold text-lg text-foreground">Design for High Concurrency</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Stateless design allows resources to scale horizontally. I offload heavy database transactions, external calls, or text parsing to asynchronous queues using Redis and Celery, keeping API response times minimal.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border p-6 rounded-xl space-y-4">
              <div className="w-8 h-8 rounded bg-accent-glow flex items-center justify-center text-accent text-sm font-bold font-mono">
                02
              </div>
              <h3 className="font-semibold text-lg text-foreground">Defensive Type-Safe Code</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                Bugs in production are expensive. I write explicit TypeScript on the frontend and utilize strict Pydantic parsing and type definitions on my backend routes. This makes integrations clear and prevents runtime type crashes.
              </p>
            </div>

            <div className="bg-card-bg border border-card-border p-6 rounded-xl space-y-4">
              <div className="w-8 h-8 rounded bg-accent-glow flex items-center justify-center text-accent text-sm font-bold font-mono">
                03
              </div>
              <h3 className="font-semibold text-lg text-foreground">Transparent Communications</h3>
              <p className="text-sm text-text-muted leading-relaxed">
                As a remote consultant, active visibility is critical. I organize projects into clear subtasks, write detailed code pull request documentation, review peers regularly, and communicate progress using asynchronous tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. LATEST TECHNICAL INSIGHTS */}
      <section className="py-16 md:py-24 border-t border-card-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
                Developer Logs &amp; Articles
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-foreground mt-1">
                Latest Insights
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center text-sm font-medium text-accent hover:text-accent-hover transition-colors font-mono"
            >
              <span>View all articles</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {latestInsights.map((article) => (
              <article
                key={article.slug}
                className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/30 hover:shadow-sm transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center space-x-2 text-xs font-mono text-text-muted">
                    <span>{article.publishDate}</span>
                    <span>•</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground hover:text-accent transition-colors">
                    <Link href={`/insights/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm text-text-muted leading-relaxed line-clamp-2">
                    {article.summary}
                  </p>
                </div>
                <div className="pt-4 flex items-center justify-between border-t border-card-border/50">
                  <div className="flex space-x-1.5">
                    {article.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-mono bg-card-border/50 text-foreground/80 px-2 py-0.5 rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/insights/${article.slug}`}
                    className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors flex items-center"
                  >
                    <span>Read Article</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. FINAL CONTACT CTA */}
      <section className="py-16 md:py-24 border-t border-card-border bg-card-bg/25 relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8 relative z-10">
          <div className="w-16 h-16 rounded-full bg-accent-glow flex items-center justify-center text-accent mx-auto">
            <MessageSquare className="w-6 h-6" />
          </div>
          <div className="space-y-3">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Have an Engineering or Consulting Need?
            </h2>
            <p className="text-lg text-text-muted max-w-2xl mx-auto">
              Whether you need to scale a Python API backend, implement a hybrid search RAG flow, automate operational tasks, or seek proposal writing support for a federal contract, let&apos;s talk.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-sm font-semibold rounded-lg text-white bg-accent hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20 group w-full sm:w-auto"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href={`mailto:${personalProfile.email}`}
              className="inline-flex items-center justify-center px-8 py-4 border border-card-border text-sm font-semibold rounded-lg text-foreground hover:bg-card-bg transition-colors w-full sm:w-auto"
            >
              <span>Email Me Directly</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
