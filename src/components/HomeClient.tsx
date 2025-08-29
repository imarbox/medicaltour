"use client";
import { useState } from "react";
import Link from "next/link";
import SearchBar from "@/components/SearchBar";
import AnimatedCounter from "@/components/AnimatedCounter";
import { MediaCard } from "@/components/MediaCard";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import { LeadDrawer } from "@/components/LeadDrawer";
import BookingModal from "@/components/BookingModal";

interface HomeClientProps {
  packages: any[];
  providers: any[];
}

const statistics = [
  { number: 10, suffix: "+", label: "Years Experience" },
  { number: 15, suffix: "+", label: "Medical Areas" },
  { number: 95, suffix: "%", label: "Patient Satisfaction" },
  { number: 98, suffix: "%", label: "Success Rate" }
];

const quickCategories = [
  { title: "Dentistry", price: "From €700", icon: "🦷", img: "https://images.unsplash.com/photo-1520012218364-1bdda3b9d64f?q=80&w=1000&auto=format&fit=crop" },
  { title: "Hair Transplant", price: "From €1,500", icon: "💇‍♂️", img: "https://images.unsplash.com/photo-1591195853828-11db57a95f5b?q=80&w=1000&auto=format&fit=crop" },
  { title: "Rhinoplasty", price: "From €2,000", icon: "👃", img: "https://images.unsplash.com/photo-1606813907291-76c8448f29de?q=80&w=1000&auto=format&fit=crop" },
  { title: "Eye Care", price: "From €800", icon: "👁️", img: "https://images.unsplash.com/photo-1559087867-ce4c91325525?q=80&w=1000&auto=format&fit=crop" },
  { title: "Skin Care", price: "From €350", icon: "✨", img: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=1000&auto=format&fit=crop" },
  { title: "Cardiology", price: "From €3,000", icon: "❤️", img: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=1000&auto=format&fit=crop" },
  { title: "Orthopedics", price: "From €2,500", icon: "🦴", img: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?q=80&w=1000&auto=format&fit=crop" },
  { title: "Neurology", price: "From €4,000", icon: "🧠", img: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=1000&auto=format&fit=crop" },
];

const advancedTreatments = [
  { title: "Teeth Whitening", price: "€450", img: "https://images.unsplash.com/photo-1504439468489-c8920d796a29?q=80&w=1600&auto=format&fit=crop", bullets:["Long‑lasting, natural results","Safe whitening protocols"], cta: "Book Now" },
  { title: "Hair Transplant Istanbul", price: "€1,500", img: "https://images.unsplash.com/photo-1591195853828-11db57a95f5b?q=80&w=1600&auto=format&fit=crop", bullets:["FUE/DHI techniques","Pain‑managed comfortable care"], cta: "Book Now" },
  { title: "Microneedling", price: "€350", img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1600&auto=format&fit=crop", bullets:["Skin texture renewal","Minimal downtime"], cta: "Book Now" },
  { title: "Beard Transplant", price: "€1,000", img: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1600&auto=format&fit=crop", bullets:["Natural density","Dedicated recovery support"], cta: "Book Now" },
];

const featuredProviders = [
  { name: "Dr. Sarah Johnson", city: "Istanbul", country: "Turkey", langs: "EN/TR", rating: 4.8, href: "/providers", avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=150&auto=format&fit=crop" },
  { name: "Dr. Michael Chen", city: "Istanbul", country: "Turkey", langs: "EN/TR", rating: 4.7, href: "/providers", avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=150&auto=format&fit=crop" },
  { name: "Dr. Emma Rodriguez", city: "Istanbul", country: "Turkey", langs: "EN/TR", rating: 4.9, href: "/providers", avatar: "https://images.unsplash.com/photo-1594824475545-9d0c7c495d55?q=80&w=150&auto=format&fit=crop" },
];

export function HomeClient({ packages, providers }: HomeClientProps) {
  const [isLeadDrawerOpen, setIsLeadDrawerOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <>
      <div className="min-h-screen bg-brand-50">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-brand-100">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%233B82F6%22%20fill-opacity%3D%220.03%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50" />
          
          <div className="relative mx-auto max-w-7xl px-4 py-20 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="badge bg-emerald-500/15 text-emerald-700 border border-emerald-400/30">
                      <CheckIcon /> Verified providers
                    </span>
                    <span className="badge bg-blue-500/15 text-blue-700 border border-blue-400/30">
                      <GlobeIcon /> Multilingual support
                    </span>
                    <span className="badge bg-purple-500/15 text-purple-700 border border-purple-400/30">
                      <ShieldIcon /> GDPR/KVKK
                    </span>
                  </div>
                  <h1 className="text-4xl font-bold leading-tight md:text-5xl lg:text-6xl text-gray-800">
                    Find trusted <span className="gradient-text">medical providers</span> worldwide
                  </h1>
                  <p className="text-lg text-slate-700 max-w-2xl">
                    Compare treatments, prices and reviews before you travel. Get a free, no-obligation quote in minutes.
                  </p>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {statistics.map((stat, index) => (
                    <div key={index} className="stat-card">
                      <div className="stat-number">
                        <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                      </div>
                      <div className="stat-label">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Search Card */}
                <div className="card card-hover p-6 shadow-cardLg">
                  <SearchBar />
                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex flex-wrap gap-2 text-sm text-slate-600">
                      <span>Popular:</span>
                      {["Hair Transplant", "Dental Implants", "Rhinoplasty", "Eye Surgery"].map((term, index) => (
                        <button
                          key={index}
                          className="text-brand-600 hover:text-brand-700 hover:underline"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <Link href="/providers" className="btn-ghost">Browse Providers</Link>
                      <button 
                        onClick={() => setIsLeadDrawerOpen(true)}
                        className="btn"
                      >
                        Get Free Quote
                      </button>
                    </div>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="flex flex-wrap gap-3">
                  <span className="trust-badge">
                    <ShieldIcon /> Accredited Clinics
                  </span>
                  <span className="trust-badge">
                    <ClockIcon /> Patient Support 24/7
                  </span>
                  <span className="trust-badge">
                    <WalletIcon /> Transparent Pricing
                  </span>
                </div>
              </div>

              {/* Right Image */}
              <div className="relative">
                <div className="relative rounded-soft overflow-hidden shadow-cardLg">
                  <img 
                    src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=800&auto=format&fit=crop" 
                    alt="Medical Professional"
                    className="w-full h-[500px] object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>
                
                {/* Floating Stats */}
                <div className="absolute -bottom-6 -left-6 card p-4 shadow-cardLg">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-brand-100 rounded-full flex items-center justify-center">
                      <StarIcon className="w-6 h-6 text-brand-600" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">4.9/5</div>
                      <div className="text-sm text-slate-700">Patient Rating</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* TOP CATEGORIES */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Top Categories</h2>
              <p className="text-slate-700">Explore our most popular medical treatments</p>
            </div>
            <Link href="/packages" className="text-sm text-brand-600 hover:text-brand-700 font-medium">View More →</Link>
          </div>
          <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4">
            {quickCategories.map((c,i)=> (
              <Link key={i} href="/packages" className="group">
                <div className="card card-hover overflow-hidden cursor-pointer">
                  <div className="relative h-32">
                    <img src={c.img} alt="" className="w-full h-full object-cover transition group-hover:scale-110 duration-300"/>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"/>
                    <div className="absolute top-3 right-3">
                      <div className="bg-brand-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                        {c.price}
                      </div>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{c.icon}</span>
                        <div className="text-sm font-semibold text-white">{c.title}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* FEATURES SECTION */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Why Choose SalvaMedic</h2>
            <p className="text-lg text-slate-700 max-w-2xl mx-auto">We provide comprehensive support throughout your medical journey</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="card card-hover p-6 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🏥</span>
              </div>
              <h3 className="font-semibold mb-3 text-gray-800">Accredited Clinics</h3>
              <p className="text-slate-700">All our partner clinics are internationally accredited</p>
            </div>
            <div className="card card-hover p-6 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🌍</span>
              </div>
              <h3 className="font-semibold mb-3 text-gray-800">Global Network</h3>
              <p className="text-slate-700">Access to medical facilities in 25+ countries</p>
            </div>
            <div className="card card-hover p-6 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-semibold mb-3 text-gray-800">Transparent Pricing</h3>
              <p className="text-slate-700">No hidden fees, detailed quotes upfront</p>
            </div>
            <div className="card card-hover p-6 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🛡️</span>
              </div>
              <h3 className="font-semibold mb-3 text-gray-800">Patient Protection</h3>
              <p className="text-slate-700">Comprehensive insurance and legal protection</p>
            </div>
            <div className="card card-hover p-6 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl">✈️</span>
              </div>
              <h3 className="font-semibold mb-3 text-gray-800">Travel Support</h3>
              <p className="text-slate-700">Full travel coordination and accommodation</p>
            </div>
            <div className="card card-hover p-6 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-semibold mb-3 text-gray-800">24/7 Support</h3>
              <p className="text-slate-700">Round-the-clock patient support</p>
            </div>
          </div>
        </section>

        {/* POPULAR TREATMENTS */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Popular Treatments</h2>
              <p className="text-slate-700">Most requested medical procedures with transparent pricing</p>
            </div>
            <Link href="/packages" className="text-sm text-brand-600 hover:text-brand-700 font-medium">View More →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {advancedTreatments.map((t,i)=> (
              <MediaCard
                key={i}
                image={t.img}
                title={t.title}
                subtitle={t.bullets.join(" • ")}
                href="/packages"
                cta={t.cta}
                price={t.price}
              />
            ))}
          </div>
        </section>

        {/* FEATURED PROVIDERS */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Featured Providers</h2>
              <p className="text-slate-700">Top-rated medical professionals and clinics</p>
            </div>
            <Link href="/providers" className="text-sm text-brand-600 hover:text-brand-700 font-medium">View More →</Link>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {featuredProviders.map((p, i) => (
              <Link key={i} href={p.href} className="card card-hover p-6 group">
                <div className="flex items-center gap-4 mb-4">
                  <img src={p.avatar} alt="" className="w-16 h-16 rounded-xl object-cover ring-2 ring-brand-100" />
                  <div>
                    <div className="font-semibold text-gray-800 group-hover:text-brand-600 transition-colors">{p.name}</div>
                    <div className="text-sm text-slate-700">
                      {p.city}, {p.country} • {p.langs}
                    </div>
                  </div>
                </div>
                <div className="mb-4 text-sm text-slate-700">Hair Transplant • Dental • Aesthetics</div>
                <div className="flex items-center gap-2">
                  <span className="badge bg-emerald-500/15 text-emerald-700">
                    <StarIcon /> {p.rating.toFixed(1)} / 5
                  </span>
                  <span className="badge bg-emerald-500/10 text-emerald-700 border border-emerald-400/30">
                    ✓ Verified
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/providers" className="btn bg-brand-600 hover:bg-brand-700 text-white px-8 py-3">
              Compare Providers
            </Link>
          </div>
        </section>

        {/* REVIEWS CAROUSEL */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <ReviewsCarousel />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">How it works</h2>
            <p className="text-lg text-slate-700 max-w-2xl mx-auto">Three simple steps to plan your medical trip with confidence.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="card card-hover p-8 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <SearchIcon className="w-8 h-8 text-brand-600" />
              </div>
              <h3 className="font-semibold mb-4 text-gray-800 text-xl">Search & Compare</h3>
              <p className="text-slate-700">Filter by price, language, accreditation and reviews.</p>
            </div>
            <div className="card card-hover p-8 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <MessageIcon className="w-8 h-8 text-brand-600" />
              </div>
              <h3 className="font-semibold mb-4 text-gray-800 text-xl">Get Free Quotes</h3>
              <p className="text-slate-700">Submit your case securely. Providers respond quickly.</p>
            </div>
            <div className="card card-hover p-8 text-center group">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <PlaneIcon className="w-8 h-8 text-brand-600" />
              </div>
              <h3 className="font-semibold mb-4 text-gray-800 text-xl">Book & Travel</h3>
              <p className="text-slate-700">Dedicated support for travel and treatment coordination.</p>
            </div>
          </div>
        </section>

        {/* GLOBAL TRUST & CERTIFICATIONS */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="card p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="text-lg text-slate-700 mb-2">
                Trusted by patients from <span className="text-gray-800 font-semibold">50+ countries</span>
              </div>
              <div className="text-sm text-slate-600">
                Certified by leading institutions worldwide
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-8 opacity-80">
              <img src="/logos/jci.svg" alt="JCI" className="h-8" />
              <img src="/logos/iso.svg" alt="ISO" className="h-8" />
              <img src="/logos/who.svg" alt="WHO" className="h-8" />
              <img src="/logos/tuv.svg" alt="TÜV" className="h-8" />
              <img src="/logos/fda.svg" alt="FDA" className="h-8" />
              <img src="/logos/nhs.svg" alt="NHS" className="h-8" />
            </div>
          </div>
        </section>

        {/* FINAL CTA SECTION */}
        <section className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
          <div className="card p-12 text-center bg-gradient-to-r from-brand-600 to-brand-700 text-white">
            <h2 className="text-4xl font-bold mb-4 text-white">Ready to start your medical journey?</h2>
            <p className="text-xl text-white mb-8 max-w-2xl mx-auto">Get a free quote and start planning your treatment today.</p>
            <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto mb-8">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-4 py-3 rounded-lg bg-white text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button 
                onClick={() => setIsLeadDrawerOpen(true)}
                className="btn bg-brand-800 text-white hover:bg-brand-900 text-lg px-8 py-3"
              >
                Get Free Quote
              </button>
            </div>
            <p className="text-sm text-brand-100">Join 10,000+ patients who trust us with their medical journey</p>
          </div>
        </section>
      </div>

      {/* Lead Drawer */}
      <LeadDrawer 
        open={isLeadDrawerOpen} 
        onClose={() => setIsLeadDrawerOpen(false)}
      />

      {/* Booking Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
      />
    </>
  );
}

/* --- Icons --- */
function CheckIcon(){ return (
  <svg width="14" height="14" viewBox="0 0 24 24" className="opacity-90"><path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
);} 
function GlobeIcon(){ return (
  <svg width="14" height="14" viewBox="0 0 24 24" className="opacity-90"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>
);} 
function ShieldIcon(){ return (
  <svg width="14" height="14" viewBox="0 0 24 24" className="opacity-90"><path fill="currentColor" d="M12 2l7 3v6c0 5-3.4 9.7-7 11c-3.6-1.3-7-6-7-11V5z"/></svg>
);} 
function ClockIcon(){ return (
  <svg width="14" height="14" viewBox="0 0 24 24" className="opacity-90"><path fill="currentColor" d="M12 1a11 11 0 1 0 0 22A11 11 0 0 0 12 1Zm1 11H7V11h5V6h1v6Z"/></svg>
);} 
function WalletIcon(){ return (
  <svg width="14" height="14" viewBox="0 0 24 24" className="opacity-90"><path fill="currentColor" d="M21 7H3V5h13l5 2Zm0 2v10H3V7h18Zm-3 4h-4v2h4v-2Z"/></svg>
);} 
function StarIcon({ className = "w-5 h-5" }){ return (
  <svg className={className} viewBox="0 0 24 24"><path fill="currentColor" d="m12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63L2 9.24l5.46 4.73L5.82 21z"/></svg>
);} 
function SearchIcon({ className = "w-5 h-5" }){ return (
  <svg className={className} viewBox="0 0 24 24"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79L20 21.49L21.49 20L15.5 14zM10 15a5 5 0 1 1 0-10a5 5 0 0 1 0 10z"/></svg>
);} 
function MessageIcon({ className = "w-5 h-5" }){ return (
  <svg className={className} viewBox="0 0 24 24"><path fill="currentColor" d="M20 2H4a2 2 0 0 0-2 2v16l4-4h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2Z"/></svg>
);} 
function PlaneIcon({ className = "w-5 h-5" }){ return (
  <svg className={className} viewBox="0 0 24 24"><path fill="currentColor" d="m21 16v-2l-8-5V3.5a1.5 1.5 0 1 0-3 0V9L2 14v2l8-2.5V19l-2 1.5V22l3.5-1l3.5 1v-1.5L13 19v-5.5z"/></svg>
);}
