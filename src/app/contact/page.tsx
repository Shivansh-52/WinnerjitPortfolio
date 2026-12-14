"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Building2,
  Calendar,
  CheckCircle2,
  Gift,
  Mail,
  MessageSquare,
  Send,
  ShieldCheck,
  Tag,
  User,
} from "lucide-react";
import { BRAND, CONTACT_SUBJECTS } from "@/data/portfolio";

function ContactFormContent() {
  const searchParams = useSearchParams();
  const initialOffer = searchParams.get("offer") || "";
  const initialTopic = searchParams.get("topic") || "";
  const initialEmail = searchParams.get("email") || "";

  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialEmail);
  const [company, setCompany] = useState("");
  const [subject, setSubject] = useState(
    initialOffer
      ? "Spin & Win Offer Redemption"
      : initialTopic && CONTACT_SUBJECTS.includes(initialTopic)
      ? initialTopic
      : CONTACT_SUBJECTS[0]
  );
  const [message, setMessage] = useState(
    initialOffer
      ? `I would like to redeem: ${initialOffer}.\n\nHere is a brief overview of my business / challenge:`
      : ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (initialOffer) {
      setSubject("Spin & Win Offer Redemption");
    }
    if (initialEmail) {
      setEmail(initialEmail);
    }
  }, [initialOffer, initialEmail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          subject,
          offer: initialOffer || undefined,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }

      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="py-16 sm:py-24 bg-gradient-to-b from-ice-white/80 via-pure-white to-pure-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-royal-blue rounded-full" />
              <span className="text-xs font-bold tracking-[0.24em] text-royal-blue uppercase">
                Contact
              </span>
              <span className="h-[2px] w-8 bg-royal-blue rounded-full" />
            </div>

            <h1 className="font-display text-4xl sm:text-5xl font-bold text-midnight-navy leading-tight">
              Let&apos;s Build Something{" "}
              <span className="relative inline-block text-royal-blue">
                Together
                <span className="absolute left-0 right-0 -bottom-1 h-1 rounded-full bg-accent-orange" />
              </span>
            </h1>

            <div className="space-y-3 text-base text-slate-grey leading-relaxed">
              <p>
                You don&apos;t need a detailed specification, a technology
                roadmap or even a fully developed idea.
              </p>
              <p>
                Perhaps you have a business challenge that keeps coming back.
                Perhaps you&apos;re curious about what AI could do for your
                organization. Perhaps you&apos;re building something new and
                need someone to challenge your thinking.
              </p>
              <p className="font-semibold text-midnight-navy">
                Whatever stage you&apos;re at, let&apos;s have a conversation.
              </p>
            </div>

            {/* Verified Availability & Engagement Details */}
            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-midnight-navy">
                    Availability
                  </div>
                  <p className="text-sm text-slate-grey">
                    Open for strategic consultations, AI assessments, advisory,
                    workshops, and speaking engagements.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-midnight-navy">
                    Venture &amp; Implementation Partner
                  </div>
                  <p className="text-sm text-slate-grey">
                    {BRAND.company} &mdash; Technology consulting, business
                    solutions, and product development.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-blue/10 text-royal-blue">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-midnight-navy">
                    Direct &amp; Confidential
                  </div>
                  <p className="text-sm text-slate-grey">
                    Every inquiry is reviewed personally. Share as much or as
                    little context as you have right now.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl bg-pure-white border border-slate-200/80 shadow-soft p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-royal-blue/10 text-royal-blue">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-midnight-navy">
                    Thank You for Reaching Out
                  </h2>
                  <p className="text-sm sm:text-base text-slate-grey max-w-md mx-auto">
                    Your inquiry regarding{" "}
                    <span className="font-semibold text-midnight-navy">
                      {subject}
                    </span>{" "}
                    has been received. Winnerjit will follow up with you
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setCompany("");
                      setMessage("");
                    }}
                    className="mt-4 inline-flex items-center gap-2 rounded-xl border border-royal-blue/30 px-5 py-2.5 text-sm font-semibold text-royal-blue hover:bg-ice-white transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="font-display text-2xl font-bold text-midnight-navy">
                      Send a Message
                    </h2>
                    {initialOffer && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 border border-amber-200 px-3 py-1 text-xs font-semibold text-amber-800">
                        <Gift className="w-3.5 h-3.5" />
                        {initialOffer}
                      </span>
                    )}
                  </div>

                  {error && (
                    <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                      {error}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-midnight-navy mb-1.5"
                      >
                        Your Name *
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-midnight-navy mb-1.5"
                      >
                        Your Email *
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@company.com"
                          className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-semibold text-midnight-navy mb-1.5"
                      >
                        Company / Organization
                      </label>
                      <div className="relative">
                        <Building2 className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          id="contact-company"
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Optional"
                          className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-subject"
                        className="block text-xs font-semibold text-midnight-navy mb-1.5"
                      >
                        Service Interest *
                      </label>
                      <div className="relative">
                        <Tag className="w-4 h-4 text-slate-grey absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <select
                          id="contact-subject"
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none transition-colors"
                        >
                          {CONTACT_SUBJECTS.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-midnight-navy mb-1.5"
                    >
                      Your Message *
                    </label>
                    <div className="relative">
                      <MessageSquare className="w-4 h-4 text-slate-grey absolute left-3.5 top-4" />
                      <textarea
                        id="contact-message"
                        required
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell me about the business problem, idea, or question you'd like to explore..."
                        className="w-full rounded-xl border border-slate-200 bg-ice-white/40 pl-10 pr-4 py-3 text-sm text-midnight-navy focus:border-royal-blue focus:bg-pure-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-royal-blue px-6 py-3.5 text-sm sm:text-base font-semibold text-pure-white shadow-soft hover:bg-royal-blue/90 disabled:opacity-60 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    {submitting ? "Sending Message..." : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-pure-white text-slate-grey text-sm">
          Loading contact form...
        </div>
      }
    >
      <ContactFormContent />
    </Suspense>
  );
}
