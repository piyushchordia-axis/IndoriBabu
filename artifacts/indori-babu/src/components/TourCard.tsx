import { MapPin, Calendar, Clock } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

interface Tour {
  id: number;
  title: string;
  titleEn?: string;
  image?: string;
  category?: string;
  destinations?: string[];
  startDate?: string;
  endDate?: string;
  duration?: string;
  price: number;
  seats: number;
  bookedSeats?: number;
  status: string;
  gradient?: string[];
}

interface TourCardProps {
  tour: Tour;
  compact?: boolean;
}

export function TourCard({ tour, compact = false }: TourCardProps) {
  const { lang, t } = useLanguage();

  const grad1 = tour.gradient?.[0] || "#E85D26";
  const grad2 = tour.gradient?.[1] || "#D4900A";
  const seatsLeft = tour.seats - (tour.bookedSeats || 0);
  const isSoldOut = tour.status === "sold_out";

  const displayTitle = lang === "hi" && tour.title ? tour.title : (tour.titleEn || tour.title);
  const altTitle = lang === "hi" ? (tour.titleEn || "") : tour.title;

  if (compact) {
    return (
      <Link href={`/tours/${tour.id}`}>
        <div className="w-56 flex-shrink-0 rounded-[22px] overflow-hidden bg-white shadow-lg shadow-black/10 border border-white/60 hover:-translate-y-1 transition-transform duration-300 cursor-pointer">
          {/* Image */}
          <div className="relative h-36 overflow-hidden">
            {tour.image && tour.image.startsWith("http") ? (
              <img
                src={tour.image}
                alt={displayTitle}
                className="w-full h-full object-cover"
              />
            ) : (
              <div
                className="w-full h-full"
                style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})` }}
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            {tour.category && (
              <div
                className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-black text-white shadow-md"
                style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})` }}
              >
                {tour.category}
              </div>
            )}
            {isSoldOut && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <span className="text-white font-black text-sm bg-red-500 px-3 py-1 rounded-full">{t('soldOut')}</span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-3.5">
            <div className="font-black text-sm text-gray-900 leading-tight mb-0.5 line-clamp-1">{displayTitle}</div>
            {altTitle && altTitle !== displayTitle && (
              <div className="text-[11px] font-semibold mb-2 line-clamp-1" style={{ color: grad1 }}>{altTitle}</div>
            )}

            {tour.destinations && tour.destinations.length > 0 && (
              <div className="flex items-start gap-1 mb-3">
                <MapPin size={10} className="text-gray-400 mt-0.5 flex-shrink-0" />
                <span className="text-[10px] text-gray-500 font-medium line-clamp-1">
                  {tour.destinations.slice(0, 3).join(" • ")}
                  {tour.destinations.length > 3 && "…"}
                </span>
              </div>
            )}

            <div className="border-t border-gray-100 pt-2.5 flex justify-between items-center">
              <div>
                <div className="text-[9px] text-gray-400 font-semibold uppercase tracking-wide">{t('price')}</div>
                <div className="font-black text-base" style={{ color: grad1 }}>₹{tour.price?.toLocaleString()}</div>
              </div>
              <div
                className="rounded-xl px-3 py-1.5 text-[11px] font-black text-white shadow-sm"
                style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})` }}
              >
                {t('viewTour')}
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link href={`/tours/${tour.id}`}>
      <div className="rounded-[22px] overflow-hidden bg-white shadow-lg shadow-black/8 border border-gray-100 hover:-translate-y-1 transition-transform duration-300 cursor-pointer">
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          {tour.image && tour.image.startsWith("http") ? (
            <img
              src={tour.image}
              alt={displayTitle}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div
              className="w-full h-full"
              style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})` }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

          {tour.category && (
            <div
              className="absolute top-3 right-3 px-3 py-1.5 rounded-full text-[11px] font-black text-white shadow-lg"
              style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})` }}
            >
              {tour.category}
            </div>
          )}

          {isSoldOut && (
            <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-black px-2.5 py-1 rounded-full">
              SOLD OUT
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 bg-white">
          {/* Title */}
          <div className="mb-3">
            <h3 className="font-black text-[17px] text-gray-900 leading-tight mb-0.5">
              {lang === "hi" ? (tour.titleEn || tour.title) : (tour.titleEn || tour.title)}
            </h3>
            <div className="font-bold text-[14px]" style={{ color: grad1 }}>
              {lang === "hi" ? tour.title : (tour.title !== tour.titleEn ? tour.title : "")}
            </div>
          </div>

          {/* Destinations */}
          {tour.destinations && tour.destinations.length > 0 && (
            <div className="flex items-start gap-2 mb-3">
              <MapPin size={13} className="text-gray-400 mt-0.5 flex-shrink-0" />
              <span className="text-[12px] text-gray-500 font-medium leading-snug">
                {tour.destinations.join(", ")}
              </span>
            </div>
          )}

          {/* Date & Duration */}
          <div className="flex items-center gap-4 mb-4 py-2 border-y border-gray-100">
            {tour.startDate && tour.endDate && (
              <div className="flex items-center gap-1.5">
                <Calendar size={12} className="text-gray-400" />
                <span className="text-[11px] font-semibold text-gray-600">{tour.startDate} – {tour.endDate}</span>
              </div>
            )}
            {tour.duration && (
              <div className="flex items-center gap-1.5">
                <Clock size={12} className="text-gray-400" />
                <span className="text-[11px] font-semibold text-gray-600">{tour.duration}</span>
              </div>
            )}
          </div>

          {/* Price + CTA */}
          <div className="flex justify-between items-center">
            <div>
              <div className="text-[10px] text-gray-400 font-semibold uppercase tracking-wide mb-0.5">
                {lang === "hi" ? "शुरुआती कीमत" : "Starting from"}
              </div>
              <div className="font-black text-xl" style={{ color: grad1 }}>
                ₹ {tour.price?.toLocaleString()}
                <span className="text-[11px] font-semibold text-gray-400 ml-1">
                  /{lang === "hi" ? "व्यक्ति" : "person"}
                </span>
              </div>
            </div>
            <button
              className="px-5 py-2.5 rounded-xl text-sm font-black text-white shadow-md hover:scale-105 active:scale-95 transition-transform"
              style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})`, boxShadow: `0 6px 20px ${grad1}40` }}
            >
              {lang === "hi" ? "विवरण देखें" : "View Details"}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
