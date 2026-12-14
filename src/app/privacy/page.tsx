import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BRAND } from "@/data/portfolio";

export default function PrivacyPage() {
  return (
    <div className="py-16 sm:py-24 bg-pure-white min-h-[70vh]">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 space-y-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-royal-blue hover:text-midnight-navy transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-midnight-navy">
          Privacy Policy
        </h1>

        <div className="space-y-4 text-sm sm:text-base text-slate-grey leading-relaxed">
          <p>
            This portfolio website for {BRAND.name} respects your privacy. Any
            information submitted through the dedicated Contact page (such as
            your name, email address, company name, and inquiry message) is used
            solely to respond to your consultation or collaboration request.
          </p>
          <p>
            Submitted inquiry details are not sold, rented, or shared with
            unrelated third parties for marketing purposes.
          </p>
        </div>
      </div>
    </div>
  );
}
