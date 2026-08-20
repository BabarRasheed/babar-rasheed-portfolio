import React from 'react';
import Link from 'next/link';
import { Mail, MapPin } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import { personalProfile, seoConfig } from '@/data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const primaryLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Experience', href: '/experience' },
    { name: 'Services', href: '/services' },
    { name: 'Projects', href: '/projects' },
  ];

  const secondaryLinks = [
    { name: 'U.S. GovCon Consulting', href: '/govcon' },
    { name: 'Technical Insights', href: '/insights' },
    { name: 'Resume Selection', href: '/resume' },
    { name: 'Contact Me', href: '/contact' },
    { name: 'Privacy Policy', href: '/privacy' },
  ];

  return (
    <footer className="border-t border-card-border bg-card-bg/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Column 1: Info and Brand */}
          <div className="md:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center space-x-2 font-mono">
              <span className="text-accent font-bold">&lt;</span>
              <span className="font-sans font-bold tracking-tight text-foreground">Babar Rasheed</span>
              <span className="text-accent font-bold">/&gt;</span>
            </Link>
            <p className="text-sm text-text-muted max-w-sm">
              Backend and AI engineer with {personalProfile.backendExperienceYears} experience designing high-performance Python, Django, FastAPI, RAG, and cloud configurations.
            </p>
            <div className="text-xs text-text-muted border-l-2 border-accent pl-3 italic">
              Specialized Track: {personalProfile.govconExperienceYears} of experience in U.S. Federal proposal development and sam.gov contracting consulting.
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase font-mono">
              Engineering
            </h3>
            <ul className="space-y-2">
              {primaryLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Specialization & Others */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold tracking-wider text-foreground uppercase font-mono">
              Consulting & More
            </h3>
            <ul className="space-y-2">
              {secondaryLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-muted hover:text-accent transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-card-border flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright */}
          <div className="text-xs text-text-muted text-center md:text-left">
            &copy; {currentYear} {personalProfile.name}. All rights reserved. Made in {personalProfile.location} (Remote Availability).
          </div>

          {/* Contact Details & Socials */}
          <div className="flex flex-wrap items-center justify-center gap-6">
            {/* Location */}
            <div className="flex items-center space-x-1.5 text-xs text-text-muted">
              <MapPin className="w-3.5 h-3.5 text-accent" />
              <span>{personalProfile.location} (Remote)</span>
            </div>

            {/* Email */}
            <a
              href={`mailto:${personalProfile.email}`}
              className="flex items-center space-x-1.5 text-xs text-text-muted hover:text-accent transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-accent" />
              <span>{personalProfile.email}</span>
            </a>

            {/* Social Icons */}
            <div className="flex items-center space-x-4 border-l border-card-border pl-6">
              <a
                href={seoConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors"
                aria-label="GitHub profile"
              >
                <GithubIcon className="w-4.5 h-4.5" />
              </a>
              <a
                href={seoConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-muted hover:text-accent transition-colors"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="w-4.5 h-4.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
