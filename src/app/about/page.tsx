import React from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Code2, 
  Award, 
  Globe2, 
  ChevronRight, 
  ArrowRight, 
  Terminal, 
  Building2,
  BookmarkCheck
} from 'lucide-react';
import { personalProfile } from '@/data/portfolioData';

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      
      {/* 1. HEADER / INTRODUCTION */}
      <section className="space-y-4 max-w-4xl">
        <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
          About Babar Rasheed
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Engineering scalable systems with business clarity.
        </h1>
        <p className="text-lg text-text-muted leading-relaxed font-normal">
          I am a backend developer and AI integration specialist with a formal computer science background, dedicated to designing performant services and automated solutions.
        </p>
      </section>

      {/* 2. BIOGRAPHY GRID */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Extensive Bio */}
        <div className="lg:col-span-8 space-y-6">
          <h2 className="text-xl font-bold text-foreground font-mono flex items-center space-x-2">
            <span className="text-accent">&gt;</span>
            <span>Professional Profile</span>
          </h2>
          <div className="space-y-4 text-sm sm:text-base text-text-muted leading-relaxed">
            <p>
              I hold a <span className="text-foreground font-semibold">Bachelor of Science in Computer Science</span> and have spent the last <span className="text-foreground font-semibold">{personalProfile.backendExperienceYears} years</span> engineering backend services, real-time message layers, and cloud infrastructure. My work bridges the gap between raw database capability, modern AI algorithms, and deployment stability.
            </p>
            <p>
              My backend engineering experience is heavily centered around the <span className="text-foreground font-semibold">Python ecosystem</span>, writing high-performance REST APIs and real-time engines using <span className="text-foreground font-semibold">Django, Django REST Framework, FastAPI, and Flask</span>. I specialize in offloading heavy transactions to background workers (Celery/Redis) and optimizing relational databases (PostgreSQL/MySQL) through index analysis and query tuning.
            </p>
            <p>
              With the rise of large language models, I have focused on building <span className="text-foreground font-semibold">Retrieval-Augmented Generation (RAG) platforms</span>. I design hybrid search architectures that combine traditional keyword indexes (BM25) with semantic embeddings (BGE) and vector search (HNSW) to supply context to model APIs (AWS Bedrock, OpenAI).
            </p>
            <p>
              I also hold a separate, secondary expertise of <span className="text-foreground font-semibold">{personalProfile.govconExperienceYears} years</span> supporting U.S. federal, state, and local government contracting. This includes opportunity evaluation, RFP solicitation review, compliance matrices development, and proposal writing.
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-card-border">
            <div className="space-y-1">
              <div className="text-2xl font-bold text-foreground font-mono">BS CS</div>
              <div className="text-xs text-text-muted">Education Degree</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-foreground font-mono">{personalProfile.backendExperienceYears} Experience</div>
              <div className="text-xs text-text-muted">Backend Engineering</div>
            </div>
            <div className="space-y-1">
              <div className="text-2xl font-bold text-foreground font-mono">{personalProfile.govconExperienceYears} Experience</div>
              <div className="text-xs text-text-muted">U.S. Govt Contracting</div>
            </div>
          </div>
        </div>

        {/* Right Column: Code/Summary Sidebar card */}
        <div className="lg:col-span-4 bg-card-bg border border-card-border p-6 rounded-xl space-y-6">
          <h3 className="font-bold text-lg text-foreground font-mono flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-accent" />
            <span>Developer Card</span>
          </h3>
          <ul className="space-y-3.5 text-xs font-mono">
            <li className="flex justify-between border-b border-card-border/50 pb-2">
              <span className="text-text-muted">Location:</span>
              <span className="text-foreground font-semibold">{personalProfile.location}</span>
            </li>
            <li className="flex justify-between border-b border-card-border/50 pb-2">
              <span className="text-text-muted">Availability:</span>
              <span className="text-foreground font-semibold">{personalProfile.workPreference}</span>
            </li>
            <li className="flex justify-between border-b border-card-border/50 pb-2">
              <span className="text-text-muted">Core Language:</span>
              <span className="text-foreground font-semibold">Python (Advanced)</span>
            </li>
            <li className="flex justify-between border-b border-card-border/50 pb-2">
              <span className="text-text-muted">Cloud Setup:</span>
              <span className="text-foreground font-semibold">AWS / Docker / Nginx</span>
            </li>
            <li className="flex justify-between pb-1">
              <span className="text-text-muted">Email:</span>
              <a href={`mailto:${personalProfile.email}`} className="text-accent hover:underline">
                {personalProfile.email}
              </a>
            </li>
          </ul>
          <Link
            href="/resume"
            className="w-full inline-flex items-center justify-center px-4 py-2.5 border border-transparent text-sm font-semibold rounded-lg text-white bg-accent hover:bg-accent-hover transition-colors text-center"
          >
            <span>Resume Options</span>
            <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </section>

      {/* 3. APPROACH & SPECIFIC SECTIONS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        
        {/* Core Specialization */}
        <div className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
            <Code2 className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground">What I Specialize In</h3>
          <ul className="space-y-2.5 text-sm text-text-muted">
            <li className="flex items-start">
              <ChevronRight className="w-4 h-4 text-accent mr-1.5 mt-1 shrink-0" />
              <span>Developing secure, structured REST APIs and microservice schemas.</span>
            </li>
            <li className="flex items-start">
              <ChevronRight className="w-4 h-4 text-accent mr-1.5 mt-1 shrink-0" />
              <span>Building real-time broker messaging and alerts via WebSockets.</span>
            </li>
            <li className="flex items-start">
              <ChevronRight className="w-4 h-4 text-accent mr-1.5 mt-1 shrink-0" />
              <span>Designing RAG search pipelines (embeddings, hybrid retrieval, and LLMs).</span>
            </li>
            <li className="flex items-start">
              <ChevronRight className="w-4 h-4 text-accent mr-1.5 mt-1 shrink-0" />
              <span>Deploying containerized service files onto AWS configurations.</span>
            </li>
          </ul>
        </div>

        {/* Engineering Approach */}
        <div className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground">My Engineering Approach</h3>
          <ul className="space-y-2.5 text-sm text-text-muted">
            {personalProfile.engineeringApproach.map((approach, index) => (
              <li key={index} className="flex items-start">
                <ChevronRight className="w-4 h-4 text-accent mr-1.5 mt-1 shrink-0" />
                <span>{approach}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Leadership & Mentorship */}
        <div className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
            <Terminal className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground">Technical Leadership</h3>
          <ul className="space-y-2.5 text-sm text-text-muted">
            {personalProfile.technicalLeadership.map((leader, index) => (
              <li key={index} className="flex items-start">
                <ChevronRight className="w-4 h-4 text-accent mr-1.5 mt-1 shrink-0" />
                <span>{leader}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* International Collaboration */}
        <div className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-xl space-y-4">
          <div className="w-10 h-10 rounded-lg bg-accent-glow flex items-center justify-center text-accent">
            <Globe2 className="w-5 h-5" />
          </div>
          <h3 className="text-xl font-bold text-foreground">International Collaboration</h3>
          <p className="text-sm text-text-muted leading-relaxed">
            {personalProfile.internationalCollaboration}
          </p>
          <div className="text-xs text-accent font-mono uppercase tracking-wider font-semibold">
            Status: Fully Remote &amp; Global Availability
          </div>
        </div>
      </section>

      {/* 4. SECONDARY SPECIALIZATION FOCUS */}
      <section className="bg-accent/[0.02] border border-card-border rounded-xl p-8 space-y-6">
        <div className="flex items-center space-x-3">
          <Building2 className="w-6 h-6 text-accent" />
          <h3 className="text-2xl font-bold text-foreground">
            Secondary Specialization: U.S. Government Contracting
          </h3>
        </div>
        <p className="text-sm sm:text-base text-text-muted leading-relaxed">
          I provide structured, analytical business development and proposal support for contractors aiming to secure federal, state, and local procurement awards. Drawing from my computer science background, I specialize in analyzing highly technical solicitations, reviewing compliance constraints, drafting response sections, and managing GSA catalog modifications.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm text-text-muted">
          <div className="flex items-center space-x-2">
            <BookmarkCheck className="w-4 h-4 text-accent shrink-0" />
            <span>Compliance Matrix Creation &amp; Tracking</span>
          </div>
          <div className="flex items-center space-x-2">
            <BookmarkCheck className="w-4 h-4 text-accent shrink-0" />
            <span>SAM.gov &amp; Procurement Platform Research</span>
          </div>
          <div className="flex items-center space-x-2">
            <BookmarkCheck className="w-4 h-4 text-accent shrink-0" />
            <span>Technical Proposal Outlining &amp; Editing</span>
          </div>
          <div className="flex items-center space-x-2">
            <BookmarkCheck className="w-4 h-4 text-accent shrink-0" />
            <span>Vendor Sourcing &amp; Distributor Pricing Coordination</span>
          </div>
        </div>
        <div className="pt-4 border-t border-card-border/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-text-muted font-mono">
            Approximate Content Split: 80% Software / 20% GovCon
          </span>
          <Link
            href="/govcon"
            className="inline-flex items-center text-sm font-semibold text-accent hover:text-accent-hover transition-colors font-mono"
          >
            <span>Learn about my U.S. GovCon services</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Link>
        </div>
      </section>

      {/* 5. EDUCATION & ACADEMIC CREDENTIALS */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground font-mono flex items-center space-x-2">
          <BookOpen className="w-5 h-5 text-accent" />
          <span>Education &amp; Qualifications</span>
        </h2>
        <div className="bg-card-bg border border-card-border p-6 rounded-xl space-y-4">
          <div>
            <h3 className="text-lg font-bold text-foreground">
              {personalProfile.education.degree} in {personalProfile.education.field}
            </h3>
            <p className="text-sm text-accent font-mono mt-1">
              {personalProfile.education.institution}
            </p>
          </div>
          <p className="text-sm text-text-muted leading-relaxed">
            Provided a foundational training in algorithms, database design, software engineering methodologies, networks, and computer operating systems. Underpinned a structured approach to problem solving, clean code creation, and technical planning.
          </p>
        </div>
      </section>

    </div>
  );
}
