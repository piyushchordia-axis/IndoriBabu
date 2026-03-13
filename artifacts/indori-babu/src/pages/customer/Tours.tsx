import { useState } from "react";
import { useGetTours } from "@workspace/api-client-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell } from "@/components/SharedUI";
import { BottomNav } from "@/components/BottomNav";
import { TourCard } from "@/components/TourCard";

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
        <div className="px-5 flex flex-col gap-5">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-72 bg-foreground/5 animate-pulse rounded-[22px]" />
            ))
          ) : filteredTours.map(tour => (
            <TourCard key={tour.id} tour={tour as any} />
          ))}
        </div>
      </div>
      <BottomNav />
    </AppShell>
  );
}
