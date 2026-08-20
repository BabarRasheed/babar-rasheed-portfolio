import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  CheckCircle, 
  ArrowRight,
  ShieldCheck,
  Search,
  FileSpreadsheet,
  FileText,
  UserCheck,
  HelpCircle
} from 'lucide-react';
import { personalProfile } from '@/data/portfolioData';

export default function GovConPage() {
  const capabilites = [
    {
      title: "Opportunity Identification",
      desc: "Conducting targeted query searches on SAM.gov, state procurement boards, and federal portals to isolate bids matching your core NAICS codes and capabilities.",
      icon: Search
    },
    {
      title: "Bid/No-Bid Analysis",
      desc: "Reviewing competition, historical procurement pricing, past performance requirements, and resource availability to determine the probability of win (PoW).",
      icon: HelpCircle
    },
    {
      title: "Solicitation Review",
      desc: "Analyzing RFPs, RFQs, and RFIs to uncover hidden compliance risks, security clearance demands, facility constraints, and technical evaluation criteria.",
      icon: ShieldCheck
    },
    {
      title: "Compliance Matrices",
      desc: "Deconstructing Section L & M of solicitations to map requirements to response headers, ensuring 100% compliance with federal standards.",
      icon: FileSpreadsheet
    },
    {
      title: "Proposal Writing",
      desc: "Drafting technical, management, and staffing volumes. Bridging raw technical capabilities with procurement jargon for federal reviewers.",
      icon: FileText
    },
    {
      title: "Vendor & OEM Sourcing",
      desc: "Outreaching to distributors, manufacturers, and sub-contractors to coordinate compliance specifications and gather bulk quotes.",
      icon: Building2
    },
    {
      title: "SAM.gov Support",
      desc: "Assisting through registration profiles, Entity ID allocations, UEI updates, and representations & certifications setup.",
      icon: UserCheck
    },
    {
      title: "GSA MAS Support",
      desc: "Researching catalog additions, modification entries, GSA Advantage uploads, and Multiple Award Schedule catalog management.",
      icon: CheckCircle
    },
    {
      title: "SBA Certifications",
      desc: "Providing qualification research for small business certifications, including HUBZone, 8(a), WOSB, and SDVOSB programs.",
      icon: CheckCircle
    },
    {
      title: "Proposal Quality Assurance",
      desc: "Performing rigorous color team reviews (Red/Gold teams) to enforce compliance, clean writing, and cohesive layout styling.",
      icon: ShieldCheck
    },
    {
      title: "Post-Submission Support",
      desc: "Coordinating responses to clarification letters, Evaluation Notices (ENs), and preparing final proposal revisions (FPRs).",
      icon: FileText
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      
      {/* HERO / INTRO */}
      <section className="space-y-6 max-w-4xl">
        <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/20 px-3 py-1.5 rounded-full text-xs font-semibold text-purple-600 dark:text-purple-400">
          <Building2 className="w-3.5 h-3.5" />
          <span>8+ Years Federal &amp; Public Sector Experience</span>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          U.S. Public-Sector Business Development &amp; Proposal Support
        </h1>
        <p className="text-lg md:text-xl text-text-muted leading-relaxed font-normal">
          In addition to my software-engineering background, I bring {personalProfile.govconExperienceYears} of experience supporting businesses pursuing U.S. federal, state, and local government opportunities. I combine technical understanding with structured opportunity analysis, proposal development, compliance review, and vendor coordination.
        </p>
      </section>

      {/* CORE OBJECTIVES CARD */}
      <section className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-2xl space-y-4">
        <h2 className="text-xl font-bold text-foreground font-mono flex items-center space-x-2">
          <span className="text-purple-500">&gt;</span>
          <span>Bridging Engineering and Contracting</span>
        </h2>
        <p className="text-sm sm:text-base text-text-muted leading-relaxed">
          Federal solicitations are notoriously dense. A single missing checkbox or an unaddressed sub-clause can lead to immediate disqualification. I provide small business contractors with the rigorous analytical structure needed to ensure their bids are fully compliant, technically aligned, and priced accurately. Because of my software engineering background, I can write credible, detailed technical narratives for IT and automation bids, speaking fluently to technical evaluators.
        </p>
      </section>

      {/* SERVICE DETAILS GRID */}
      <section className="space-y-8">
        <h2 className="text-2xl font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-3">
          <FileSpreadsheet className="w-5 h-5 text-purple-500" />
          <span>Consulting Services Catalog</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilites.map((cap) => {
            const Icon = cap.icon;
            return (
              <div 
                key={cap.title}
                className="bg-card-bg border border-card-border p-6 rounded-xl hover:border-purple-600/35 transition-colors space-y-4"
              >
                <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-lg text-foreground">{cap.title}</h3>
                <p className="text-sm text-text-muted leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* DETAILED WORKING PROCESS */}
      <section className="bg-purple-600/[0.02] border border-purple-500/10 rounded-xl p-8 space-y-6">
        <h3 className="text-2xl font-bold text-foreground font-mono">
          Structured BD Process
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-text-muted">
          <div className="space-y-2">
            <div className="font-mono text-purple-500 font-bold">STAGE 01: REVIEW</div>
            <h4 className="font-bold text-foreground">Solicitation Assessment</h4>
            <p className="leading-relaxed">Deconstructing the RFP/RFQ to isolate all technical requirements, compliance hurdles, corporate past performance criteria, and pricing constraints.</p>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-purple-500 font-bold">STAGE 02: COMPILE</div>
            <h4 className="font-bold text-foreground">Compliance Mapping</h4>
            <p className="leading-relaxed">Creating compliance matrices and proposal shells. Mapping technical resources to each line-item requirement. Sourcing distributor pricing.</p>
          </div>
          <div className="space-y-2">
            <div className="font-mono text-purple-500 font-bold">STAGE 03: DELIVER</div>
            <h4 className="font-bold text-foreground">Quality Assurance</h4>
            <p className="leading-relaxed">Polishing technical draft volumes. Conducting color-team reviews to confirm adherence. Aligning files with submission requirements.</p>
          </div>
        </div>
      </section>

      {/* EXPLICIT CTA */}
      <section className="bg-card-bg border border-card-border rounded-xl p-8 text-center space-y-6">
        <div className="w-12 h-12 bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center rounded-full mx-auto">
          <Building2 className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <h3 className="text-xl font-bold text-foreground">
            Have a Public-Sector Solicitation to Review?
          </h3>
          <p className="text-sm text-text-muted max-w-lg mx-auto">
            Let&apos;s evaluate the requirements together. I can assist with bid/no-bid analyses, compliance mapping, or coordinate vendor quote catalogs.
          </p>
        </div>
        <Link
          href="/contact?service=Government+Contracting"
          className="inline-flex items-center px-6 py-3 border border-transparent text-sm font-semibold rounded-lg text-white bg-purple-600 hover:bg-purple-700 transition-colors shadow-md shadow-purple-600/20 group"
        >
          <span>Discuss a Public-Sector Project</span>
          <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Link>
      </section>

    </div>
  );
}
