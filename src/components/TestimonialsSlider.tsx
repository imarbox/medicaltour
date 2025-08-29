"use client";
import { useState, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    country: "🇺🇸 USA",
    rating: 5,
    text: "Amazing experience! The hair transplant clinic in Istanbul was professional and the results exceeded my expectations. Highly recommend!",
    treatment: "Hair Transplant",
    location: "Istanbul, Turkey"
  },
  {
    id: 2,
    name: "Michael Chen",
    country: "🇨🇦 Canada",
    rating: 5,
    text: "Outstanding dental work in Prague. The clinic was modern, staff was friendly, and the price was unbeatable. Will definitely return!",
    treatment: "Dental Implants",
    location: "Prague, Czech Republic"
  },
  {
    id: 3,
    name: "Emma Rodriguez",
    country: "🇪🇸 Spain",
    rating: 5,
    text: "Perfect rhinoplasty experience in Bangkok. The surgeon was highly skilled and the recovery was smooth. Very satisfied with the results.",
    treatment: "Rhinoplasty",
    location: "Bangkok, Thailand"
  },
  {
    id: 4,
    name: "David Kim",
    country: "🇰🇷 South Korea",
    rating: 5,
    text: "Excellent eye surgery in Dubai. State-of-the-art facilities and world-class doctors. The whole process was seamless.",
    treatment: "LASIK Surgery",
    location: "Dubai, UAE"
  },
  {
    id: 5,
    name: "Lisa Thompson",
    country: "🇬🇧 UK",
    rating: 5,
    text: "Fantastic skin treatment in Berlin. Professional staff, clean facilities, and amazing results. Worth every penny!",
    treatment: "Skin Care",
    location: "Berlin, Germany"
  }
];

export function TestimonialsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isPaused]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <span key={i} className={i < rating ? "text-yellow-400" : "text-gray-400"}>
        ⭐
      </span>
    ));
  };

  return (
    <div 
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Main Testimonial */}
      <div className="card p-8 text-center relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-4 left-4 text-6xl">"</div>
          <div className="absolute bottom-4 right-4 text-6xl">"</div>
        </div>

        <div className="relative z-10">
          {/* Rating */}
          <div className="flex justify-center mb-4">
            {renderStars(testimonials[currentIndex].rating)}
          </div>

          {/* Testimonial Text */}
          <blockquote className="text-lg md:text-xl text-zinc-300 mb-6 italic">
            "{testimonials[currentIndex].text}"
          </blockquote>

          {/* Patient Info */}
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold">
              {testimonials[currentIndex].name.charAt(0)}
            </div>
            <div className="text-left">
              <div className="font-semibold text-white">{testimonials[currentIndex].name}</div>
              <div className="text-sm text-zinc-400 flex items-center gap-2">
                <span>{testimonials[currentIndex].country}</span>
                <span>•</span>
                <span>{testimonials[currentIndex].treatment}</span>
              </div>
            </div>
          </div>

          {/* Location */}
          <div className="text-sm text-zinc-500">
            {testimonials[currentIndex].location}
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center mt-6 space-x-2">
        {testimonials.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? "bg-indigo-500 scale-125" 
                : "bg-zinc-600 hover:bg-zinc-500"
            }`}
            aria-label={`Go to testimonial ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="mt-4 w-full bg-zinc-700 rounded-full h-1 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: `${((currentIndex + 1) / testimonials.length) * 100}%` 
          }}
        />
      </div>

      {/* Pause Indicator */}
      {isPaused && (
        <div className="absolute top-4 right-4 bg-black/50 text-white px-2 py-1 rounded text-xs backdrop-blur">
          Paused
        </div>
      )}
    </div>
  );
}
