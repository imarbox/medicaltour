"use client";
import { useState, useEffect } from "react";

const trustBadges = [
  {
    name: "JCI Accredited",
    description: "Joint Commission International - Global healthcare accreditation",
    logo: "🏥",
    color: "from-blue-500 to-blue-600"
  },
  {
    name: "ISO 9001",
    description: "International Organization for Standardization - Quality management",
    logo: "📋",
    color: "from-green-500 to-green-600"
  },
  {
    name: "WHO Partner",
    description: "World Health Organization - Global health standards",
    logo: "🌍",
    color: "from-purple-500 to-purple-600"
  },
  {
    name: "FDA Approved",
    description: "U.S. Food & Drug Administration - Medical device approval",
    logo: "💊",
    color: "from-red-500 to-red-600"
  },
  {
    name: "CE Marked",
    description: "European Conformity - European Union safety standards",
    logo: "🇪🇺",
    color: "from-yellow-500 to-yellow-600"
  },
  {
    name: "HIPAA Compliant",
    description: "Health Insurance Portability and Accountability Act - Privacy protection",
    logo: "🔒",
    color: "from-indigo-500 to-indigo-600"
  },
  {
    name: "GDPR Compliant",
    description: "General Data Protection Regulation - EU data protection",
    logo: "🛡️",
    color: "from-teal-500 to-teal-600"
  },
  {
    name: "24/7 Support",
    description: "Round-the-clock patient support and assistance",
    logo: "🕐",
    color: "from-pink-500 to-pink-600"
  }
];

export function TrustBadgesCarousel() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById('trust-badges-carousel');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  return (
    <section id="trust-badges-carousel" className="py-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold mb-2">Trusted by Leading Institutions</h2>
        <p className="text-zinc-300">Our providers meet the highest international standards</p>
      </div>

      <div className="relative overflow-hidden">
        {/* Gradient overlays for smooth edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-zinc-900 to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-zinc-900 to-transparent z-10 pointer-events-none" />

        <div className={`flex space-x-8 animate-scroll ${isVisible ? 'animate-scroll' : ''}`}>
          {/* Duplicate badges for seamless loop */}
          {[...trustBadges, ...trustBadges].map((badge, index) => (
            <div
              key={index}
              className="flex-shrink-0 group relative"
              title={badge.description}
            >
              <div className="bg-white/5 backdrop-blur border border-white/10 rounded-xl p-6 w-48 h-32 flex flex-col items-center justify-center transition-all duration-300 hover:scale-105 hover:bg-white/10 hover:border-white/20">
                <div className={`text-3xl mb-3 bg-gradient-to-r ${badge.color} bg-clip-text text-transparent`}>
                  {badge.logo}
                </div>
                <div className="text-center">
                  <div className="font-semibold text-white text-sm">{badge.name}</div>
                  <div className="text-xs text-zinc-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {badge.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center mt-6">
        <div className="flex space-x-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        
        .animate-scroll {
          animation: scroll 30s linear infinite;
        }
        
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
