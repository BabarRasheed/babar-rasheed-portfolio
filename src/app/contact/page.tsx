'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { 
  Mail, 
  MapPin, 
  Globe, 
  CheckCircle, 
  AlertCircle, 
  Loader2,
  Send
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/Icons';
import { personalProfile, seoConfig } from '@/data/portfolioData';

// Inner form component that reads search params
function ContactFormContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Backend Development',
    budget: 'Under $5,000',
    description: '',
    honeypot: '', // bot protection field
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [mailtoFallback, setMailtoFallback] = useState('');

  useEffect(() => {
    const serviceParam = searchParams.get('service');
    const subjectParam = searchParams.get('subject');
    
    if (serviceParam) {
      setFormData(prev => ({ ...prev, service: serviceParam }));
    }
    
    if (subjectParam) {
      setFormData(prev => ({ ...prev, description: `Inquiry regarding: ${subjectParam}\n\n` }));
    }
  }, [searchParams]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required.';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required.';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = 'Invalid email address format.';
      }
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Please provide a brief project description.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    setErrorMessage('');
    setMailtoFallback('');

    try {
      // 1. Get the Web3Forms access key
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
      
      // 2. If no key is set, fallback to the manual mailto client
      if (!accessKey) {
        const mailtoSubject = `Portfolio Inquiry: ${formData.service} - ${formData.name}`;
        const mailtoBody = `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'N/A'}\nService: ${formData.service}\nBudget: ${formData.budget || 'N/A'}\n\nProject Description:\n${formData.description}`;
        setMailtoFallback(`mailto:babar.gsa@gmail.com?subject=${encodeURIComponent(mailtoSubject)}&body=${encodeURIComponent(mailtoBody)}`);
        setStatus('success');
        return;
      }

      // 3. Dispatch directly from the browser (bypasses Cloudflare anti-bot checks on server-to-server requests)
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Lead: ${formData.service} - ${formData.name}`,
          from_name: "Portfolio Website",
          name: formData.name,
          email: formData.email,
          message: `
Name: ${formData.name}
Email: ${formData.email}
Company: ${formData.company || 'N/A'}
Service: ${formData.service}
Budget Range: ${formData.budget || 'N/A'}

Project Description:
${formData.description}
          `
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setFormData({
          name: '',
          email: '',
          company: '',
          service: 'Backend Development',
          budget: 'Under $5,000',
          description: '',
          honeypot: '',
        });
      } else {
        setStatus('error');
        setErrorMessage(data.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error('Submission error:', err);
      setStatus('error');
      setErrorMessage('Network error. Failed to deliver message to the server.');
    }
  };

  const servicesOptions = [
    'Backend Development',
    'AI or RAG System',
    'Automation',
    'Data Engineering',
    'AWS or Deployment',
    'Technical Consulting',
    'Government Contracting',
    'Proposal Support',
    'Other'
  ];

  return (
    <div className="bg-card-bg border border-card-border p-6 sm:p-8 rounded-xl shadow-sm space-y-6">
      
      {/* SUCCESS MESSAGE */}
      {status === 'success' ? (
        <div className="space-y-4 text-center py-6">
          <div className="w-12 h-12 bg-success-bg text-success flex items-center justify-center rounded-full mx-auto">
            <CheckCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold text-foreground">Message Received!</h2>
          
          {mailtoFallback ? (
            <div className="space-y-4">
              <p className="text-sm text-text-muted leading-relaxed max-w-sm mx-auto">
                Your email is pre-configured! Since direct server mailers are not configured, please click the button below to dispatch the email through your local client.
              </p>
              <a
                href={mailtoFallback}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-lg text-white bg-accent hover:bg-accent-hover transition-colors shadow-sm w-full"
              >
                <span>Dispatch Email Link</span>
              </a>
            </div>
          ) : (
            <p className="text-sm text-text-muted leading-relaxed max-w-sm mx-auto">
              Thank you for reaching out. I have received your message and will review the details. Expect a reply to your email address within 24-48 hours.
            </p>
          )}

          <div className="pt-4">
            <button
              onClick={() => setStatus('idle')}
              className="text-xs font-semibold text-accent hover:underline font-mono"
            >
              Send another message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          
          {/* ERROR STATUS */}
          {status === 'error' && (
            <div className="bg-error-bg/30 border border-error/20 p-4 rounded-lg flex items-start space-x-3 text-sm text-error">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* HONEYPOT SPAM FIELD (BOT PROTECTION - VISUALLY HIDDEN) */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="honeypot">Leave this field empty</label>
            <input
              type="text"
              id="honeypot"
              name="honeypot"
              value={formData.honeypot}
              onChange={handleChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          {/* NAME & EMAIL GROUP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Full Name */}
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                Full Name <span className="text-accent">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full bg-background border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none ${
                  errors.name ? 'border-error focus:border-error' : 'border-card-border focus:border-accent'
                }`}
                aria-required="true"
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                placeholder="e.g. John Doe"
              />
              {errors.name && (
                <p id="name-error" className="text-xs text-error flex items-center mt-1">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  {errors.name}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                Email Address <span className="text-accent">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full bg-background border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none ${
                  errors.email ? 'border-error focus:border-error' : 'border-card-border focus:border-accent'
                }`}
                aria-required="true"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? 'email-error' : undefined}
                placeholder="e.g. john@example.com"
              />
              {errors.email && (
                <p id="email-error" className="text-xs text-error flex items-center mt-1">
                  <AlertCircle className="w-3 h-3 mr-1" />
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          {/* COMPANY & SERVICE GROUP */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Company */}
            <div className="space-y-1.5">
              <label htmlFor="company" className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                Company / Organization
              </label>
              <input
                type="text"
                id="company"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full bg-background border border-card-border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-accent"
                placeholder="e.g. Acme Corp"
              />
            </div>

            {/* Service */}
            <div className="space-y-1.5">
              <label htmlFor="service" className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
                Service Needed
              </label>
              <select
                id="service"
                name="service"
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-background border border-card-border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-accent"
              >
                {servicesOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* BUDGET (OPTIONAL) */}
          <div className="space-y-1.5">
            <label htmlFor="budget" className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
              Project Budget (Optional)
            </label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full bg-background border border-card-border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none focus:border-accent"
            >
              <option value="Under $5,000">Under $5,000</option>
              <option value="$5,000 - $10,000">$5,000 - $10,000</option>
              <option value="$10,000 - $25,000">$10,000 - $25,000</option>
              <option value="$25,000+">$25,000+</option>
            </select>
          </div>

          {/* DESCRIPTION */}
          <div className="space-y-1.5">
            <label htmlFor="description" className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
              Project Details <span className="text-accent">*</span>
            </label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className={`w-full bg-background border rounded-lg px-3.5 py-2.5 text-sm text-foreground focus:outline-none ${
                errors.description ? 'border-error focus:border-error' : 'border-card-border focus:border-accent'
              }`}
              aria-required="true"
              aria-invalid={!!errors.description}
              aria-describedby={errors.description ? 'description-error' : undefined}
              placeholder="Provide a brief description of the technical requirements, stack, load, and timelines..."
            />
            {errors.description && (
              <p id="description-error" className="text-xs text-error flex items-center mt-1">
                <AlertCircle className="w-3 h-3 mr-1" />
                {errors.description}
              </p>
            )}
          </div>

          {/* SUBMIT BUTTON */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full inline-flex items-center justify-center px-6 py-3 border border-transparent text-sm font-semibold rounded-lg text-white bg-accent hover:bg-accent-hover transition-colors shadow-sm disabled:bg-accent/60 disabled:cursor-not-allowed cursor-pointer"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  <span>Processing...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>

        </form>
      )}

    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 space-y-16">
      
      {/* HEADER */}
      <section className="space-y-4 max-w-3xl">
        <p className="text-accent font-mono text-xs tracking-wider uppercase font-semibold">
          Get in Touch
        </p>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
          Let&apos;s Build Something Resilient
        </h1>
        <p className="text-lg text-text-muted leading-relaxed">
          Submit details regarding your backend systems, API builds, or public-sector opportunity evaluations.
        </p>
      </section>

      {/* CORE CONTACT SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Contact details */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-foreground font-mono">
              Contact Details
            </h2>
            <p className="text-sm sm:text-base text-text-muted leading-relaxed">
              Have questions or want to discuss a potential contract? Feel free to contact me via email or reach out on social channels.
            </p>
          </div>

          <div className="space-y-5">
            {/* Email card */}
            <div className="flex items-start space-x-4 bg-card-bg border border-card-border p-4 rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-accent-glow flex items-center justify-center text-accent shrink-0">
                <Mail className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">Email Address</div>
                <a href={`mailto:${personalProfile.email}`} className="text-sm font-semibold text-foreground hover:text-accent transition-colors">
                  {personalProfile.email}
                </a>
              </div>
            </div>

            {/* Location card */}
            <div className="flex items-start space-x-4 bg-card-bg border border-card-border p-4 rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-accent-glow flex items-center justify-center text-accent shrink-0">
                <MapPin className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">Location</div>
                <span className="text-sm font-semibold text-foreground">
                  {personalProfile.location}
                </span>
              </div>
            </div>

            {/* Work preference card */}
            <div className="flex items-start space-x-4 bg-card-bg border border-card-border p-4 rounded-xl">
              <div className="w-9 h-9 rounded-lg bg-accent-glow flex items-center justify-center text-accent shrink-0">
                <Globe className="w-4.5 h-4.5" />
              </div>
              <div className="space-y-0.5">
                <div className="text-[10px] font-mono text-text-muted uppercase tracking-wider">Work Preference</div>
                <span className="text-sm font-semibold text-foreground">
                  {personalProfile.workPreference}
                </span>
              </div>
            </div>
          </div>

          {/* Socials Connection */}
          <div className="space-y-3 pt-4 border-t border-card-border">
            <h3 className="text-xs font-mono font-bold text-foreground uppercase tracking-wider">
              Professional Networks
            </h3>
            <div className="flex items-center space-x-3">
              <a
                href={seoConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-xs font-mono bg-card-bg border border-card-border hover:border-accent px-4 py-2 rounded-lg text-foreground hover:text-accent transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={seoConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-xs font-mono bg-card-bg border border-card-border hover:border-accent px-4 py-2 rounded-lg text-foreground hover:text-accent transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact form with Suspense wrapper to support useSearchParams */}
        <div className="lg:col-span-7">
          <Suspense fallback={
            <div className="bg-card-bg border border-card-border p-8 rounded-xl text-center py-20 flex flex-col items-center justify-center space-y-4">
              <Loader2 className="w-8 h-8 text-accent animate-spin" />
              <p className="text-xs text-text-muted font-mono">Loading form modules...</p>
            </div>
          }>
            <ContactFormContent />
          </Suspense>
        </div>

      </section>

    </div>
  );
}
