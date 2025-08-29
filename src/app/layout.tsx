import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import CompareDrawer from "@/components/CompareDrawer";
import SiteHeader from "@/components/SiteHeader";
import FloatingActionButton from "@/components/FloatingActionButton";
import ProgressBar from "@/components/ProgressBar";
import Link from "next/link";

const onest = Onest({ subsets:["latin"], weight:["400","500","600","700","800"] });

export const metadata: Metadata = {
  title: "SalvaMedic - Modern Medical Tourism & Treatment Booking",
  description: "Find trusted medical providers worldwide. Compare treatments, prices and reviews. Get a free quote.",
  openGraph: {
    title: "SalvaMedic",
    description: "Modern Medical Tourism & Treatment Booking",
    images: ["/hero-medical.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body className={`${onest.className} bg-brand-50 text-ink-800 antialiased`}>
        <ProgressBar />
        <div className="min-h-screen">
          <header className="sticky top-0 z-40 backdrop-blur bg-white/80 border-b border-slate-200 shadow-sm">
            <SiteHeader />
          </header>
          <main className="mx-auto max-w-7xl px-4 py-6">
            {children}
          </main>
          <footer className="bg-ink-900 text-white">
            <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {/* About Us */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-black">About Us</h3>
                  <ul className="space-y-2 text-black">
                    <li><Link href="/about" className="hover:text-gray-800 transition-colors">Our Story</Link></li>
                    <li><Link href="/team" className="hover:text-gray-800 transition-colors">Team</Link></li>
                    <li><Link href="/careers" className="hover:text-gray-800 transition-colors">Careers</Link></li>
                    <li><Link href="/press" className="hover:text-gray-800 transition-colors">Press</Link></li>
                  </ul>
                </div>

                {/* Services */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-black">Services</h3>
                  <ul className="space-y-2 text-black">
                    <li><Link href="/packages" className="hover:text-gray-800 transition-colors">Medical Packages</Link></li>
                    <li><Link href="/providers" className="hover:text-gray-800 transition-colors">Find Providers</Link></li>
                    <li><Link href="/treatments" className="hover:text-gray-800 transition-colors">Treatments</Link></li>
                    <li><Link href="/destinations" className="hover:text-gray-800 transition-colors">Destinations</Link></li>
                  </ul>
                </div>

                {/* Support */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-black">Support</h3>
                  <ul className="space-y-2 text-black">
                    <li><Link href="/help" className="hover:text-gray-800 transition-colors">Help Center</Link></li>
                    <li><Link href="/contact" className="hover:text-gray-800 transition-colors">Contact Us</Link></li>
                    <li><Link href="/faq" className="hover:text-gray-800 transition-colors">FAQ</Link></li>
                    <li><Link href="/insurance" className="hover:text-gray-800 transition-colors">Insurance</Link></li>
                  </ul>
                </div>

                {/* Newsletter */}
                <div>
                  <h3 className="text-lg font-semibold mb-4 text-black">Join Our Community</h3>
                  <p className="text-black mb-4">
                    Join our community of <span className="text-gray-800 font-semibold">10,000+ patients</span> and stay updated with the latest medical tourism insights.
                  </p>
                  <div className="flex gap-2">
                    <input 
                      type="email" 
                      placeholder="Enter your email" 
                      className="flex-1 px-3 py-2 rounded-lg bg-white border border-gray-300 text-black placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <button className="btn bg-brand-600 hover:bg-brand-700 px-4 py-2 rounded-lg">
                      Subscribe
                    </button>
                  </div>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="mt-12 pt-8 border-t border-gray-700">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-black text-sm">
                    © 2024 SalvaMedic. All rights reserved.
                  </div>
                  <div className="flex items-center gap-6">
                    <Link href="/privacy" className="text-black hover:text-gray-800 text-sm transition-colors">Privacy Policy</Link>
                    <Link href="/terms" className="text-black hover:text-gray-800 text-sm transition-colors">Terms & Conditions</Link>
                    <div className="flex gap-4">
                      <Link href="#" className="text-black hover:text-gray-800 transition-colors">
                        <TwitterIcon />
                      </Link>
                      <Link href="#" className="text-black hover:text-gray-800 transition-colors">
                        <LinkedInIcon />
                      </Link>
                      <Link href="#" className="text-black hover:text-gray-800 transition-colors">
                        <InstagramIcon />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
        <CompareDrawer />
        <FloatingActionButton />
      </body>
    </html>
  );
}

function TwitterIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.807-.875-1.297-2.026-1.297-3.323s.49-2.448 1.297-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.807.875 1.297 2.026 1.297 3.323s-.49 2.448-1.297 3.323z"/>
    </svg>
  );
}
