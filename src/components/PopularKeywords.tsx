"use client";

const popularKeywords = ["Hair Transplant", "Dental Implants", "Rhinoplasty", "Eye Surgery"];

export function PopularKeywords() {
  const handleKeywordClick = (keyword: string) => {
    window.location.href = `/packages?service=${encodeURIComponent(keyword)}`;
  };

  return (
    <div className="flex flex-wrap gap-2">
      {popularKeywords.map((keyword, i) => (
        <button
          key={i}
          onClick={() => handleKeywordClick(keyword)}
          className="inline-flex items-center gap-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-3 py-1 text-xs text-white transition-all duration-200 hover:scale-105 hover:shadow-lg"
        >
          <span>{keyword}</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      ))}
    </div>
  );
}
