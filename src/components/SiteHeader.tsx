"use client";
import Link from "next/link";
import { useState } from "react";

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      <div className="flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">S</span>
          </div>
          <span className="text-xl font-bold text-ink-800">SalvaMedic</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center justify-center gap-6 text-sm text-ink-600">
          <Link href="/providers" className="hover:text-brand-600 transition-colors font-medium">
            Providers
          </Link>
          <Link href="/packages" className="hover:text-brand-600 transition-colors font-medium">
            Packages
          </Link>
          <Link href="/doctors" className="hover:text-brand-600 transition-colors font-medium">
            Doctors
          </Link>
          <Link href="/trust-center" className="hover:text-brand-600 transition-colors font-medium">
            Trust
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-4">
          {/* Language Selector */}
          <div className="hidden sm:flex items-center gap-2">
            <button className="flex items-center gap-1 text-sm text-ink-600 hover:text-brand-600 transition-colors">
              <GlobeIcon />
              EN
            </button>
          </div>

          {/* User Menu */}
          <div className="hidden sm:flex items-center gap-2">
            <Link href="/account" className="btn-ghost text-sm">
              Sign In
            </Link>
            <Link href="/packages" className="btn text-sm">
              Get Quote
            </Link>
          </div>

          {/* Compare Cart */}
          <Link href="/compare" className="relative p-2 text-ink-600 hover:text-brand-600 transition-colors">
            <CompareIcon />
            <span className="absolute -top-1 -right-1 bg-brand-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              1
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-ink-600 hover:text-brand-600 transition-colors"
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden mt-4 pb-4 border-t border-slate-200">
          <nav className="flex flex-col gap-2 pt-4">
            <Link 
              href="/providers" 
              className="px-4 py-2 text-ink-600 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Providers
            </Link>
            <Link 
              href="/packages" 
              className="px-4 py-2 text-ink-600 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Packages
            </Link>
            <Link 
              href="/doctors" 
              className="px-4 py-2 text-ink-600 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Doctors
            </Link>
            <Link 
              href="/trust-center" 
              className="px-4 py-2 text-ink-600 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Trust
            </Link>
            <div className="border-t border-slate-200 mt-2 pt-2">
              <Link 
                href="/account" 
                className="block px-4 py-2 text-ink-600 hover:text-brand-600 hover:bg-slate-50 rounded-lg transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Sign In
              </Link>
              <Link 
                href="/packages" 
                className="block mx-4 mt-2 btn text-center"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

function CompareIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}


