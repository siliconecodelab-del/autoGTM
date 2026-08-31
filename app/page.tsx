import Link from 'next/link';
import { ArrowRight, Calendar, CheckCircle2 } from 'lucide-react';
import type { Metadata } from 'next';
import { HeroForm } from '@/components/hero-form';

export const metadata: Metadata = {
  title: 'Go to Market, Built to Scale, AI Native — autoGTM',
  description:
    'We design, build and operate composable GTM and CRM systems for B2B startups, scale-ups and funds. Best-in-class tools like Attio, Clay and lemlist, assembled into one stack and structured for AI agents.',
};

const services = [
  {
    title: 'CRM Migrations',
    body: 'From legacy tools like HubSpot or Salesforce to modern, scalable CRM systems built on Attio — zero data loss, full automation continuity.',
  },
  {
    title: 'GTM Systems',
    body: 'Design and implement your full revenue engine. Clean data model, structured workflows, and a stack that compounds as you grow.',
  },
  {
    title: 'App Integrations',
    body: 'Turn disconnected tools into one system. Clay, lemlist, Segment, Zapier and more, wired together so data flows and deals move automatically.',
  },
];

const testimonials = [
  {
    name: 'Maxime Horbez',
    role: 'Blue Foxes',
    quote:
      'They have been efficient, responsive, and really adapted to how our business needs. It also helps that they are just great people to work with.',
  },
  {
    name: 'Antoine Ménager',
    role: 'Equos',
    quote:
      'Super efficient work on a lemlist, Attio, N8N and AI automation integration. The sales pipeline is now almost fully automated for a solo founder managing the entire outbound prospecting pipeline.',
  },
  {
    name: 'Xavier Menchez',
    role: 'Clarifeye',
    quote:
      'They provided a strong custom GTM infrastructure in a few weeks. Proactive and reactive through the entire iteration process. Highly recommended.',
  },
];

const phases = [
  { phase: 'Phase 1', label: 'Discovery', body: 'Stakeholder workshops, user interviews and goals alignment to understand your revenue motion.' },
  { phase: 'Phase 2', label: 'Audit & Mapping', body: 'Deep review of workflows, CRM structure, data model and existing integrations.' },
  { phase: 'Phase 3', label: 'Roadmap', body: 'Design the target architecture, automation plan and implementation priorities.' },
  { phase: 'Phase 4', label: 'Build', body: 'Configure CRM, implement workflows and integrate your full GTM stack.' },
  { phase: 'Phase 5', label: 'Enablement', body: 'Train teams, deliver playbooks and ensure real adoption across departments.' },
  { phase: 'Phase 6', label: 'Ongoing Partnership', body: 'Continuous improvement, strategic support and long-term GTM evolution.' },
];

const faqs = [
  {
    q: 'What exactly do you do?',
    a: 'We design, build and operate composable GTM and CRM systems for B2B startups, scale-ups and funds — using best-in-class tools like Attio, Clay and lemlist, assembled into one stack and structured for AI agents.',
  },
  {
    q: 'What does "AI-ready" actually mean for our GTM?',
    a: 'AI agents are only as good as the data they can read. We build systems yours can actually use — clean records, live context, and structured pipelines that move automatically.',
  },
  {
    q: 'Who do you work with?',
    a: 'Startups, scale-ups and funds at every stage — from founder-led sales to multi-team RevOps. If you\'re growing and your stack is holding you back, we can help.',
  },
  {
    q: 'What tools do you work with?',
    a: 'Attio, Clay, lemlist, Segment, Zapier, Make, N8N, Typeform, Clearbit, Slack and more. We compose stacks — we don\'t push a single platform.',
  },
];

export default function Home() {
  return (
    <main className="bg-white text-[#0d253d]">

      {/* ════════════════════════════════════════════
          HERO — Gradient mesh backdrop (design.md)
      ════════════════════════════════════════════ */}
      <section className="stripe-mesh-bg min-h-[calc(100vh-64px)] flex flex-col items-center justify-center px-6 pt-24 pb-32 text-center">

        {/* Pill tag — Elite Partner badge */}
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
          1st · Attio Expert Partner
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
          Go to market.{' '}
          <span style={{ color: '#533afd' }}>Built to scale.</span>{' '}
          <span className="whitespace-nowrap">AI native.</span>
        </h1>

        {/* body-lg sub-headline */}
        <p
          className="max-w-xl mx-auto mb-4"
          style={{
            fontSize: '16px',
            fontWeight: 300,
            lineHeight: 1.4,
            color: '#273951',
            fontFeatureSettings: '"ss01"',
          }}
        >
          We assemble and operate the CRM and GTM stack behind high-growth startups,
          scale-ups and funds — one system, best-in-class tools, structured for the agentic era.
        </p>

        <HeroForm />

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
          🌍 Working with startups, scale-ups and funds worldwide &nbsp;·&nbsp; Partnering with AI-native platforms
        </p>
      </section>

      {/* ════════════════════════════════════════════
          CANVAS-SOFT feature band — What we deliver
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
            What we deliver
          </p>
          <h2
            className="text-center mb-4"
            style={{
              fontSize: '32px',
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: '-0.64px',
              color: '#0d253d',
              fontFeatureSettings: '"ss01"',
            }}
          >
            The best GTM teams don&apos;t buy a platform. They compose one.
          </h2>
          <p
            className="text-center mb-12 max-w-xl mx-auto"
            style={{
              fontSize: '15px',
              fontWeight: 300,
              lineHeight: 1.5,
              color: '#273951',
              fontFeatureSettings: '"ss01"',
            }}
          >
            We assemble best-in-class tools instead of forcing all-in-one platforms —
            structured so your team and your agents always work from the same source of truth.
          </p>

          {/* Service cards — card-feature-light */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {services.map(({ title, body }) => (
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
          CREAM BAND — Agentic era message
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
              Built for the agentic era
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
              Structured for humans. Ready for agents.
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
              AI agents are only as good as the data they can read.
              We build systems yours can actually use — clean records, live context,
              and pipelines that move automatically whether you&apos;re at your desk or not.
            </p>
            <Link
              href="/form"
              id="cream-cta"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-[9999px] bg-[#533afd] text-white text-[16px] font-[400] leading-none hover:bg-[#4434d4] active:bg-[#2e2b8c] transition-colors duration-150"
              style={{ fontFeatureSettings: '"ss01"' }}
            >
              Book a call
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Right checklist — system pillars */}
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
              What we build into every system
            </p>
            <ul className="space-y-4">
              {[
                'Clean data, not a graveyard — structured records your team and agents can rely on',
                'Context that stays live — emails, calls, product usage and enrichment, always in sync',
                'Pipeline that moves itself — enrichment, scoring, routing and outreach, wired end to end',
                'Systems that compound — designed to scale as your GTM motion matures',
              ].map((item) => (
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

            {/* Stack signal */}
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
                Tools we compose
              </p>
              <p
                style={{
                  fontSize: '15px',
                  fontWeight: 300,
                  lineHeight: 1.4,
                  color: '#0d253d',
                  fontFeatureSettings: '"ss01"',
                }}
              >
                Attio · Clay · lemlist · Segment · Zapier · Make · N8N · and more
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════
          HOW WE WORK — white canvas, 6-phase process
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
            How we build your GTM system
          </p>
          <h2
            className="text-center mb-4"
            style={{
              fontSize: '32px',
              fontWeight: 300,
              lineHeight: 1.1,
              letterSpacing: '-0.64px',
              color: '#0d253d',
              fontFeatureSettings: '"ss01"',
            }}
          >
            A structured process from audit to full operational autonomy
          </h2>
          <p
            className="text-center mb-12 max-w-xl mx-auto"
            style={{
              fontSize: '15px',
              fontWeight: 300,
              lineHeight: 1.5,
              color: '#273951',
              fontFeatureSettings: '"ss01"',
            }}
          >
            We don&apos;t just configure tools. We design systems built to last — then stay as your long-term GTM partner.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {phases.map(({ phase, label, body }) => (
              <div
                key={phase}
                className="shadow-stripe-1"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e3e8ee',
                  borderRadius: '12px',
                  padding: '28px',
                }}
              >
                <p
                  style={{
                    fontSize: '10px',
                    fontWeight: 400,
                    letterSpacing: '0.1px',
                    textTransform: 'uppercase',
                    color: '#533afd',
                    fontFeatureSettings: '"ss01"',
                    marginBottom: '8px',
                  }}
                >
                  {phase}
                </p>
                <h3
                  style={{
                    fontSize: '18px',
                    fontWeight: 400,
                    lineHeight: 1.1,
                    letterSpacing: '-0.18px',
                    color: '#0d253d',
                    marginBottom: '10px',
                    fontFeatureSettings: '"ss01"',
                  }}
                >
                  {label}
                </h3>
                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 300,
                    lineHeight: 1.5,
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
          TESTIMONIALS — canvas-soft band
      ════════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#f6f9fc' }} className="py-24 px-6">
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
            Reviews from our customers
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
            We built it for them. We can build it for you.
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
          FAQ — white canvas
      ════════════════════════════════════════════ */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-3xl mx-auto">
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
            FAQs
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
            Clearing doubts and concerns.
          </h2>

          <div className="space-y-6">
            {faqs.map(({ q, a }) => (
              <div
                key={q}
                style={{
                  borderBottom: '1px solid #e3e8ee',
                  paddingBottom: '24px',
                }}
              >
                <p
                  className="mb-2"
                  style={{
                    fontSize: '17px',
                    fontWeight: 400,
                    color: '#0d253d',
                    fontFeatureSettings: '"ss01"',
                  }}
                >
                  {q}
                </p>
                <p
                  style={{
                    fontSize: '15px',
                    fontWeight: 300,
                    lineHeight: 1.5,
                    color: '#273951',
                    fontFeatureSettings: '"ss01"',
                  }}
                >
                  {a}
                </p>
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
            Ready to go to market?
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
            Book your free discovery call and get a tailored plan in 48h. No fluff, just results.
          </p>

          {/* button-on-dark — white text, navy bg (see design.md) */}
          <Link
            href="/form"
            id="bottom-cta"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-[9999px] bg-white text-[#533afd] text-[16px] font-[400] leading-none hover:bg-[#f6f9fc] active:bg-[#e3e8ee] transition-colors duration-150 shadow-sm"
            style={{ fontFeatureSettings: '"ss01"' }}
          >
            <Calendar className="w-4 h-4" />
            Book a free discovery call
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
            Tailored plan delivered in 48h &nbsp;—&nbsp; no fluff, just results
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
            © {new Date().getFullYear()} autoGTM. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Website', 'Contact', 'Legal'].map((label) => (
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
