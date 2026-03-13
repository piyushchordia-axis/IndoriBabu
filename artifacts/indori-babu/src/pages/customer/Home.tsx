import { useGetTours, useGetAnnouncements } from "@workspace/api-client-react";
import { MapPin, Users, Star, Plane, Map, Sparkles, Camera, Package, Bell, Search, Globe } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell, GlassCard, BlobIcon, StatusChip } from "@/components/SharedUI";
import { BottomNav } from "@/components/BottomNav";

export function Home() {
  const { t, lang, setLang } = useLanguage();
  const [, setLocation] = useLocation();
  
  const { data: tours = [], isLoading: toursLoading } = useGetTours();
  const { data: announcements = [] } = useGetAnnouncements();
  
  const featuredTour = tours[0];

  return (
    <AppShell>
      <div className="pb-20">
        {/* Header */}
        <div className="p-5 pt-8 relative">
          <div className="absolute -top-10 -right-10 w-48 h-48 bg-[radial-gradient(circle,rgba(232,93,38,0.15)_0%,transparent_70%)] pointer-events-none" />
          <div className="flex justify-between items-start relative z-10">
            <div>
              <div className="text-xs text-foreground/50 mb-1 tracking-wide">{t('welcome')}</div>
              <div className="font-black text-3xl text-foreground tracking-tight leading-none mb-1">
                <span className="bg-gradient-to-r from-primary to-amber-500 bg-clip-text text-transparent">
                  इंदौरी बाबू
                </span>
              </div>
              <div className="text-[11px] font-medium text-foreground/40">{t('tagline')}</div>
            </div>
            <div className="flex items-center gap-2">
              {/* Language Toggle */}
              <button
                onClick={() => setLang(lang === 'hi' ? 'en' : 'hi')}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-glass-bg border border-glass-border hover:bg-glass-hover transition-colors"
              >
                <Globe size={14} className="text-primary" />
                <span className="text-xs font-bold text-foreground">{lang === 'hi' ? 'EN' : 'हि'}</span>
              </button>
              <Link href="/announcements" className="relative">
                <div className="w-10 h-10 blob-shape-1 bg-primary/10 border border-primary/20 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors">
                  <Bell size={18} strokeWidth={2} />
                </div>
                {announcements.length > 0 && (
                  <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-primary ring-2 ring-background" />
                )}
              </Link>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="px-5 mb-6">
          <GlassCard className="p-3.5 flex items-center gap-3">
            <Search size={18} className="text-foreground/40" />
            <input 
              type="text" 
              placeholder={t('searchPlaceholder')}
              className="bg-transparent border-none outline-none text-sm w-full text-foreground placeholder:text-foreground/40 font-medium"
              onClick={() => setLocation('/tours')}
              readOnly
            />
          </GlassCard>
        </div>

        {/* Featured Tour */}
        <div className="px-5 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-extrabold text-lg text-foreground">{t('featured')}</h2>
            <Link href="/tours" className="text-xs font-bold text-primary hover:underline">{t('exploreAll')}</Link>
          </div>
          
          {toursLoading ? (
            <div className="h-64 rounded-3xl bg-foreground/5 animate-pulse" />
          ) : featuredTour ? (
            <Link href={`/tours/${featuredTour.id}`}>
              <div className="rounded-[28px] p-6 relative overflow-hidden cursor-pointer group shadow-xl shadow-primary/20 border border-white/20 transition-transform duration-300 hover:-translate-y-1"
                style={{ background: `linear-gradient(135deg, ${featuredTour.gradient?.[0] || '#E85D26'}, ${featuredTour.gradient?.[1] || '#D4900A'})` }}>
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
                <div className="absolute -bottom-8 -left-8 w-28 h-28 bg-white/10 rounded-full" />
                
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <StatusChip status={featuredTour.status} />
                    <span className="bg-white/20 backdrop-blur-md rounded-xl px-3 py-1 text-[11px] font-bold text-white shadow-sm">{featuredTour.duration}</span>
                  </div>
                  
                  <h3 className="font-black text-2xl text-white mb-2 leading-tight drop-shadow-md">
                    {lang === 'hi' && featuredTour.title ? featuredTour.title : (featuredTour.titleEn || featuredTour.title)}
                  </h3>
                  
                  <div className="text-xs text-white/90 mb-5 flex items-center gap-1.5 font-medium">
                    <MapPin size={12} className="text-white/80" />
                    {featuredTour.destinations?.slice(0, 3).join(" • ")}
                    {(featuredTour.destinations?.length || 0) > 3 && " + more"}
                  </div>
                  
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-[10px] text-white/70 font-semibold mb-0.5 uppercase tracking-wider">{t('price')}</div>
                      <div className="font-display font-black text-2xl text-white">₹{featuredTour.price?.toLocaleString()}</div>
                    </div>
                    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md rounded-xl px-3 py-2">
                      <Users size={14} className="text-white" />
                      <span className="text-xs font-bold text-white">{featuredTour.seats - (featuredTour.bookedSeats || 0)} {t('seats')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ) : null}
        </div>

        {/* Quick Stats */}
        <div className="px-5 mb-8">
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Plane, color: "orange", labelKey: "toursLabel" as const, val: "50+" },
              { icon: Users, color: "teal", labelKey: "travellers" as const, val: "2K+" },
              { icon: Star, color: "amber", labelKey: "rating" as const, val: "4.9★" },
            ].map((s, i) => (
              <GlassCard key={i} className="p-4 text-center">
                <div className="flex justify-center mb-3">
                  <BlobIcon icon={s.icon} color={s.color as any} size={18} containerSize={40} shapeIdx={i} />
                </div>
                <div className="font-display font-black text-lg" style={{ color: `var(--color-${s.color})` }}>{s.val}</div>
                <div className="text-[10px] font-semibold text-foreground/50 uppercase tracking-wide mt-1">{t(s.labelKey)}</div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-5 mb-8">
          <h2 className="font-extrabold text-lg text-foreground mb-4">{t('quickActions')}</h2>
          <div className="grid grid-cols-2 gap-3">
            {[
              { labelKey: "allTours" as const, icon: Map, color: "orange", path: "/tours" },
              { labelKey: "customTour" as const, icon: Sparkles, color: "purple", path: "/custom-tour" },
              { labelKey: "gallery" as const, icon: Camera, color: "teal", path: "/gallery" },
              { labelKey: "myBookings" as const, icon: Package, color: "green", path: "/bookings" },
            ].map((a, i) => (
              <Link key={i} href={a.path}>
                <GlassCard interactive className="p-4 flex items-center gap-3">
                  <BlobIcon icon={a.icon} color={a.color as any} size={16} containerSize={36} shapeIdx={i+2} />
                  <span className="font-bold text-[13px] text-foreground leading-tight">{t(a.labelKey)}</span>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>

        {/* Announcements Preview */}
        {announcements.length > 0 && (
          <div className="px-5 mb-8">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-extrabold text-lg text-foreground">{t('latestUpdate')}</h2>
              <Link href="/announcements" className="text-xs font-bold text-teal-600 hover:underline">{t('seeAll')}</Link>
            </div>
            <div 
              className="rounded-[24px] p-5 relative overflow-hidden shadow-lg shadow-blue-900/10 border border-white/20"
              style={{ background: `linear-gradient(135deg, ${announcements[0].colorTheme?.split(',')[0] || '#2266DD'}, ${announcements[0].colorTheme?.split(',')[1] || '#7C3AED'})` }}
            >
              {announcements[0].urgent && (
                <span className="bg-white/20 backdrop-blur-md rounded-lg px-2.5 py-1 text-[10px] font-bold text-white mb-3 inline-flex items-center gap-1 shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" /> URGENT
                </span>
              )}
              <h3 className="font-black text-[15px] text-white mb-2 leading-tight drop-shadow-sm">{announcements[0].title}</h3>
              <p className="text-xs text-white/85 leading-relaxed font-medium mb-3 line-clamp-2">{announcements[0].body}</p>
              <div className="text-[10px] font-bold text-white/60 tracking-wide uppercase">{new Date(announcements[0].createdAt || Date.now()).toLocaleDateString()}</div>
            </div>
          </div>
        )}
      </div>
      <BottomNav />
    </AppShell>
  );
}
