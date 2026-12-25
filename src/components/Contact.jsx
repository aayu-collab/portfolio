import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  Send,
  Sparkles,
} from 'lucide-react';
import SectionHeading from './ui/SectionHeading';
import SpotlightCard from './ui/SpotlightCard';
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from './ui/BrandIcons';
import { PERSONAL_INFO } from '../data/portfolioData';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (_) {}
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please write a message of at least 10 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status.type !== 'idle' && status.type !== 'sending') {
      setStatus({ type: 'idle', message: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({
        type: 'error',
        message:
          'Email service is not configured yet. Please set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, and VITE_EMAILJS_PUBLIC_KEY in your .env file, or reach out directly via LinkedIn.',
      });
      return;
    }

    setStatus({ type: 'sending', message: '' });

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name.trim(),
          from_email: formData.email.trim(),
          reply_to: formData.email.trim(),
          subject: formData.subject.trim(),
          message: formData.message.trim(),
          to_name: PERSONAL_INFO.name,
        },
        { publicKey }
      );

      setStatus({
        type: 'success',
        message:
          'Thank you for reaching out! Your message has been sent successfully, and I will get back to you soon.',
      });
      setFormData(INITIAL_FORM);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus({
        type: 'error',
        message:
          'Unable to send your message right now. Please try again in a moment or connect directly via LinkedIn.',
      });
    }
  };

  const isSending = status.type === 'sending';

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          highlight="Impactful"
          subtitle="Open to software engineering internships, project collaborations, and technical conversations."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Context Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 min-w-0 space-y-6"
          >
            <SpotlightCard className="p-6 sm:p-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#748563]/20 border border-[#99ab87]/35 text-xs font-mono text-[#b7c7a7] mb-5">
                <Sparkles className="w-3.5 h-3.5 text-[#C4AF81]" />
                <span>Open to Opportunities</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-[#F3EFE2]">
                Reach Out Anytime
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#cdc7b5] leading-relaxed">
                Whether you&apos;re a recruiter looking for a driven CSE intern, a
                fellow developer interested in collaborating on AI/ML or full-stack
                projects, or just want to say hello—feel free to drop a message.
              </p>

              <div className="mt-6 space-y-4 pt-6 border-t border-[#F3EFE2]/10">
                <div className="flex items-center gap-3.5 text-sm text-[#F3EFE2]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C4AF81]/15 border border-[#C4AF81]/30 text-[#C4AF81]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-xs font-mono text-[#96998a]">
                      Location
                    </span>
                    <span>{PERSONAL_INFO.location} &bull; IMSEC, AKTU</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 text-sm text-[#F3EFE2]">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#748563]/20 border border-[#748563]/35 text-[#99ab87]">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs font-mono text-[#96998a]">
                        Direct Email
                      </span>
                      <a
                        href={`mailto:${PERSONAL_INFO.email}`}
                        className="block truncate text-[#F3EFE2] hover:text-[#C4AF81] transition-colors"
                      >
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#F3EFE2]/15 bg-[#0b1913]/50 px-2.5 py-1.5 text-xs font-mono text-[#cdc7b5] hover:border-[#C4AF81]/50 hover:text-[#F3EFE2] transition-colors"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#99ab87]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Quick Social Buttons */}
              <div className="mt-8 pt-6 border-t border-[#F3EFE2]/10">
                <span className="block text-xs font-mono uppercase tracking-wider text-[#96998a] mb-3">
                  Social &amp; Coding Profiles
                </span>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={PERSONAL_INFO.profiles.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#F3EFE2]/15 bg-[#0b1913]/45 px-3.5 py-2 text-xs font-medium text-[#F3EFE2] hover:border-[#C4AF81]/50 hover:bg-[#C4AF81]/10 transition-colors"
                  >
                    <LinkedInIcon className="w-4 h-4 text-[#C4AF81]" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.profiles.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#F3EFE2]/15 bg-[#0b1913]/45 px-3.5 py-2 text-xs font-medium text-[#F3EFE2] hover:border-[#99ab87]/50 hover:bg-[#748563]/15 transition-colors"
                  >
                    <GitHubIcon className="w-4 h-4 text-[#99ab87]" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PERSONAL_INFO.profiles.leetcode}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#F3EFE2]/15 bg-[#0b1913]/45 px-3.5 py-2 text-xs font-medium text-[#F3EFE2] hover:border-[#C4AF81]/50 hover:bg-[#C4AF81]/10 transition-colors"
                  >
                    <LeetCodeIcon className="w-4 h-4 text-[#ddd0b0]" />
                    <span>LeetCode</span>
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-7 min-w-0"
          >
            <SpotlightCard className="p-6 sm:p-8 lg:p-10">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[#cdc7b5] mb-2"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      autoComplete="name"
                      aria-invalid={Boolean(errors.name)}
                      className={`w-full rounded-xl border bg-[#0b1913]/55 px-4 py-3 text-sm text-[#F3EFE2] placeholder:text-[#96998a]/70 focus:outline-none focus:ring-2 transition-all ${
                        errors.name
                          ? 'border-rose-500/60 focus:ring-rose-500/40'
                          : 'border-[#F3EFE2]/15 focus:border-[#C4AF81]/70 focus:ring-[#C4AF81]/30'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#cdc7b5] mb-2"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      autoComplete="email"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full rounded-xl border bg-[#0b1913]/55 px-4 py-3 text-sm text-[#F3EFE2] placeholder:text-[#96998a]/70 focus:outline-none focus:ring-2 transition-all ${
                        errors.email
                          ? 'border-rose-500/60 focus:ring-rose-500/40'
                          : 'border-[#F3EFE2]/15 focus:border-[#C4AF81]/70 focus:ring-[#C4AF81]/30'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-[#cdc7b5] mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Internship opportunity / Project collaboration"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full rounded-xl border bg-[#0b1913]/55 px-4 py-3 text-sm text-[#F3EFE2] placeholder:text-[#96998a]/70 focus:outline-none focus:ring-2 transition-all ${
                      errors.subject
                        ? 'border-rose-500/60 focus:ring-rose-500/40'
                        : 'border-[#F3EFE2]/15 focus:border-[#C4AF81]/70 focus:ring-[#C4AF81]/30'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#cdc7b5] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about the role, project, or idea you'd like to discuss..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full rounded-xl border bg-[#0b1913]/55 px-4 py-3 text-sm text-[#F3EFE2] placeholder:text-[#96998a]/70 focus:outline-none focus:ring-2 transition-all resize-y ${
                      errors.message
                        ? 'border-rose-500/60 focus:ring-rose-500/40'
                        : 'border-[#F3EFE2]/15 focus:border-[#C4AF81]/70 focus:ring-[#C4AF81]/30'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                  )}
                </div>

                {/* Status Feedback */}
                {status.type === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 rounded-xl border border-[#99ab87]/40 bg-[#748563]/20 p-4 text-sm text-[#F3EFE2]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-[#99ab87] shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.type === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200"
                  >
                    <AlertCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <span>{status.message}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSending}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#C4AF81] via-[#d3bf92] to-[#9A7E3B] px-7 py-3.5 text-sm font-semibold text-[#0b1913] shadow-[0_0_28px_-6px_rgba(196,175,129,0.55)] hover:brightness-105 disabled:opacity-60 disabled:cursor-not-allowed transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F3EFE2]"
                >
                  {isSending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
