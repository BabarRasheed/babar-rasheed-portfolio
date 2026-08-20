import React from 'react';
import Link from 'next/link';
import { 
  BookOpen, 
  Clock, 
  Calendar, 
  ArrowRight,
  ChevronRight
} from 'lucide-react';
import { insightsData } from '@/data/portfolioData';

export default function InsightsPage() {
  const publishedArticles = insightsData.filter((article) => !article.isDraft);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-12">
      
      {/* HEADER */}
      <section className="space-y-4 max-w-3xl">
        <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
          Developer Logs &amp; Architecture Writeups
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Technical Insights
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          Deep-dives into Python systems design, query optimization, RAG development, and API engineering practices.
        </p>
      </section>

      {/* ARTICLES LIST */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {publishedArticles.map((article) => (
          <article 
            key={article.slug}
            className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-xl hover:border-accent/35 hover:shadow-sm transition-all flex flex-col justify-between space-y-6"
          >
            <div className="space-y-4">
              {/* Meta row */}
              <div className="flex items-center space-x-3 text-xs font-mono text-text-muted">
                <span className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1" />
                  {article.publishDate}
                </span>
                <span>•</span>
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1" />
                  {article.readingTime}
                </span>
              </div>

              {/* Title */}
              <h2 className="text-xl sm:text-2xl font-bold text-foreground hover:text-accent transition-colors">
                <Link href={`/insights/${article.slug}`}>
                  {article.title}
                </Link>
              </h2>

              {/* Summary */}
              <p className="text-sm text-text-muted leading-relaxed line-clamp-3">
                {article.summary}
              </p>
            </div>

            {/* Footer tags and link */}
            <div className="pt-4 border-t border-card-border/50 flex items-center justify-between gap-4">
              <div className="flex flex-wrap gap-1">
                {article.tags.slice(0, 3).map((tag) => (
                  <span 
                    key={tag}
                    className="text-[10px] font-mono bg-card-border/50 text-foreground px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <Link
                href={`/insights/${article.slug}`}
                className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors inline-flex items-center shrink-0"
              >
                <span>Read Article</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
              </Link>
            </div>

          </article>
        ))}
      </section>

      {/* FOOTER CTA */}
      <section className="bg-card-border/10 border border-card-border rounded-xl p-8 text-center space-y-4">
        <h3 className="text-lg font-bold text-foreground">
          Looking for custom technical write-ups?
        </h3>
        <p className="text-sm text-text-muted max-w-xl mx-auto leading-relaxed">
          I write clear documentation, API reference guides, and deployment workflows for engineering projects. Contact me to discuss technical writing consulting.
        </p>
        <Link
          href="/contact"
          className="inline-flex items-center px-5 py-2.5 text-xs font-semibold text-white bg-accent hover:bg-accent-hover rounded-lg transition-colors"
        >
          <span>Get in Touch</span>
          <ChevronRight className="w-4 h-4 ml-1" />
        </Link>
      </section>

    </div>
  );
}
