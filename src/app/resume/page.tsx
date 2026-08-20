import React from 'react';
import { 
  FileText, 
  Download, 
  Terminal, 
  Building2, 
  AlertCircle 
} from 'lucide-react';
import { personalProfile } from '@/data/portfolioData';

export default function ResumePage() {
  const resumes = [
    {
      title: "Backend & AI Engineer Resume",
      type: "technical",
      description: "For backend engineering, Python development, API design, RAG, workflow automation, cloud infrastructure, and technical leadership opportunities.",
      highlights: [
        "Python (Django, FastAPI, Flask)",
        "RAG Architectures & Vector Search",
        "Redis, Celery background queues",
        "AWS cloud deployments & Docker",
        "4+ years of software dev credentials"
      ],
      fileName: "Babar-Rasheed-Backend-AI-Engineer-Placeholder.txt",
      url: personalProfile.resumePdfBackend,
      icon: Terminal,
      colorClass: "text-accent border-accent bg-accent-glow"
    },
    {
      title: "GovCon & Proposal Resume",
      type: "govcon",
      description: "For public-sector business development, proposal management, RFP/RFQ bid responses, compliance matrices, and government contracting consulting.",
      highlights: [
        "U.S. Federal RFP solicitation review",
        "Compliance matrices & bid analysis",
        "Technical and management proposal writing",
        "SAM.gov registration, GSA MAS modifications",
        "8+ years of BD consulting experience"
      ],
      fileName: "Babar-Rasheed-Government-Contracting-Placeholder.txt",
      url: personalProfile.resumePdfGovcon,
      icon: Building2,
      colorClass: "text-purple-600 dark:text-purple-400 border-purple-600 dark:border-purple-400 bg-purple-500/10"
    }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      
      {/* HEADER */}
      <section className="space-y-4 max-w-2xl text-center sm:text-left">
        <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
          Resume Selection
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
          Download Resumes
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          Select and download the resume tailored to your specific professional needs.
        </p>
      </section>

      {/* ADMIN NOTE / INSTRUCTION GUIDE */}
      <section className="bg-warning-bg/40 border border-warning/30 p-5 rounded-xl flex items-start space-x-3.5">
        <AlertCircle className="w-5 h-5 text-warning shrink-0 mt-0.5" />
        <div className="space-y-1 text-sm text-text-muted leading-relaxed">
          <h3 className="font-bold text-foreground">For Babar (Site Administrator)</h3>
          <p>
            Please upload your final resume PDF files to the <code className="text-xs bg-card-border/60 px-1 py-0.5 rounded font-mono">/public/resumes/</code> folder of the codebase. Make sure they are named exactly:
          </p>
          <ul className="list-disc pl-5 pt-1 space-y-1 font-mono text-xs">
            <li>Babar-Rasheed-Backend-AI-Engineer.pdf</li>
            <li>Babar-Rasheed-Government-Contracting.pdf</li>
          </ul>
          <p className="pt-1 text-xs">
            Placeholder instruction text documents have been added so the buttons will download valid instructional text files if you click them before uploading your final PDFs.
          </p>
        </div>
      </section>

      {/* CARDS CONTAINER */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {resumes.map((res) => {
          const Icon = res.icon;
          return (
            <div 
              key={res.type}
              className="bg-card-bg border border-card-border rounded-xl p-6 sm:p-8 flex flex-col justify-between hover:shadow-sm hover:border-accent/20 transition-all space-y-6"
            >
              <div className="space-y-4">
                {/* Upper Icon */}
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${res.colorClass}`}>
                  <Icon className="w-5 h-5" />
                </div>
                
                {/* Title */}
                <div className="space-y-1">
                  <h2 className="text-xl font-bold text-foreground">
                    {res.title}
                  </h2>
                  <p className="text-xs text-text-muted font-mono">
                    File: {res.fileName}
                  </p>
                </div>

                {/* Description */}
                <p className="text-sm text-text-muted leading-relaxed">
                  {res.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 pt-2">
                  <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                    Key Highlights Included
                  </h3>
                  <ul className="space-y-1.5 text-xs text-text-muted">
                    {res.highlights.map((h, idx) => (
                      <li key={idx} className="flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2 shrink-0"></span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Download CTA button */}
              <div className="pt-4 border-t border-card-border/50">
                <a
                  href={res.url}
                  download={res.fileName}
                  className="w-full inline-flex items-center justify-center px-4 py-3 border border-transparent text-sm font-semibold rounded-lg text-white bg-accent hover:bg-accent-hover transition-colors shadow-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  <span>Download PDF</span>
                </a>
              </div>

            </div>
          );
        })}
      </section>

    </div>
  );
}
