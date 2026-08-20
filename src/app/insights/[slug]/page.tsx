import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  BookOpen, 
  ArrowRight,
  List,
  User
} from 'lucide-react';
import { insightsData } from '@/data/portfolioData';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return insightsData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = insightsData.find((a) => a.slug === slug);
  
  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  return {
    title: article.title,
    description: article.summary,
    openGraph: {
      title: article.title,
      description: article.summary,
      type: 'article',
      publishedTime: new Date(article.publishDate).toISOString(),
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = insightsData.find((a) => a.slug === slug);

  if (!article || article.isDraft) {
    notFound();
  }

  // Find related articles (max 2)
  const relatedArticles = insightsData
    .filter((a) => a.slug !== slug && !a.isDraft)
    .slice(0, 2);

  // Extract headers for Table of Contents
  const tocHeaders = article.content
    .split('\n')
    .filter((line) => line.trim().startsWith('## '))
    .map((line) => {
      const text = line.trim().slice(3);
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
      return { text, id };
    });

  // Custom basic Markdown Renderer
  const renderMarkdown = (content: string) => {
    const parts = content.split(/(```[a-z]*\n[\s\S]*?\n```)/g);
    
    return parts.map((part, index) => {
      if (part.startsWith('```')) {
        const match = part.match(/```([a-z]*)\n([\s\S]*?)\n```/);
        const code = match ? match[2] : part.slice(3, -3);
        return (
          <pre 
            key={index} 
            className="bg-black/60 text-foreground font-mono text-xs sm:text-sm p-4 rounded-lg overflow-x-auto border border-card-border my-6"
          >
            <code className="block whitespace-pre">{code}</code>
          </pre>
        );
      }
      
      const paragraphs = part.split('\n\n');
      return paragraphs.map((p, pIdx) => {
        const trimmed = p.trim();
        if (!trimmed) return null;
        
        // Headers (H2)
        if (trimmed.startsWith('## ')) {
          const text = trimmed.slice(3);
          const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
          return (
            <h2 
              key={`${index}-${pIdx}`} 
              id={id} 
              className="text-xl sm:text-2xl font-bold text-foreground mt-8 mb-4 font-sans border-b border-card-border/50 pb-2 scroll-mt-20"
            >
              {text}
            </h2>
          );
        }
        
        // Headers (H3)
        if (trimmed.startsWith('### ')) {
          const text = trimmed.slice(4);
          return (
            <h3 
              key={`${index}-${pIdx}`} 
              className="text-lg font-bold text-foreground mt-6 mb-3 font-sans"
            >
              {text}
            </h3>
          );
        }
        
        // List items
        if (trimmed.startsWith('* ')) {
          const lines = trimmed.split('\n');
          return (
            <ul 
              key={`${index}-${pIdx}`} 
              className="list-disc pl-5 my-4 space-y-2 text-sm sm:text-base text-text-muted leading-relaxed"
            >
              {lines.map((line, lIdx) => {
                const bulletText = line.startsWith('* ') ? line.slice(2) : line.startsWith('- ') ? line.slice(2) : line;
                const formattedBullet = bulletText
                  .replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/`([\s\S]*?)`/g, '<code class="bg-card-border/60 text-foreground px-1 py-0.5 rounded text-xs font-mono">$1</code>');
                return (
                  <li key={lIdx} dangerouslySetInnerHTML={{ __html: formattedBullet }} />
                );
              })}
            </ul>
          );
        }

        // Inline replacements for bold and inline code
        const inlineFormatted = trimmed
          .replace(/\*\*([\s\S]*?)\*\*/g, '<strong>$1</strong>')
          .replace(/`([\s\S]*?)`/g, '<code class="bg-card-border/60 text-foreground px-1 py-0.5 rounded text-xs font-mono">$1</code>');
        
        return (
          <p 
            key={`${index}-${pIdx}`} 
            className="my-4 text-sm sm:text-base text-text-muted leading-relaxed"
            dangerouslySetInnerHTML={{ __html: inlineFormatted }}
          />
        );
      });
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
      
      {/* LEFT AREA: BACK BUTTON & ARTICLE */}
      <div className="lg:col-span-8 space-y-8">
        {/* Back Link */}
        <div>
          <Link
            href="/insights"
            className="inline-flex items-center text-xs font-semibold font-mono text-text-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            <span>Back to Insights</span>
          </Link>
        </div>

        {/* Article Container */}
        <article className="space-y-6">
          {/* Header Metadata */}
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
            <span>•</span>
            <span className="text-accent uppercase tracking-wider font-bold">
              {article.category}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-tight">
            {article.title}
          </h1>

          {/* Summary Callout */}
          <p className="text-base text-text-muted border-l-4 border-accent pl-4 py-1 italic leading-relaxed">
            {article.summary}
          </p>

          {/* Rendered Body */}
          <div className="pt-4 border-t border-card-border/50">
            {renderMarkdown(article.content)}
          </div>
        </article>

        {/* RELATED ARTICLES */}
        {relatedArticles.length > 0 && (
          <section className="border-t border-card-border pt-12 space-y-6">
            <h3 className="text-lg font-bold text-foreground font-mono">
              Related Articles
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {relatedArticles.map((ra) => (
                <div 
                  key={ra.slug}
                  className="bg-card-bg border border-card-border p-5 rounded-xl hover:border-accent/40 transition-colors flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-accent uppercase font-bold">
                      {ra.category}
                    </span>
                    <h4 className="font-bold text-foreground text-sm leading-snug">
                      {ra.title}
                    </h4>
                    <p className="text-xs text-text-muted line-clamp-2">
                      {ra.summary}
                    </p>
                  </div>
                  <div className="pt-4 flex items-center justify-between">
                    <span className="text-[10px] text-text-muted font-mono">{ra.publishDate}</span>
                    <Link
                      href={`/insights/${ra.slug}`}
                      className="text-xs font-semibold text-accent hover:text-accent-hover transition-colors inline-flex items-center"
                    >
                      <span>Read</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* RIGHT AREA: TOC & AUTHOR CARD */}
      <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-8">
        
        {/* Table of Contents */}
        {tocHeaders.length > 0 && (
          <div className="bg-card-bg border border-card-border p-6 rounded-xl space-y-4">
            <h3 className="text-sm font-bold text-foreground font-mono flex items-center space-x-2 border-b border-card-border pb-2.5">
              <List className="w-4 h-4 text-accent" />
              <span>Table of Contents</span>
            </h3>
            <nav className="space-y-2.5">
              {tocHeaders.map((header) => (
                <a
                  key={header.id}
                  href={`#${header.id}`}
                  className="block text-xs text-text-muted hover:text-accent hover:pl-1 transition-all leading-normal"
                >
                  {header.text}
                </a>
              ))}
            </nav>
          </div>
        )}

        {/* Author Card */}
        <div className="bg-card-bg border border-card-border p-6 rounded-xl space-y-4 text-center">
          <div className="w-12 h-12 bg-accent-glow text-accent flex items-center justify-center rounded-full mx-auto">
            <User className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h4 className="font-bold text-foreground text-sm">Babar Rasheed</h4>
            <p className="text-xs text-text-muted font-mono">Backend &amp; AI Engineer</p>
          </div>
          <p className="text-xs text-text-muted leading-relaxed">
            I write clean Python backend engines, vector database search loops, and deployment scripts. Let&apos;s build together.
          </p>
          <div className="pt-2 border-t border-card-border/50">
            <Link
              href="/contact"
              className="text-xs font-semibold text-accent hover:underline block"
            >
              Discuss a Project &rarr;
            </Link>
          </div>
        </div>

      </aside>

    </div>
  );
}
