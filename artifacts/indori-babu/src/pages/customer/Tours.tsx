import { useState } from "react";
import { useGetTours } from "@workspace/api-client-react";
import { MapPin, Mountain } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell, GlassCard, StatusChip } from "@/components/SharedUI";
import { BottomNav } from "@/components/BottomNav";

export function Tours() {
  const { t, lang } = useLanguage();
  const [filter, setFilter] = useState<string | null>(null);
  
  const { data: tours = [], isLoading } = useGetTours();
  
  const allLabel = lang === 'hi' ? 'सभी' : 'All';
  const categories = Array.from(new Set(tours.map(t => t.category).filter(Boolean))) as string[];
  const filteredTours = filter ? tours.filter(tour => tour.category === filter) : tours;

  return (
    <AppShell>
      <div className="pb-24">
        <div className="p-5 pt-8">
          <h1 className="font-black text-2xl text-foreground mb-1">{t('tours')}</h1>
          <p className="text-xs font-medium text-foreground/50">{tours.length} {t('toursAvailable')}</p>
        </div>

        {/* Filters */}
        <div className="px-5 mb-6 flex gap-2 overflow-x-auto no-scrollbar pb-2">
          <button
            onClick={() => setFilter(null)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${
              filter === null 
                ? 'bg-gradient-to-r from-primary to-amber-500 text-white shadow-lg shadow-primary/30' 
                : 'bg-glass-bg border border-glass-border text-foreground/60 hover:text-foreground'
            }`}
          >
            {allLabel}
          </button>
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`whitespace-nowrap px-4 py-2 rounded-full text-xs font-bold transition-all ${
                filter === c 
                  ? 'bg-gradient-to-r from-primary to-amber-500 text-white shadow-lg shadow-primary/30' 
                  : 'bg-glass-bg border border-glass-border text-foreground/60 hover:text-foreground'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Tour List */}
        <div className="px-5 flex flex-col gap-4">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => <div key={i} className="h-48 bg-foreground/5 animate-pulse rounded-3xl" />)
          ) : filteredTours.map(tour => (
            <Link key={tour.id} href={`/tours/${tour.id}`}>
              <GlassCard interactive className="overflow-hidden group">
                <div 
                  className="h-32 relative flex items-center justify-center overflow-hidden"
                  style={{ background: `linear-gradient(135deg, ${tour.gradient?.[0] || '#2266DD'}, ${tour.gradient?.[1] || '#0099BB'})` }}
                >
                  <Mountain size={80} className="text-white/10 absolute transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-3 left-3"><StatusChip status={tour.status} /></div>
                  <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-md rounded-lg px-2.5 py-1">
                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{tour.duration}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 right-3">
                    <h3 className="font-black text-lg text-white leading-tight drop-shadow-md">
                      {lang === 'hi' && tour.title ? tour.title : (tour.titleEn || tour.title)}
                    </h3>
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="text-[11px] font-semibold text-foreground/50 mb-3 flex items-center gap-1.5 uppercase tracking-wide">
                    <MapPin size={12} className="text-primary" />
                    {tour.destinations?.slice(0, 3).join(" • ")}
                    {(tour.destinations?.length || 0) > 3 && " +"}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mb-0.5">{t('price')}</div>
                      <div className="font-display font-black text-xl" style={{ color: tour.gradient?.[0] || '#2266DD' }}>
                        ₹{tour.price?.toLocaleString()}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-[11px] font-bold text-foreground/50">
                        {tour.seats - (tour.bookedSeats || 0)} {t('seatsLeft')}
                      </div>
                      <div 
                        className="rounded-xl px-4 py-2 shadow-md transition-transform group-hover:-translate-y-0.5"
                        style={{ background: `linear-gradient(135deg, ${tour.gradient?.[0] || '#2266DD'}, ${tour.gradient?.[1] || '#0099BB'})` }}
                      >
                        <span className="text-xs font-bold text-white tracking-wide">{t('viewTour')}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
      <BottomNav />
    </AppShell>
  );
}
