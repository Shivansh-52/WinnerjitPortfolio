import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-pure-white px-4 py-20">
      <div className="max-w-md text-center space-y-5">
        <div className="font-display text-6xl font-bold text-royal-blue">
          404
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-midnight-navy">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-slate-grey">
          The page you are looking for may have moved or is no longer published.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-royal-blue px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-midnight-navy hover:bg-ice-white"
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
