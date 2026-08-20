'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  ExternalLink, 
  Layers,
  Filter
} from 'lucide-react';
import { projectsData } from '@/data/portfolioData';

type Category = 'All' | 'Backend' | 'AI & RAG' | 'Automation' | 'Data Engineering' | 'Cloud' | 'Real-Time Systems';

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = [
    'All',
    'Backend',
    'AI & RAG',
    'Automation',
    'Data Engineering',
    'Real-Time Systems'
  ];

  const filteredProjects = selectedCategory === 'All'
    ? projectsData
    : projectsData.filter(project => project.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      
      {/* HEADER */}
      <section className="space-y-4 max-w-3xl">
        <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
          My Portfolio
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Production Systems &amp; Case Studies
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          Case studies of database optimizations, messaging setups, hybrid search systems, and remote applications I have built.
        </p>
      </section>

      {/* FILTER CONTROLS */}
      <section className="flex flex-wrap items-center gap-2 border-b border-card-border pb-6">
        <div className="flex items-center space-x-1 text-xs text-text-muted font-mono uppercase tracking-wider mr-2">
          <Filter className="w-3.5 h-3.5" />
          <span>Filters:</span>
        </div>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-colors border ${
              selectedCategory === cat
                ? 'bg-accent text-white border-accent'
                : 'bg-card-bg text-text-muted border-card-border hover:border-accent/40 hover:text-accent'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* PROJECTS GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.length === 0 ? (
          <div className="col-span-full text-center py-16 border border-dashed border-card-border rounded-xl space-y-2">
            <Layers className="w-8 h-8 text-text-muted mx-auto" />
            <h3 className="font-bold text-foreground">No projects found</h3>
            <p className="text-xs text-text-muted">No projects in this category currently cataloged.</p>
          </div>
        ) : (
          filteredProjects.map((project) => (
            <article 
              key={project.slug}
              className="bg-card-bg border border-card-border rounded-xl shadow-sm hover:shadow-md hover:border-accent/30 transition-all flex flex-col justify-between"
            >
              <div className="p-6 sm:p-8 space-y-4">
                {/* Upper tags */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono bg-accent-glow text-accent px-2.5 py-1 rounded-full uppercase tracking-wider font-bold">
                    {project.category}
                  </span>
                  <span className={`text-[10px] font-mono uppercase tracking-wider font-bold ${
                    project.status === 'Production' 
                      ? 'text-success' 
                      : project.status === 'In Development'
                      ? 'text-warning'
                      : 'text-text-muted'
                  }`}>
                    {project.status}
                  </span>
                </div>

                {/* Project Title */}
                <h2 className="text-xl sm:text-2xl font-bold text-foreground hover:text-accent transition-colors">
                  <Link href={`/projects/${project.slug}`}>
                    {project.title}
                  </Link>
                </h2>

                {/* Key Result */}
                <div className="text-xs sm:text-sm font-mono border-l-2 border-accent pl-3 text-text-muted bg-card-border/10 p-2.5 rounded-r">
                  <span className="font-bold text-foreground">Impact:</span> {project.keyResult}
                </div>

                {/* Description */}
                <p className="text-sm text-text-muted leading-relaxed">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech}
                      className="text-[10px] font-mono bg-card-border/50 text-foreground px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer details */}
              <div className="px-6 py-4 bg-card-border/10 border-t border-card-border rounded-b-xl flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-text-muted font-mono italic">Role: {project.role}</span>
                
                <div className="flex items-center space-x-4">
                  {project.githubLink && (
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-text-muted hover:text-accent transition-colors flex items-center"
                      aria-label={`GitHub repo for ${project.title}`}
                    >
                      <span className="mr-1">Code</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors flex items-center"
                  >
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))
        )}
      </section>

      {/* FINAL SCRATCH CTA */}
      <section className="bg-card-border/10 border border-card-border rounded-xl p-8 text-center space-y-4">
        <h3 className="text-lg font-bold text-foreground">
          Looking for custom integration?
        </h3>
        <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
          I can build a working prototype or proof-of-concept (POC) to validate your technical stack or evaluate performance characteristics. Let&apos;s map out your endpoints.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors"
        >
          <span>Discuss My System</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </section>

    </div>
  );
}
