import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  ArrowLeft, 
  ArrowRight, 
  Layers, 
  Cpu, 
  CheckCircle,
  AlertTriangle,
  Lightbulb,
  TrendingUp,
  BookOpen,
  MessageSquare
} from 'lucide-react';
import { projectsData } from '@/data/portfolioData';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: 'article',
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Find related projects (max 2, excluding current project)
  const relatedProjects = projectsData
    .filter((p) => p.slug !== slug)
    .slice(0, 2);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      
      {/* BACK TO PROJECTS */}
      <div className="flex items-center">
        <Link
          href="/projects"
          className="inline-flex items-center text-xs font-semibold font-mono text-text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4.5 h-4.5 mr-1.5" />
          <span>Back to Projects</span>
        </Link>
      </div>

      {/* PROJECT HEADER CARD */}
      <section className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-2xl space-y-6">
        <div className="flex items-center justify-between border-b border-card-border/50 pb-4">
          <span className="text-[10px] font-mono bg-accent-glow text-accent px-3 py-1.5 rounded-full uppercase tracking-wider font-bold">
            {project.category}
          </span>
          <span className="text-xs font-mono text-text-muted uppercase font-semibold">
            Status: {project.status}
          </span>
        </div>
        
        <div className="space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {project.title}
          </h1>
          <p className="text-sm text-text-muted font-mono">
            Role: <span className="text-foreground font-semibold">{project.role}</span>
          </p>
        </div>

        {/* Impact Stat Highlight */}
        <div className="bg-accent-glow/20 border-l-4 border-accent p-4 rounded-r-lg space-y-1.5">
          <h2 className="text-xs font-mono font-bold text-accent uppercase tracking-wider flex items-center">
            <TrendingUp className="w-4 h-4 mr-1.5" />
            Key Engineering Result
          </h2>
          <p className="text-sm font-semibold text-foreground leading-relaxed">
            {project.keyResult}
          </p>
        </div>
      </section>

      {/* MAIN CASE STUDY CONTENT */}
      <div className="grid grid-cols-1 gap-12 font-sans">
        
        {/* Section 1: Overview & Business Problem */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-2">
            <BookOpen className="w-5 h-5 text-accent" />
            <span>1. Overview &amp; Business Problem</span>
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {project.description}
          </p>
          <div className="p-4 bg-card-border/10 border border-card-border rounded-xl space-y-2">
            <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">The Business Challenge</h3>
            <p className="text-sm text-text-muted leading-relaxed">{project.businessProblem}</p>
          </div>
        </section>

        {/* Section 2: Role and Responsibilities */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-2">
            <Cpu className="w-5 h-5 text-accent" />
            <span>2. My Role &amp; Responsibilities</span>
          </h2>
          <ul className="space-y-3 pl-5 list-disc text-sm sm:text-base text-text-muted leading-relaxed">
            {project.responsibilities.map((resp, idx) => (
              <li key={idx}>{resp}</li>
            ))}
          </ul>
        </section>

        {/* Section 3: Architecture & Tech Implementation */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-2">
            <Layers className="w-5 h-5 text-accent" />
            <span>3. System Architecture &amp; Implementation</span>
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {project.systemArchitecture}
          </p>
          
          <div className="space-y-3.5 pt-2">
            <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
              Technical Implementation Details
            </h3>
            <ul className="space-y-2.5">
              {project.technicalImplementation.map((impl, idx) => (
                <li key={idx} className="flex items-start text-sm text-text-muted">
                  <CheckCircle className="w-4 h-4 text-accent mr-2.5 shrink-0 mt-0.5" />
                  <span>{impl}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Section 4: Engineering Challenges, Solutions & Decisions */}
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-2">
            <Lightbulb className="w-5 h-5 text-accent" />
            <span>4. Challenges &amp; Engineering Decisions</span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-error-bg/30 border border-error/30 p-5 rounded-xl space-y-2">
              <h3 className="text-xs font-mono font-bold text-error uppercase tracking-wider flex items-center">
                <AlertTriangle className="w-4 h-4 mr-1.5" />
                Critical Challenge
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {project.challenges}
              </p>
            </div>

            <div className="bg-success-bg border border-success/30 p-5 rounded-xl space-y-2">
              <h3 className="text-xs font-mono font-bold text-success uppercase tracking-wider flex items-center">
                <Lightbulb className="w-4 h-4 mr-1.5" />
                Engineering Solution
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {project.solutions}
              </p>
            </div>
          </div>
        </section>

        {/* Section 5: Performance Results & Lessons Learned */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-2">
            <TrendingUp className="w-5 h-5 text-accent" />
            <span>5. Performance Results &amp; Lessons Learned</span>
          </h2>
          <p className="text-sm sm:text-base text-text-muted leading-relaxed">
            {project.resultsDetail}
          </p>
          <div className="p-4 bg-card-bg border border-card-border rounded-xl mt-4">
            <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider mb-2">Key Takeaways</h3>
            <p className="text-sm text-text-muted leading-relaxed">{project.lessonsLearned}</p>
          </div>
        </section>

        {/* Section 6: Technology Stack Tag List */}
        <section className="space-y-3">
          <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
            Case Study Technology Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span 
                key={tech}
                className="text-xs font-mono bg-card-border/60 text-foreground px-3 py-1 rounded"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

      </div>

      {/* RELATED PROJECTS */}
      <section className="border-t border-card-border pt-12 space-y-6">
        <h3 className="text-lg font-bold text-foreground font-mono">
          Related Case Studies
        </h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {relatedProjects.map((rp) => (
            <div 
              key={rp.slug}
              className="bg-card-bg border border-card-border p-5 rounded-xl hover:border-accent/40 transition-colors flex flex-col justify-between"
            >
              <div className="space-y-2">
                <span className="text-[9px] font-mono bg-card-border/50 text-foreground px-2 py-0.5 rounded uppercase">
                  {rp.category}
                </span>
                <h4 className="font-bold text-foreground text-sm leading-snug">
                  {rp.title}
                </h4>
                <p className="text-xs text-text-muted line-clamp-2">
                  {rp.description}
                </p>
              </div>
              <div className="pt-4 flex items-center justify-between">
                <span className="text-[10px] text-text-muted font-mono italic">Role: {rp.role}</span>
                <Link
                  href={`/projects/${rp.slug}`}
                  className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors inline-flex items-center"
                >
                  <span>Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT CALL TO ACTION */}
      <section className="bg-card-bg border border-card-border rounded-xl p-8 text-center space-y-4">
        <div className="w-12 h-12 bg-accent-glow text-accent flex items-center justify-center rounded-full mx-auto">
          <MessageSquare className="w-5 h-5" />
        </div>
        <h3 className="text-lg font-bold text-foreground">
          Interested in a similar deployment or architecture?
        </h3>
        <p className="text-sm text-text-muted max-w-lg mx-auto">
          Let&apos;s discuss the details of your project, including load requirements, data volumes, and security compliance parameters.
        </p>
        <Link
          href={`/contact?subject=${encodeURIComponent(`Inquiry regarding ${project.title}`)}`}
          className="inline-flex items-center px-6 py-2.5 text-xs font-semibold text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors"
        >
          <span>Discuss Project Specifications</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </section>

    </div>
  );
}
