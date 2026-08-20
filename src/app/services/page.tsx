import React from 'react';
import Link from 'next/link';
import { 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight,
  ShieldAlert,
  Zap
} from 'lucide-react';
import { servicesData } from '@/data/portfolioData';

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      
      {/* HEADER */}
      <section className="space-y-4 max-w-3xl">
        <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
          What I Deliver
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Engineering &amp; AI Services
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          I provide technical execution, architecture design, and code quality leadership. No generic templates, no hidden costs.
        </p>
      </section>

      {/* SERVICES GRID */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {servicesData.map((service) => (
          <article 
            key={service.id}
            className="bg-card-bg border border-card-border rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:border-accent/30 hover:shadow-sm transition-all space-y-6"
          >
            <div className="space-y-5">
              {/* Service Title */}
              <div className="flex items-center justify-between border-b border-card-border/50 pb-4">
                <h2 className="text-xl font-bold text-foreground">
                  {service.title}
                </h2>
                <Zap className="w-5 h-5 text-accent shrink-0" />
              </div>

              {/* The Problem It Solves */}
              <div className="bg-error-bg/30 border-l-2 border-error p-3.5 rounded-r-lg space-y-1">
                <div className="text-xs font-mono font-bold text-error uppercase tracking-wider flex items-center">
                  <ShieldAlert className="w-3.5 h-3.5 mr-1" />
                  The Business Problem
                </div>
                <p className="text-xs sm:text-sm text-text-muted leading-relaxed">
                  {service.problemSolved}
                </p>
              </div>

              {/* What I Deliver */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                  What I Can Deliver
                </h3>
                <ul className="space-y-2">
                  {service.deliverables.map((item, idx) => (
                    <li key={idx} className="flex items-start text-xs sm:text-sm text-text-muted">
                      <CheckCircle2 className="w-4 h-4 text-accent mr-2 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                  Relevant Tech
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.map((tech) => (
                    <span 
                      key={tech}
                      className="text-[10px] font-mono bg-card-border/60 text-foreground/90 px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CTA and Engagement details */}
            <div className="pt-5 border-t border-card-border/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">
                  Engagement
                </div>
                <div className="text-xs font-semibold text-foreground">
                  {service.engagementType}
                </div>
              </div>

              <Link
                href={`/contact?service=${encodeURIComponent(service.title)}`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2 border border-card-border text-xs font-semibold rounded-lg text-foreground hover:bg-card-bg hover:text-accent hover:border-accent/40 transition-colors"
              >
                <span>Request Service</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>

          </article>
        ))}
      </section>

      {/* SECTION FOOTER CTA */}
      <section className="bg-card-border/10 border border-card-border rounded-xl p-8 text-center space-y-4">
        <h3 className="text-lg font-bold text-foreground">
          Need a Custom Integration or Dynamic Pipeline?
        </h3>
        <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
          I am available for scoping exercises, architecture evaluations, and emergency backend debugging sprints. Let&apos;s map out your systems and construct a resilient design.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors"
        >
          <span>Schedule Scoping Session</span>
          <ArrowRight className="w-4 h-4 ml-2" />
        </Link>
      </section>

    </div>
  );
}
