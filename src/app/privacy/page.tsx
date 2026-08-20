import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { personalProfile } from '@/data/portfolioData';

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-8 font-sans">
      
      {/* Back Link */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center text-xs font-semibold font-mono text-text-muted hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Header */}
      <section className="space-y-4 border-b border-card-border pb-6">
        <div className="w-10 h-10 bg-accent-glow text-accent flex items-center justify-center rounded-lg">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Privacy Policy
        </h1>
        <p className="text-sm text-text-muted font-mono">
          Last Updated: August 19, 2026
        </p>
      </section>

      {/* Policy Details */}
      <section className="space-y-6 text-sm sm:text-base text-text-muted leading-relaxed">
        <p>
          This privacy policy describes how your personal data is collected, used, and protected when you visit this portfolio website. I value your privacy and only process data to respond to direct project inquiries and analyze general site traffic.
        </p>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">1. Data We Collect</h2>
          <p>
            When you submit a contact inquiry on this website, we collect the details you provide in the form:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>Your full name</li>
            <li>Your email address</li>
            <li>Your company or organization name (optional)</li>
            <li>The service requested and budget range (optional)</li>
            <li>The detailed project description you provide</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">2. Analytics and Auditing</h2>
          <p>
            We use Vercel Analytics and Speed Insights to monitor general site traffic, load speeds, and viewport dimensions. This collection is anonymous, does not gather personally identifying information, and is used solely to improve loading performance and responsive layouts.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">3. How We Use Your Data</h2>
          <p>
            Your contact details are used strictly to reply to your inquiry. We do not sell, rent, or distribute your information to third-party advertisers or lists. Emails are processed through the Resend mailing system to reach <code className="text-xs bg-card-border/60 px-1 py-0.5 rounded font-mono">{personalProfile.email}</code>.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">4. Data Retention</h2>
          <p>
            Contact form submissions are kept long enough to establish communications. You can request the removal of your contact history at any time by emailing me directly.
          </p>
        </div>

        <div className="space-y-2">
          <h2 className="text-lg font-bold text-foreground">5. Contact Information</h2>
          <p>
            If you have questions regarding this policy, please contact me at:
          </p>
          <p className="font-semibold text-foreground font-mono text-sm">
            {personalProfile.email}
          </p>
        </div>
      </section>

    </div>
  );
}
