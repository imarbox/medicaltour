"use client";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const router = useRouter();
  const [treatment, setTreatment] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const treatments = [
    "Hair Transplant", "Dental Implants", "Rhinoplasty", "Eye Surgery",
    "Teeth Whitening", "Microneedling", "Beard Transplant", "Liposuction"
  ];

  const countries = [
    "Turkey", "Thailand", "Singapore", "UAE", "Germany", "Spain"
  ];

  const cities = [
    "Istanbul", "Antalya", "Izmir", "Bangkok", "Singapore", "Dubai"
  ];

  const filteredTreatments = treatments.filter(t => 
    t.toLowerCase().includes(treatment.toLowerCase())
  );

  const filteredCountries = countries.filter(c => 
    c.toLowerCase().includes(country.toLowerCase())
  );

  const filteredCities = cities.filter(c => 
    c.toLowerCase().includes(city.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (treatment) params.set("q", treatment);
    if (country) params.set("country", country);
    if (city) params.set("city", city);
    if (minPrice) params.set("min", String(Number(minPrice) * 100));
    if (maxPrice) params.set("max", String(Number(maxPrice) * 100));
    
    router.push(`/packages?${params.toString()}`);
  };

  return (
    <div className="relative">
      <div className="grid md:grid-cols-[1fr,1fr,1fr,1fr,180px] gap-3">
        {/* Treatment Input */}
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <SearchIcon />
          </div>
          <input
            type="text"
            placeholder="Treatment"
            value={treatment}
            onChange={(e) => {
              setTreatment(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="input pl-10 focus:ring-4 focus:ring-brand-200 focus:border-brand-600"
          />
        </div>

        {/* Country Input */}
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <GlobeIcon />
          </div>
          <input
            type="text"
            placeholder="Country"
            value={country}
            onChange={(e) => {
              setCountry(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="input pl-10 focus:ring-4 focus:ring-brand-200 focus:border-brand-600"
          />
        </div>

        {/* City Input */}
        <div className="relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <LocationIcon />
          </div>
          <input
            type="text"
            placeholder="City"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
            className="input pl-10 focus:ring-4 focus:ring-brand-200 focus:border-brand-600"
          />
        </div>

        {/* Price Range */}
        <div className="flex gap-2">
          <input
            type="number"
            placeholder="Min €"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="input focus:ring-4 focus:ring-brand-200 focus:border-brand-600"
          />
          <input
            type="number"
            placeholder="Max €"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="input focus:ring-4 focus:ring-brand-200 focus:border-brand-600"
          />
        </div>

        {/* Search Button */}
        <button 
          onClick={handleSearch}
          className="btn w-full"
        >
          Search
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && (treatment || country || city) && (
        <div 
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-cardLg z-50 max-h-60 overflow-y-auto"
        >
          {treatment && filteredTreatments.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-slate-500 px-2 py-1">Treatments</div>
              {filteredTreatments.map((treatment, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setTreatment(treatment);
                    setShowSuggestions(false);
                  }}
                  className="w-full text-left px-2 py-2 hover:bg-slate-50 rounded-lg text-sm text-slate-700"
                >
                  {treatment}
                </button>
              ))}
            </div>
          )}
          
          {country && filteredCountries.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-slate-500 px-2 py-1">Countries</div>
              {filteredCountries.map((country, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCountry(country);
                    setShowSuggestions(false);
                  }}
                  className="w-full text-left px-2 py-2 hover:bg-slate-50 rounded-lg text-sm text-slate-700"
                >
                  {country}
                </button>
              ))}
            </div>
          )}

          {city && filteredCities.length > 0 && (
            <div className="p-2">
              <div className="text-xs font-medium text-slate-500 px-2 py-1">Cities</div>
              {filteredCities.map((city, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setCity(city);
                    setShowSuggestions(false);
                  }}
                  className="w-full text-left px-2 py-2 hover:bg-slate-50 rounded-lg text-sm text-slate-700"
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Popular Searches */}
      {!showSuggestions && !treatment && !country && !city && (
        <div className="mt-3 flex flex-wrap gap-2">
          <span className="text-xs text-slate-500">Popular:</span>
          {["Hair Transplant", "Dental Implants", "Rhinoplasty", "Eye Surgery"].map((term, index) => (
            <button
              key={index}
              onClick={() => setTreatment(term)}
              className="text-xs text-brand-600 hover:text-brand-700 hover:underline"
            >
              {term}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path fill="currentColor" d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 1 0-.7.7l.27.28v.79L20 21.49L21.49 20L15.5 14zM10 15a5 5 0 1 1 0-10a5 5 0 0 1 0 10z"/>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.94-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
    </svg>
  );
}

