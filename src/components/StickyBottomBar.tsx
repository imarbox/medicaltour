"use client";
import { useState } from "react";
import Link from "next/link";

export function StickyBottomBar() {
  const [compareCount, setCompareCount] = useState(2);
  const [wishlistCount, setWishlistCount] = useState(3);

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/10 backdrop-blur border-t border-white/20">
      <div className="flex items-center justify-between px-4 py-3">
        {/* Compare Button */}
        <button className="flex flex-col items-center gap-1 text-white hover:text-indigo-300 transition-colors">
          <div className="relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
            {compareCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-indigo-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {compareCount}
              </span>
            )}
          </div>
          <span className="text-xs">Compare</span>
        </button>

        {/* Wishlist Button */}
        <button className="flex flex-col items-center gap-1 text-white hover:text-indigo-300 transition-colors">
          <div className="relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </div>
          <span className="text-xs">Wishlist</span>
        </button>

        {/* Get Quote Button - Primary CTA */}
        <Link 
          href="/packages"
          className="flex flex-col items-center gap-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-2 rounded-full hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 hover:scale-105 shadow-lg"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span className="text-xs font-medium">Get Quote</span>
        </Link>

        {/* Quick Actions */}
        <button className="flex flex-col items-center gap-1 text-white hover:text-indigo-300 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
          <span className="text-xs">Chat</span>
        </button>

        {/* Search Button */}
        <button className="flex flex-col items-center gap-1 text-white hover:text-indigo-300 transition-colors">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <span className="text-xs">Search</span>
        </button>
      </div>

      {/* Bottom safe area for devices with home indicator */}
      <div className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500" />
    </div>
  );
}
