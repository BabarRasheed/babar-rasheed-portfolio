import React from 'react';
import Link from 'next/link';
import { 
  Briefcase, 
  Calendar, 
  MapPin, 
  Award, 
  FileCheck2, 
  Hammer,
  Code,
  ArrowRight
} from 'lucide-react';
import { experienceData, skillsData } from '@/data/portfolioData';

export default function ExperiencePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      
      {/* HEADER */}
      <section className="space-y-4 max-w-3xl">
        <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
          Career Timeline &amp; Tech Stack
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Professional Experience
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          Detailed timeline of my software development roles and my secondary U.S. government contracting consulting specialization.
        </p>
      </section>

      {/* 1. TECHNICAL SKILLS GRID */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-3">
          <Hammer className="w-5 h-5 text-accent" />
          <span>Technical Skills Catalog</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.map((category) => (
            <div 
              key={category.categoryName} 
              className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/30 transition-all space-y-4"
            >
              <h3 className="font-mono text-sm font-bold text-accent uppercase tracking-wider">
                {category.categoryName}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="text-xs bg-card-border/50 text-foreground px-2.5 py-1.5 rounded-lg border border-card-border font-medium hover:border-accent/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-text-muted italic">
          * Skills represent active proficiencies verified through deployed client systems and experimental lab implementations.
        </p>
      </section>

      {/* 2. SOFTWARE ENGINEERING TIMELINE */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground font-mono flex items-center space-x-2">
            <Briefcase className="w-5 h-5 text-accent" />
            <span>Software Engineering Experience</span>
          </h2>
          <p className="text-sm text-text-muted">
            Focusing on backend structures, AI integration, real-time message layers, and cloud infrastructure.
          </p>
        </div>

        <div className="relative border-l-2 border-card-border ml-3.5 space-y-12">
          {experienceData.softwareEngineering.map((item) => (
            <div key={item.id} className="relative pl-8 group">
              {/* Timeline dot */}
              <span className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-background transition-colors ${
                item.isHighlight ? 'bg-accent border-accent' : 'bg-card-border group-hover:bg-accent'
              }`}></span>
              
              <div className="space-y-3 bg-card-bg border border-card-border p-6 rounded-xl hover:border-accent/35 transition-colors">
                {/* Meta details */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <h3 className="text-lg font-bold text-foreground">{item.role}</h3>
                    <div className="text-sm text-accent font-mono font-medium">{item.company}</div>
                  </div>
                  <div className="flex items-center space-x-4 text-xs font-mono text-text-muted">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {item.period}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {/* Description bullet list */}
                <ul className="space-y-2 text-sm text-text-muted leading-relaxed list-disc pl-5">
                  {item.description.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>

                {/* Technologies used */}
                {item.technologies && (
                  <div className="pt-3 border-t border-card-border/50 flex flex-wrap gap-1.5">
                    <span className="text-[10px] font-mono text-text-muted font-bold mr-1 self-center">TECH:</span>
                    {item.technologies.map((tech) => (
                      <span 
                        key={tech} 
                        className="text-[10px] font-mono bg-card-border/40 text-foreground px-2 py-0.5 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. GOVERNMENT CONTRACTING TIMELINE */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-foreground font-mono flex items-center space-x-2">
            <FileCheck2 className="w-5 h-5 text-accent" />
            <span>Government Contracting Specialization</span>
          </h2>
          <p className="text-sm text-text-muted">
            Providing U.S. Federal, State, and Local business development, opportunity research, and proposal compliance support.
          </p>
        </div>

        <div className="relative border-l-2 border-card-border ml-3.5 space-y-12">
          {experienceData.governmentContracting.map((item) => (
            <div key={item.id} className="relative pl-8 group">
              {/* Timeline dot */}
              <span className={`absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-background transition-colors ${
                item.isHighlight ? 'bg-purple-600 border-purple-600' : 'bg-card-border group-hover:bg-purple-600'
              }`}></span>
              
              <div className="space-y-3 bg-card-bg border border-card-border p-6 rounded-xl hover:border-purple-600/35 transition-colors">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <h3 className="text-lg font-bold text-foreground">{item.role}</h3>
                    <div className="text-sm text-purple-600 dark:text-purple-400 font-mono font-medium">{item.company}</div>
                  </div>
                  <div className="flex items-center space-x-4 text-xs font-mono text-text-muted">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-1" />
                      {item.period}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-1" />
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-text-muted leading-relaxed list-disc pl-5">
                  {item.description.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. NOTE ON DATES / OVERLAPPING */}
      <section className="bg-card-border/10 border border-card-border p-4 rounded-lg text-center">
        <p className="text-xs text-text-muted leading-relaxed font-mono">
          * Overlapping software development and public-sector business development timelines represent parallel consulting efforts and project-based engagements.
        </p>
      </section>

      {/* CALL TO ACTION */}
      <section className="pt-6 text-center">
        <Link
          href="/contact"
          className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-semibold rounded-lg text-white bg-accent hover:bg-accent-hover transition-colors"
        >
          <span>Discuss an Engagement</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </section>

    </div>
  );
}
