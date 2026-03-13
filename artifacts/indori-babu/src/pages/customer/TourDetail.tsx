import { useState } from "react";
import { useGetTour, useCreateBooking } from "@workspace/api-client-react";
import { useRoute, Link, useLocation } from "wouter";
import { MapPin, Calendar, Clock, ArrowLeft, Heart, Share2, CheckCircle, XCircle, Hotel as HotelIcon, Mountain, MessageSquare, Users, User } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { AppShell, GlassCard, StatusChip, BlobIcon } from "@/components/SharedUI";
import { BLOBS } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

export function TourDetail() {
  const [, params] = useRoute("/tours/:id");
  const { t, lang } = useLanguage();
  const { isLoggedIn } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [tab, setTab] = useState<"about" | "hotels" | "inclusions">("about");
  const [showBooking, setShowBooking] = useState(false);
  const [showLoginGate, setShowLoginGate] = useState(false);
  const [members, setMembers] = useState(1);
  const [payType, setPayType] = useState<"advance" | "full">("advance");

  const { data: tour, isLoading } = useGetTour(Number(params?.id), {
    query: { enabled: !!params?.id }
  });

  const createBooking = useCreateBooking({
    mutation: {
      onSuccess: () => {
        toast({ title: t('bookingSuccess'), description: t('bookingSuccessDesc') });
        setLocation("/bookings");
      },
      onError: () => {
        toast({ variant: "destructive", title: t('bookingError'), description: t('bookingErrorDesc') });
      }
    }
  });

  if (isLoading || !tour) return <AppShell><div className="flex h-full items-center justify-center p-8"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin"/></div></AppShell>;

  const seatsLeft = tour.seats - (tour.bookedSeats || 0);
  const pct = ((tour.bookedSeats || 0) / tour.seats) * 100;
  const isSoldOut = tour.status === "sold_out";
  const advancePct = (tour as any).advancePercent || 50;

  const handleBookNowClick = () => {
    if (isSoldOut) return;
    if (!isLoggedIn) {
      setShowLoginGate(true);
    } else {
      setShowBooking(true);
    }
  };

  const submitBooking = () => {
    createBooking.mutate({
      data: {
        tourId: tour.id,
        members,
        paymentType: payType
      }
    });
  };

  if (showBooking) {
    const advanceAmt = members * (tour.price * (advancePct / 100));
    const fullAmt = members * tour.price;
    const grad1 = tour.gradient?.[0] || '#E85D26';
    const grad2 = tour.gradient?.[1] || '#D4900A';

    return (
      <AppShell>
        <div className="pb-10">
          <div className="p-5 flex items-center gap-4 border-b border-glass-border">
            <button onClick={() => setShowBooking(false)} className="w-10 h-10 blob-shape-2 bg-glass-bg border border-glass-border flex items-center justify-center hover:bg-glass-hover transition-colors">
              <ArrowLeft size={18} className="text-foreground" />
            </button>
            <span className="font-black text-xl text-foreground">{t('completeBooking')}</span>
          </div>

          <div className="p-5 flex flex-col gap-4">
            <GlassCard className="p-5">
              <h3 className="font-black text-lg text-foreground leading-tight mb-2">
                {lang === 'hi' ? tour.title : (tour.titleEn || tour.title)}
              </h3>
              <div className="text-xs font-semibold text-foreground/50 flex items-center gap-2">
                <Calendar size={14} className="text-primary" /> {tour.startDate} – {tour.endDate}
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="font-bold text-sm text-foreground mb-4 uppercase tracking-wide">{t('numberOfMembers')}</div>
              <div className="flex items-center gap-6">
                <button onClick={() => setMembers(Math.max(1, members-1))} className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-2xl font-bold hover:bg-primary/20 transition-colors">−</button>
                <span className="font-display font-black text-4xl text-foreground w-10 text-center">{members}</span>
                <button onClick={() => setMembers(Math.min(seatsLeft, members+1))} className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary text-2xl font-bold hover:bg-primary/20 transition-colors">+</button>
                <span className="text-xs font-bold text-foreground/40 mt-1">× ₹{tour.price.toLocaleString()}</span>
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="font-bold text-sm text-foreground mb-4 uppercase tracking-wide">{t('paymentOption')}</div>
              
              <div 
                onClick={() => setPayType("advance")} 
                className={`border-2 rounded-2xl p-4 mb-3 cursor-pointer transition-all ${payType === "advance" ? 'border-primary bg-primary/5' : 'border-glass-border hover:border-primary/50'}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-sm text-foreground">{t('advance50').replace('50', String(advancePct))}</div>
                    <div className="text-xs font-medium text-foreground/50 mt-1">{t('payRestBefore')}</div>
                  </div>
                  <div className="font-display font-black text-xl text-primary">₹{advanceAmt.toLocaleString()}</div>
                </div>
              </div>

              <div 
                onClick={() => setPayType("full")} 
                className={`border-2 rounded-2xl p-4 cursor-pointer transition-all ${payType === "full" ? 'border-primary bg-primary/5' : 'border-glass-border hover:border-primary/50'}`}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-sm text-foreground">{t('fullPayment')}</div>
                    <div className="text-xs font-medium text-foreground/50 mt-1">{t('noFurtherPayment')}</div>
                  </div>
                  <div className="font-display font-black text-xl text-primary">₹{fullAmt.toLocaleString()}</div>
                </div>
              </div>
            </GlassCard>

            <div 
              className="rounded-3xl p-6 shadow-xl mt-4 relative overflow-hidden"
              style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})`, boxShadow: `0 12px 30px ${grad1}40` }}
            >
              <div className="absolute -right-10 -bottom-10 opacity-10"><Mountain size={150} color="white"/></div>
              <div className="relative z-10">
                <div className="flex justify-between items-end mb-2">
                  <div className="text-sm font-bold text-white/80 uppercase tracking-wider">{t('totalPayable')}</div>
                  <div className="text-xs font-medium text-white/70">{members} × ₹{payType==="advance" ? (tour.price*(advancePct/100)).toLocaleString() : tour.price.toLocaleString()}</div>
                </div>
                <div className="font-display font-black text-4xl text-white mb-6">
                  ₹{(payType==="advance" ? advanceAmt : fullAmt).toLocaleString()}
                </div>
                
                <button 
                  onClick={submitBooking}
                  disabled={createBooking.isPending}
                  className="w-full py-4 bg-white text-foreground font-black text-lg rounded-2xl shadow-[0_4px_15px_rgba(255,255,255,0.3)] hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {createBooking.isPending ? t('processing') : `💳 ${t('payNow')}`}
                </button>
                <div className="text-xs font-medium text-white/70 text-center mt-4">
                  {t('securePayment')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </AppShell>
    );
  }

  const grad1 = tour.gradient?.[0] || '#2266DD';
  const grad2 = tour.gradient?.[1] || '#7C3AED';

  return (
    <AppShell>
      <div className="pb-24">
        {/* Hero */}
        <div 
          className="h-[280px] relative flex items-center justify-center overflow-hidden"
          style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})` }}
        >
          <div className="absolute inset-0 opacity-15"><Mountain size={200} color="#fff" className="absolute -bottom-10 -right-10" /></div>
          
          <button onClick={() => setLocation('/tours')} className="absolute top-5 left-5 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-colors z-20">
            <ArrowLeft size={18} color="#fff" />
          </button>
          
          <div className="absolute top-5 right-5 flex gap-2 z-20">
            <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-colors">
              <Heart size={18} color="#fff" />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center hover:bg-white/30 transition-colors">
              <Share2 size={18} color="#fff" />
            </button>
          </div>
          
          <div className="absolute bottom-0 left-0 right-0 p-6 pt-16 bg-gradient-to-t from-black/60 to-transparent z-10">
            <StatusChip status={tour.status} />
            <h1 className="font-black text-3xl text-white mt-3 leading-tight drop-shadow-lg">
              {lang === 'hi' && tour.title ? tour.title : (tour.titleEn || tour.title)}
            </h1>
          </div>
        </div>

        {/* Info Strip */}
        <div className="px-5 mt-4 -translate-y-8 relative z-20">
          <div className="flex gap-3">
            <GlassCard className="flex-1 p-3.5 flex items-center gap-3 bg-background/90 backdrop-blur-xl shadow-lg border-white/40">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${grad1}15` }}>
                <Calendar size={16} style={{ color: grad1 }} />
              </div>
              <div className="text-[11px] font-bold text-foreground leading-tight">{tour.startDate}<br/><span className="text-foreground/50 font-medium">{t('toDate')} {tour.endDate}</span></div>
            </GlassCard>
            <GlassCard className="flex-1 p-3.5 flex items-center gap-3 bg-background/90 backdrop-blur-xl shadow-lg border-white/40">
              <div className="w-8 h-8 rounded-full flex items-center justify-center bg-foreground/5">
                <Clock size={16} className="text-foreground/70" />
              </div>
              <div className="text-[11px] font-bold text-foreground leading-tight">{tour.duration?.split('/')[0]}<br/><span className="text-foreground/50 font-medium">{tour.duration?.split('/')[1] || ''}</span></div>
            </GlassCard>
          </div>
        </div>

        {/* Price Box */}
        <div className="px-5 mb-6 -mt-2">
          <GlassCard className="p-5 flex justify-between items-center border-l-4" style={{ borderLeftColor: grad1 }}>
            <div>
              <div className="text-[10px] font-bold text-foreground/40 uppercase tracking-widest mb-1">{t('price')}</div>
              <div className="font-display font-black text-3xl" style={{ color: grad1 }}>₹{tour.price?.toLocaleString()}</div>
            </div>
            <div className="text-right">
              <div className="text-xs font-bold text-foreground mb-2 flex items-center gap-1.5 justify-end">
                <Users size={14} className="text-primary"/> {seatsLeft} {t('ofSeats')} {tour.seats} {t('seatsLeftFull')}
              </div>
              <div className="w-32 h-2.5 bg-foreground/10 rounded-full overflow-hidden">
                <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: `linear-gradient(90deg, ${grad1}, ${grad2})` }} />
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Tabs */}
        <div className="px-5 mb-5 flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {[
            { id: "about", labelKey: "overview" as const },
            { id: "hotels", labelKey: "hotels" as const },
            { id: "inclusions", labelKey: "includes" as const }
          ].map(tabItem => (
            <button 
              key={tabItem.id} 
              onClick={() => setTab(tabItem.id as any)}
              className={`whitespace-nowrap px-5 py-2.5 rounded-full text-xs font-bold transition-all ${
                tab === tabItem.id 
                  ? 'text-white shadow-lg' 
                  : 'bg-glass-bg border border-glass-border text-foreground/60 hover:text-foreground'
              }`}
              style={tab === tabItem.id ? { background: `linear-gradient(135deg, ${grad1}, ${grad2})`, boxShadow: `0 4px 15px ${grad1}40` } : {}}
            >
              {t(tabItem.labelKey)}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="px-5">
          {tab === "about" && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
              <GlassCard className="p-5 mb-4">
                <p className="text-[13px] text-foreground/70 leading-relaxed font-medium mb-5">{tour.description}</p>
                <div className="font-bold text-sm text-foreground mb-3">{t('destinations')}</div>
                <div className="flex flex-wrap gap-2.5">
                  {tour.destinations?.map((d: string) => (
                    <span key={d} className="bg-foreground/5 border border-foreground/10 rounded-lg px-3 py-1.5 text-[11px] font-bold text-foreground/80">
                      {d}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {tab === "hotels" && (
            <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-4 duration-300">
              {tour.hotels?.map((h: any, i: number) => (
                <GlassCard key={h.city} className="p-4 flex items-center gap-4">
                  <BlobIcon icon={HotelIcon} color={i % 2 === 0 ? "blue" : "teal"} size={18} containerSize={42} shapeIdx={i} />
                  <div className="flex-1">
                    <div className="font-bold text-[15px] text-foreground mb-0.5">{h.city}</div>
                    <div className="text-xs font-medium text-foreground/50">{h.nights} {h.nights === 1 ? t('night') : t('nights')} {t('nightsStay').split(' ').slice(1).join(' ')}</div>
                  </div>
                  <div className="bg-blue-500/10 text-blue-600 border border-blue-500/20 rounded-lg px-3 py-1 text-[11px] font-black uppercase">
                    {h.nights}N
                  </div>
                </GlassCard>
              ))}
            </div>
          )}

          {tab === "inclusions" && (
            <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <GlassCard className="p-5">
                <div className="font-black text-sm text-green-600 mb-4 flex items-center gap-2 uppercase tracking-wide">
                  <CheckCircle size={16} /> {t('inclusions')}
                </div>
                <div className="flex flex-col gap-3">
                  {tour.inclusions?.map((inc: string) => (
                    <div key={inc} className="flex gap-3 text-[13px] font-medium text-foreground/70 items-start">
                      <div className="w-5 h-5 rounded-full bg-green-500/10 flex items-center justify-center flex-shrink-0 mt-0.5"><CheckCircle size={12} className="text-green-600" /></div>
                      {inc}
                    </div>
                  ))}
                </div>
              </GlassCard>
              <GlassCard className="p-5">
                <div className="font-black text-sm text-red-500 mb-4 flex items-center gap-2 uppercase tracking-wide">
                  <XCircle size={16} /> {t('exclusions')}
                </div>
                <div className="flex flex-col gap-3">
                  {tour.exclusions?.map((ex: string) => (
                    <div key={ex} className="flex gap-3 text-[13px] font-medium text-foreground/70 items-start">
                      <div className="w-5 h-5 rounded-full bg-red-500/10 flex items-center justify-center flex-shrink-0 mt-0.5"><XCircle size={12} className="text-red-500" /></div>
                      {ex}
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-2xl border-t border-glass-border p-4 z-50 flex gap-3">
        <a 
          href={`https://wa.me/918959201008?text=${lang === 'hi' ? 'मुझे' : "I'm interested in"} ${tour.title}`} 
          target="_blank" rel="noreferrer"
          className="flex-1 bg-green-50 border border-green-200 rounded-[18px] p-4 flex flex-col items-center justify-center gap-1 transition-all hover:bg-green-100"
        >
          <MessageSquare size={20} className="text-green-600" />
          <span className="font-bold text-[10px] text-green-700 uppercase tracking-wider">WhatsApp</span>
        </a>
        <button 
          onClick={handleBookNowClick}
          disabled={isSoldOut}
          className="flex-[2.5] rounded-[18px] p-4 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
          style={isSoldOut ? { background: 'var(--color-glass-bg)', border: '1px solid var(--color-glass-border)', color: 'var(--color-foreground)', opacity: 0.5 } : { background: `linear-gradient(135deg, ${grad1}, ${grad2})`, color: 'white', boxShadow: `0 8px 25px ${grad1}50` }}
        >
          <span className="font-black text-[15px]">{isSoldOut ? t('soldOut') : `${t('bookNow')} →`}</span>
        </button>
      </div>

      {/* Login Gate Bottom Sheet */}
      {showLoginGate && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[200] flex items-end justify-center" onClick={() => setShowLoginGate(false)}>
          <div 
            className="w-full max-w-[480px] bg-background rounded-t-[32px] p-6 pb-12 shadow-[0_-10px_40px_rgba(0,0,0,0.2)] animate-in slide-in-from-bottom border-t border-white/20"
            onClick={e => e.stopPropagation()}
          >
            <div className="w-12 h-1.5 rounded-full bg-foreground/10 mx-auto mb-8" />
            
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-xl rotate-3"
              style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})`, boxShadow: `0 10px 25px ${grad1}40` }}
            >
              <User size={30} color="white" className="-rotate-3" />
            </div>

            <div className="text-center mb-8">
              <h2 className="font-black text-2xl text-foreground mb-2">{t('loginToBook')}</h2>
              <p className="text-sm text-foreground/60 font-medium px-4">
                {lang === "hi" 
                  ? `"${tour.title}" बुक करने के लिए कृपया पहले लॉग इन करें।`
                  : `Sign in to book "${tour.titleEn || tour.title}" and manage your trip.`}
              </p>
            </div>

            <button 
              onClick={() => { setShowLoginGate(false); setLocation('/profile'); }}
              className="w-full p-4 rounded-2xl text-white font-black text-base flex items-center justify-center gap-2 mb-3 shadow-lg hover:scale-[1.02] transition-transform"
              style={{ background: `linear-gradient(135deg, ${grad1}, ${grad2})`, boxShadow: `0 8px 25px ${grad1}40` }}
            >
              <User size={18} /> {t('loginWithMobile')}
            </button>
            
            <button 
              onClick={() => setShowLoginGate(false)}
              className="w-full p-4 rounded-2xl bg-foreground/5 text-foreground/70 font-bold text-sm hover:bg-foreground/10 transition-colors"
            >
              {t('maybeLater')}
            </button>
          </div>
        </div>
      )}
    </AppShell>
  );
}
