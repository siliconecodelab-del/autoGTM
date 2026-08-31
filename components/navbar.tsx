'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Zap, Menu, X, Calendar } from 'lucide-react';
import { useState } from 'react';

/**
 * Stripe nav-bar-on-mesh — design.md
 * bg #ffffff · text #0d253d · padding 16px 24px
 * Logo left · links centre · sign-in + filled pill CTA right
 */
const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/form' },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-50 w-full"
      style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e3e8ee',
        boxShadow: 'rgba(0,55,112,0.06) 0 1px 0',
      }}
    >
      <div
        className="max-w-5xl mx-auto flex items-center justify-between"
        style={{ padding: '16px 24px', height: '64px' }}
      >
        {/* ── Logo wordmark ── */}
        <Link
          href="/"
          className="flex items-center gap-2 shrink-0"
          style={{ textDecoration: 'none' }}
        >
          {/* Indigo pill icon */}
          <span
            className="flex items-center justify-center w-7 h-7 rounded-[9999px]"
            style={{ backgroundColor: '#533afd' }}
          >
            <Zap className="w-3.5 h-3.5 text-white" />
          </span>
          <span
            style={{
              fontSize: '15px',
              fontWeight: 400,
              color: '#0d253d',
              fontFeatureSettings: '"ss01"',
              letterSpacing: '-0.2px',
            }}
          >
            auto<span style={{ color: '#533afd' }}>GTM</span>
          </span>
        </Link>

        {/* ── Desktop nav links ── */}
        <div className="hidden sm:flex items-center gap-1">
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontSize: '15px',
                fontWeight: 300,
                fontFeatureSettings: '"ss01"',
                textDecoration: 'none',
                padding: '6px 12px',
                borderRadius: '4px',   // rounded.xs per design.md nav
                color: pathname === href ? '#533afd' : '#61718a',
                backgroundColor: pathname === href ? '#b9b9f9' + '33' : 'transparent',
                transition: 'color 150ms, background-color 150ms',
              }}
              className="hover:text-[#533afd] hover:bg-[#b9b9f9]/20"
            >
              {label}
            </Link>
          ))}
        </div>

        {/* ── Desktop right side: sign-in link + single pill CTA ── */}
        <div className="hidden sm:flex items-center gap-4">
          {/* link-on-light */}
          <Link
            href="/form"
            style={{
              fontSize: '15px',
              fontWeight: 300,
              color: '#533afd',
              fontFeatureSettings: '"ss01"',
              textDecoration: 'none',
            }}
            className="hover:underline underline-offset-4"
          >
            Contact
          </Link>

          {/* button-primary-pill — ONE per nav band */}
          <Link
            href="/form"
            id="nav-cta"
            className="inline-flex items-center gap-2 transition-colors duration-150"
            style={{
              backgroundColor: '#533afd',
              color: '#ffffff',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: 1,
              fontFeatureSettings: '"ss01"',
              borderRadius: '9999px',
              padding: '8px 16px',
              textDecoration: 'none',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4434d4')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#533afd')}
          >
            <Calendar className="w-4 h-4" />
            Book a call
          </Link>
        </div>

        {/* ── Mobile hamburger ── */}
        <button
          className="sm:hidden flex items-center justify-center w-9 h-9 rounded-[4px] transition-colors duration-150"
          style={{ color: '#61718a' }}
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {mobileOpen
            ? <X className="w-5 h-5" />
            : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      {mobileOpen && (
        <div
          style={{
            borderTop: '1px solid #e3e8ee',
            backgroundColor: '#ffffff',
            padding: '16px 24px',
          }}
          className="sm:hidden flex flex-col gap-2"
        >
          {navLinks.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMobileOpen(false)}
              style={{
                fontSize: '15px',
                fontWeight: 300,
                fontFeatureSettings: '"ss01"',
                color: pathname === href ? '#533afd' : '#0d253d',
                textDecoration: 'none',
                padding: '10px 12px',
                borderRadius: '4px',
                backgroundColor: pathname === href ? '#b9b9f920' : 'transparent',
              }}
            >
              {label}
            </Link>
          ))}

          {/* Mobile pill CTA */}
          <Link
            href="/form"
            onClick={() => setMobileOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2"
            style={{
              backgroundColor: '#533afd',
              color: '#ffffff',
              fontSize: '16px',
              fontWeight: 400,
              lineHeight: 1,
              fontFeatureSettings: '"ss01"',
              borderRadius: '9999px',
              padding: '10px 16px',
              textDecoration: 'none',
            }}
          >
            <Calendar className="w-4 h-4" />
            Book a call
          </Link>
        </div>
      )}
    </nav>
  );
}
