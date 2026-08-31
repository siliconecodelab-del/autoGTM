import { LeadForm } from '@/components/lead-form';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import type { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Get Started | autoGTM',
  description: 'Fill out the form below to get started with finding customers on autopilot.',
};

export default function FormPage() {
  return (
    <main className="min-h-screen bg-[#f6f9fc]">
      {/* Back nav */}
      <div
        className="max-w-2xl mx-auto px-6 pt-10 pb-2"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 group transition-colors duration-150"
          style={{
            fontSize: '15px',
            fontWeight: 300,
            color: '#533afd',
            fontFeatureSettings: '"ss01"',
            textDecoration: 'none',
          }}
        >
          <ArrowLeft
            className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform duration-150"
          />
          Back to home
        </Link>
      </div>

      {/* Page header */}
      <div className="max-w-2xl mx-auto px-6 pt-10 pb-8 text-center">
        {/* Subdued pill tag */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-[9999px] mb-6"
          style={{
            backgroundColor: '#b9b9f9',
            color: '#4434d4',
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.1px',
            textTransform: 'uppercase',
            fontFeatureSettings: '"ss01"',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#533afd] inline-block" />
          autoGTM Onboarding
        </div>

        <h1
          className="mb-3"
          style={{
            fontSize: 'clamp(28px, 4vw, 40px)',
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: '-0.64px',
            color: '#0d253d',
            fontFeatureSettings: '"ss01"',
          }}
        >
          Get Started with autoGTM
        </h1>
        <p
          style={{
            fontSize: '16px',
            fontWeight: 300,
            lineHeight: 1.4,
            color: '#273951',
            fontFeatureSettings: '"ss01"',
          }}
        >
          Fill out the form below to get started. Our team of GTM specialists will build you a custom autopilot roadmap.
        </p>
      </div>

      {/* Form card — card-feature-light */}
      <div className="max-w-2xl mx-auto px-4 pb-24">
        <div
          className="shadow-stripe-2"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e3e8ee',
            borderRadius: '12px',
            padding: '32px',
          }}
        >
          <Suspense fallback={<div className="text-center py-8 text-[#64748d]">Loading onboarding form...</div>}>
            <LeadForm />
          </Suspense>
        </div>

        {/* Trust line */}
        <p
          className="text-center mt-6 tnum"
          style={{
            fontSize: '13px',
            fontWeight: 400,
            color: '#64748d',
            letterSpacing: '-0.39px',
            fontFeatureSettings: '"tnum"',
          }}
        >
          🔒 Secure form &nbsp;·&nbsp; Response within 48 hours &nbsp;·&nbsp; Custom GTM audit
        </p>
      </div>
    </main>
  );
}
