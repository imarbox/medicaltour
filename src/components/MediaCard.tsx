import Link from "next/link";

interface MediaCardProps {
  image?: string;
  title: string;
  subtitle?: string;
  href: string;
  cta?: string;
  price?: string;
  rating?: number;
  reviewsCount?: number;
  location?: string;
  priceFromEUR?: number;
}

export function MediaCard({ 
  image, 
  title, 
  subtitle, 
  href, 
  cta = "Learn More", 
  price,
  rating,
  reviewsCount,
  location,
  priceFromEUR
}: MediaCardProps) {
  return (
    <Link href={href} className="group">
      <div className="card card-hover overflow-hidden cursor-pointer">
        <div className="relative aspect-video">
          {image ? (
            <img src={image} alt="" className="w-full h-full object-cover transition group-hover:scale-110 duration-300"/>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-brand-100 to-brand-200" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"/>
          
          {/* Price and Location Badges */}
          <div className="absolute top-3 left-3 right-3 flex gap-2">
            {priceFromEUR && (
              <span className="badge bg-white/90 text-black text-xs font-medium">
                From €{priceFromEUR}
              </span>
            )}
            {location && (
              <span className="badge bg-white/90 text-black text-xs font-medium">
                {location}
              </span>
            )}
          </div>
          
          {/* Rating */}
          {rating && (
            <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-white/90 px-2 py-1 rounded-full">
              <span className="text-yellow-500">⭐</span>
              <span className="text-xs font-medium text-black">
                {rating.toFixed(1)}
                {reviewsCount && ` (${reviewsCount})`}
              </span>
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold mb-2 text-gray-800 group-hover:text-brand-600 transition-colors leading-snug">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-slate-700 mb-4">{subtitle}</p>
          )}
          <button className="btn w-full">
            {cta}
          </button>
        </div>
      </div>
    </Link>
  );
}
