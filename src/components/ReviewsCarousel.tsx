"use client";
import { useState, useEffect } from 'react';

const reviews = [
  {
    id: 1,
    name: "Michael Chen",
    location: "Toronto, Canada",
    rating: 5,
    treatment: "Hair Transplant",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop",
    quote: "The entire experience was exceptional. From the initial consultation to post-treatment care, everything was handled professionally. The results exceeded my expectations and I couldn't be happier with my decision."
  },
  {
    id: 2,
    name: "Sarah Johnson",
    location: "London, UK",
    rating: 5,
    treatment: "Dental Implants",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=150&auto=format&fit=crop",
    quote: "I was nervous about traveling for dental work, but the team made me feel completely at ease. The quality of care was outstanding and the cost savings were significant. Highly recommended!"
  },
  {
    id: 3,
    name: "David Rodriguez",
    location: "Melbourne, Australia",
    rating: 5,
    treatment: "Rhinoplasty",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
    quote: "The surgeon was incredibly skilled and the facility was state-of-the-art. The recovery process was smooth and the results are exactly what I wanted. Worth every penny!"
  },
  {
    id: 4,
    name: "Emma Wilson",
    location: "Vancouver, Canada",
    rating: 5,
    treatment: "Eye Surgery",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    quote: "I can't believe how much my vision has improved. The entire process was seamless and the staff was incredibly supportive throughout my journey."
  }
];

export default function ReviewsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + reviews.length) % reviews.length);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % reviews.length);
  };

  return (
    <div className="text-center">
              <h2 className="text-3xl font-bold mb-4 text-gray-800">What Our Patients Say</h2>
        <p className="text-lg text-slate-700 mb-12 max-w-2xl mx-auto">
          Real experiences from patients who trusted us with their medical journey
        </p>
      
      <div className="relative max-w-4xl mx-auto">
        {/* Quote Icon */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 text-6xl text-brand-200 opacity-50">
          ❝
        </div>
        
        <div className="relative bg-gradient-to-br from-brand-50 to-white rounded-soft p-8 shadow-cardLg border border-brand-100">
          <div className="flex items-center justify-center mb-6">
            <img 
              src={reviews[currentIndex].avatar} 
              alt={reviews[currentIndex].name}
              className="w-16 h-16 rounded-full object-cover ring-4 ring-white shadow-lg"
            />
          </div>
          
          <div className="mb-6">
            <div className="flex justify-center mb-2">
              {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                <StarIcon key={i} />
              ))}
            </div>
            <p className="text-lg text-gray-700 italic leading-relaxed">
              "{reviews[currentIndex].quote}"
            </p>
          </div>
          
          <div className="text-center">
            <div className="font-semibold text-gray-800">{reviews[currentIndex].name}</div>
                         <div className="text-sm text-slate-700">{reviews[currentIndex].location}</div>
            <div className="mt-2">
              <span className="badge bg-brand-100 text-brand-700">
                {reviews[currentIndex].treatment}
              </span>
            </div>
          </div>
        </div>
        
        {/* Navigation Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-50 transition-colors"
        >
          <ChevronLeftIcon />
        </button>
        <button
          onClick={goToNext}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-brand-50 transition-colors"
        >
          <ChevronRightIcon />
        </button>
        
        {/* Dots */}
        <div className="flex justify-center mt-6 space-x-2">
          {reviews.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-colors ${
                index === currentIndex ? 'bg-brand-600' : 'bg-brand-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function StarIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-amber-400">
      <path fill="currentColor" d="m12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63L2 9.24l5.46 4.73L5.82 21z"/>
    </svg>
  );
}

function ChevronLeftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-slate-700">
      <path fill="currentColor" d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/>
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" className="text-slate-700">
      <path fill="currentColor" d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/>
    </svg>
  );
}
