import Link from 'next/link';
import { ArrowRight, Gift, CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Give Away Something For Free or Low Ticket $5–$9 — Lead Agent',
  description:
    'Claim your exclusive free resource or grab our low-ticket offer for just $5–$9. No hidden fees, no subscriptions. Instant delivery to your inbox.',
};

const benefits = [
  { title: 'Instant Access', body: 'Delivered to your inbox the moment you sign up. No waiting.' },
  { title: 'Zero Risk', body: 'Completely free or as low as $5–$9. Cancel any time, no questions asked.' },
  { title: '10,000+ Members', body: 'Thousands of founders, builders, and marketers already claimed this.' },
];

const testimonials = [
  { name: 'Sarah K.', role: 'Entrepreneur', quote: 'This completely changed how I approach my business. Worth every penny — and I got it for free!' },
  { name: 'Marcus T.', role: 'Marketing Lead', quote: 'Skeptical at $0 cost, but the value blew me away. Easily a $200 resource.' },
  { name: 'Priya R.', role: 'Founder', quote: 'Grabbed the $9 offer and immediately saw results. Best ROI of the month.' },
];

const checklist = [
  'Step-by-step guide (PDF + video)',
  'Private community access',
  'Weekly live Q&A sessions',
  'Bonus templates & swipe files',
];

export default function Home() {
  return (
    <main className="bg-white text-[#0d253d]">

      {/* ════════════════════════════════════════════
          HERO — Gradient mesh backdrop (design.md)
      ════════════════════════════════════════════ */}
      <section className="stripe-mesh-bg min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6 pt-24 pb-32 text-center">

        {/* Pill tag — micro-cap / subdued indigo */}
        <div
          className="inline-flex items-center gap-2 px-3 py-1 rounded-[9999px] mb-8"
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
          Limited spots available
        </div>

        {/* display-xxl headline — 56px / 300 / -1.4px */}
        <h1
          className="max-w-4xl mx-auto mb-6"
          style={{
            fontSize: 'clamp(36px, 6vw, 56px)',
            fontWeight: 300,
            lineHeight: 1.03,
            letterSpacing: '-1.4px',
            fontFeatureSettings: '"ss01"',
            color: '#0d253d',
          }}
        >
          Give Away Something For Free{' '}
          <span style={{ color: '#533afd' }}>or Low Ticket</span>{' '}
          <span className="whitespace-nowrap">$5–$9</span>
        </h1>

        {/* body-lg sub-headline */}
        <p
          className="max-w-xl mx-auto mb-10"
          style={{
            fontSize: '16px',
            fontWeight: 300,
            lineHeight: 1.4,
            color: '#273951',
            fontFeatureSettings: '"ss01"',
          }}
        >
          Claim an exclusive resource that would normally cost hundreds — completely
          free or for just a small token amount. Pure value, delivered straight to
          your inbox.
        </p>

        {/* CTA row — one filled pill per band (design.md rule) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/form"
            id="hero-cta-primary"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[9999px] bg-[#533afd] text-white text-[16px] font-[400] leading-none hover:bg-[#4434d4] active:bg-[#2e2b8c] transition-colors duration-150 shadow-sm"
            style={{ fontFeatureSettings: '"ss01"' }}
          >
            <Gift className="w-4 h-4" />
            Claim Your Free Gift
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            href="/form"
            id="hero-cta-secondary"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-[9999px] bg-white text-[#533afd] border border-[#533afd] text-[16px] font-[400] leading-none hover:bg-[#b9b9f9]/20 active:bg-[#b9b9f9]/40 transition-colors duration-150"
            style={{ fontFeatureSettings: '"ss01"' }}
          >
            Get it for $5–$9
          </Link>
        </div>

        {/* Micro trust line */}
        <p
          className="mt-5"
          style={{
            fontSize: '13px',
            fontWeight: 400,
            color: '#64748d',
            letterSpacing: '-0.39px',
            fontFeatureSettings: '"tnum"',
          }}
        >
          🔒 No credit card required &nbsp;·&nbsp; Instant delivery &nbsp;·&nbsp; 10,000+ claimed
        </p>
      </section>

      {/* ════════════════════════════════════════════
          CANVAS-SOFT feature band
      ════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#f6f9fc' }} className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Section label */}
          <p
            className="text-center mb-3"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.1px',
              textTransform: 'uppercase',
              color: '#533afd',
              fontFeatureSettings: '"ss01"',
            }}
          >
            What you get
          </p>
          <h2
            className="text-center mb-12"
            style={{
              fontSize: '32px',
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: '-0.64px',
              color: '#0d253d',
              fontFeatureSettings: '"ss01"',
            }}
          >
            Everything in one place
          </h2>

          {/* Benefit cards — card-feature-light */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {benefits.map(({ title, body }) => (
              <div
                key={title}
                className="shadow-stripe-1"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e3e8ee',
                  borderRadius: '12px',
                  padding: '32px',
                }}
              >
                <h3
                  style={{
                    fontSize: '22px',
                    fontWeight: 300,
                    lineHeight: 1.1,
                    letterSpacing: '-0.22px',
                    color: '#0d253d',
                    marginBottom: '12px',
                    fontFeatureSettings: '"ss01"',
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{
                    fontSize: '15px',
                    fontWeight: 300,
                    lineHeight: 1.4,
                    color: '#273951',
                    fontFeatureSettings: '"ss01"',
                  }}
                >
                  {body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          CREAM BAND — warm interlude (card-cream-band)
      ════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#f5e9d4' }} className="py-24 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-16">
          {/* Left copy */}
          <div className="flex-1">
            <p
              className="mb-3"
              style={{
                fontSize: '10px',
                fontWeight: 400,
                letterSpacing: '0.1px',
                textTransform: 'uppercase',
                color: '#533afd',
                fontFeatureSettings: '"ss01"',
              }}
            >
              Included in this offer
            </p>
            <h2
              className="mb-6"
              style={{
                fontSize: '32px',
                fontWeight: 300,
                lineHeight: 1.1,
                letterSpacing: '-0.64px',
                color: '#0d253d',
                fontFeatureSettings: '"ss01"',
              }}
            >
              More value than you'd expect
            </h2>
            <p
              style={{
                fontSize: '16px',
                fontWeight: 300,
                lineHeight: 1.4,
                color: '#273951',
                fontFeatureSettings: '"ss01"',
                marginBottom: '32px',
              }}
            >
              Whether you take the free version or invest $5–$9, you're getting a
              resource that founders and operators have spent months building. No
              fluff, no filler — just the exact frameworks that work.
            </p>
            <Link
              href="/form"
              id="cream-cta"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[9999px] bg-[#533afd] text-white text-[16px] font-[400] leading-none hover:bg-[#4434d4] active:bg-[#2e2b8c] transition-colors duration-150"
              style={{ fontFeatureSettings: '"ss01"' }}
            >
              Claim now
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right checklist — composited "product mockup" card */}
          <div
            className="flex-1 shadow-stripe-2"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e3e8ee',
              borderRadius: '16px',
              padding: '32px',
            }}
          >
            <p
              className="mb-6"
              style={{
                fontSize: '13px',
                fontWeight: 400,
                color: '#64748d',
                letterSpacing: '-0.39px',
                fontFeatureSettings: '"tnum"',
                textTransform: 'uppercase',
              }}
            >
              What's included
            </p>
            <ul className="space-y-4">
              {checklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" style={{ color: '#533afd' }} />
                  <span
                    style={{
                      fontSize: '15px',
                      fontWeight: 300,
                      lineHeight: 1.4,
                      color: '#0d253d',
                      fontFeatureSettings: '"ss01"',
                    }}
                  >
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            {/* Tabular price signal */}
            <div
              className="mt-8 pt-6"
              style={{ borderTop: '1px solid #e3e8ee' }}
            >
              <p
                style={{
                  fontSize: '13px',
                  fontWeight: 400,
                  color: '#64748d',
                  letterSpacing: '-0.39px',
                  fontFeatureSettings: '"tnum"',
                  marginBottom: '4px',
                }}
              >
                Normal value
              </p>
              <p
                className="tnum"
                style={{
                  fontSize: '26px',
                  fontWeight: 300,
                  lineHeight: 1.12,
                  letterSpacing: '-0.26px',
                  color: '#0d253d',
                  textDecoration: 'line-through',
                  fontFeatureSettings: '"tnum"',
                }}
              >
                $297
              </p>
              <p
                className="tnum mt-1"
                style={{
                  fontSize: '26px',
                  fontWeight: 300,
                  lineHeight: 1.12,
                  letterSpacing: '-0.26px',
                  color: '#533afd',
                  fontFeatureSettings: '"tnum"',
                }}
              >
                Free — or $5 to $9
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          TESTIMONIALS — white canvas
      ════════════════════════════════════════════ */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <p
            className="text-center mb-3"
            style={{
              fontSize: '10px',
              fontWeight: 400,
              letterSpacing: '0.1px',
              textTransform: 'uppercase',
              color: '#533afd',
              fontFeatureSettings: '"ss01"',
            }}
          >
            Social proof
          </p>
          <h2
            className="text-center mb-12"
            style={{
              fontSize: '32px',
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: '-0.64px',
              color: '#0d253d',
              fontFeatureSettings: '"ss01"',
            }}
          >
            What people are saying
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {testimonials.map(({ name, role, quote }) => (
              <div
                key={name}
                className="shadow-stripe-1"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e3e8ee',
                  borderRadius: '12px',
                  padding: '32px',
                }}
              >
                <p
                  className="mb-6"
                  style={{
                    fontSize: '15px',
                    fontWeight: 300,
                    lineHeight: 1.4,
                    color: '#273951',
                    fontFeatureSettings: '"ss01"',
                  }}
                >
                  &ldquo;{quote}&rdquo;
                </p>
                <div>
                  <p
                    style={{
                      fontSize: '15px',
                      fontWeight: 400,
                      color: '#0d253d',
                      fontFeatureSettings: '"ss01"',
                    }}
                  >
                    {name}
                  </p>
                  <p
                    style={{
                      fontSize: '13px',
                      fontWeight: 400,
                      color: '#64748d',
                      letterSpacing: '-0.39px',
                      fontFeatureSettings: '"tnum"',
                    }}
                  >
                    {role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          BOTTOM CTA — dark featured band (#1c1e54)
      ════════════════════════════════════════════ */}
      <section
        className="py-24 px-6 text-center"
        style={{ backgroundColor: '#1c1e54' }}
      >
        <div className="max-w-3xl mx-auto">
          <h2
            className="mb-4"
            style={{
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 300,
              lineHeight: 1.15,
              letterSpacing: '-0.96px',
              color: '#ffffff',
              fontFeatureSettings: '"ss01"',
            }}
          >
            Ready to claim yours?
          </h2>
          <p
            className="mb-10"
            style={{
              fontSize: '16px',
              fontWeight: 300,
              lineHeight: 1.4,
              color: '#b9b9f9',
              fontFeatureSettings: '"ss01"',
            }}
          >
            Join 10,000+ who already grabbed this offer. Takes less than 60 seconds.
          </p>

          {/* button-on-dark — white text, navy bg (see design.md) */}
          <Link
            href="/form"
            id="bottom-cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[9999px] bg-white text-[#533afd] text-[16px] font-[400] leading-none hover:bg-[#f6f9fc] active:bg-[#e3e8ee] transition-colors duration-150 shadow-sm"
            style={{ fontFeatureSettings: '"ss01"' }}
          >
            <Gift className="w-4 h-4" />
            Get Instant Access
            <ArrowRight className="w-4 h-4" />
          </Link>

          <p
            className="mt-6 tnum"
            style={{
              fontSize: '13px',
              fontWeight: 400,
              color: '#b9b9f9',
              letterSpacing: '-0.39px',
              fontFeatureSettings: '"tnum"',
            }}
          >
            Free · or $5 · or $9 &nbsp;—&nbsp; you choose
          </p>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          FOOTER — footer-light (design.md)
      ════════════════════════════════════════════ */}
      <footer
        className="bg-white px-6"
        style={{ padding: '64px 24px' }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p
            style={{
              fontSize: '13px',
              fontWeight: 400,
              color: '#64748d',
              letterSpacing: '-0.39px',
              fontFeatureSettings: '"tnum"',
            }}
          >
            © {new Date().getFullYear()} Lead Agent. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map((label) => (
              <a
                key={label}
                href="#"
                style={{
                  fontSize: '13px',
                  fontWeight: 400,
                  color: '#64748d',
                  letterSpacing: '-0.39px',
                  fontFeatureSettings: '"tnum"',
                  textDecoration: 'none',
                }}
                className="hover:text-[#533afd] transition-colors duration-150"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </main>
  );
}
