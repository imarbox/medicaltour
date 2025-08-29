"use client";
import { useEffect, useState } from "react";
import MediaCard from "@/components/MediaCard";
import SearchBar from "@/components/SearchBar";

interface Package {
  id: string;
  title: string;
  priceFrom?: number;
  provider: {
    name: string;
    city?: string;
    country: string;
    ratingAvg?: number;
    reviewsCount?: number;
  };
  images?: string[];
}

export default function PackagesPage() {
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    city: "",
    minPrice: "",
    maxPrice: "",
  });

  async function loadPackages() {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      
      // Add current URL search params
      const urlParams = new URLSearchParams(window.location.search);
      urlParams.forEach((value, key) => params.set(key, value));
      
      // Add filter params
      if (filters.city) params.set("city", filters.city);
      if (filters.minPrice) params.set("min", String(Number(filters.minPrice) * 100));
      if (filters.maxPrice) params.set("max", String(Number(filters.maxPrice) * 100));

      const res = await fetch(`/api/packages?${params.toString()}`, { 
        cache: "no-store" 
      });
      const json = await res.json();
      setPackages(json.items || []);
    } catch (error) {
      console.error("Error loading packages:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadPackages();
  }, [filters]);

  const handleFilterChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-brand-50">
      <div className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Medical Packages</h1>
          <p className="text-slate-700">Find and compare medical treatment packages worldwide</p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <SearchBar />
        </div>

        <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
          {/* Sidebar Filters */}
          <aside className="card p-6 h-fit sticky top-4">
            <div className="font-semibold mb-4 text-gray-800">Filters</div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
                <input 
                  type="text"
                  placeholder="Enter city"
                  value={filters.city}
                  onChange={(e) => handleFilterChange("city", e.target.value)}
                  className="input w-full"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Price Range</label>
                <div className="flex gap-2">
                  <input 
                    type="number"
                    placeholder="Min €"
                    value={filters.minPrice}
                    onChange={(e) => handleFilterChange("minPrice", e.target.value)}
                    className="input flex-1"
                  />
                  <input 
                    type="number"
                    placeholder="Max €"
                    value={filters.maxPrice}
                    onChange={(e) => handleFilterChange("maxPrice", e.target.value)}
                    className="input flex-1"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Results */}
          <section>
            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-slate-600">Loading packages...</div>
              </div>
            ) : packages.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-slate-600 mb-4">No packages found</div>
                <div className="text-sm text-slate-500">Try adjusting your filters</div>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {packages.map((pkg) => (
                  <MediaCard
                    key={pkg.id}
                    image={pkg.images?.[0]}
                    title={pkg.title}
                    subtitle={pkg.provider.name}
                    href={`/packages/${pkg.id}`}
                    rating={pkg.provider.ratingAvg}
                    reviewsCount={pkg.provider.reviewsCount}
                    location={[pkg.provider.city, pkg.provider.country].filter(Boolean).join(", ")}
                    priceFromEUR={pkg.priceFrom ? Math.round(pkg.priceFrom / 100) : undefined}
                    cta="View Details"
                  />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}



