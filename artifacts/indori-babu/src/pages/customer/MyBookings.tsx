import { useGetBookings } from "@workspace/api-client-react";
import { MapPin, Calendar, Users, ArrowLeft, PackageOpen } from "lucide-react";
import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell, GlassCard, StatusChip } from "@/components/SharedUI";

export function MyBookings() {
  const { t } = useLanguage();
  const { data: bookings = [], isLoading } = useGetBookings();

  return (
    <AppShell>
      <div className="pb-20">
        <div className="p-5 pt-8 flex items-center gap-4 border-b border-glass-border mb-4">
          <Link href="/profile">
            <div className="w-10 h-10 blob-shape-2 bg-glass-bg border border-glass-border flex items-center justify-center hover:bg-glass-hover transition-colors cursor-pointer">
              <ArrowLeft size={18} className="text-foreground" />
            </div>
          </Link>
          <span className="font-black text-2xl text-foreground">{t('myBookings')}</span>
        </div>

        <div className="px-5 flex flex-col gap-4">
          {isLoading ? (
            Array(2).fill(0).map((_, i) => <div key={i} className="h-48 bg-foreground/5 animate-pulse rounded-3xl" />)
          ) : bookings.length === 0 ? (
            <div className="text-center py-16 flex flex-col items-center">
              <div className="w-20 h-20 rounded-full bg-foreground/5 flex items-center justify-center mb-4">
                <PackageOpen size={32} className="text-foreground/30" />
              </div>
              <h3 className="font-black text-lg text-foreground mb-2">{t('noBookings')}</h3>
              <p className="text-sm font-medium text-foreground/50 mb-6">{t('noBookingsDesc')}</p>
              <Link href="/tours">
                <button className="px-6 py-3 bg-gradient-to-r from-primary to-amber-500 text-white rounded-xl font-bold shadow-lg shadow-primary/20">
                  {t('exploreTours')}
                </button>
              </Link>
            </div>
          ) : bookings.map(b => (
            <GlassCard key={b.id} className="overflow-hidden">
              <div className="h-20 bg-gradient-to-r from-teal-600 to-blue-600 p-4 flex items-end justify-between relative overflow-hidden">
                <div className="absolute -right-4 -top-4 opacity-20"><MapPin size={80} color="white"/></div>
                <h3 className="font-black text-[17px] text-white relative z-10 leading-tight drop-shadow-md max-w-[70%]">{b.tourTitle}</h3>
                <div className="relative z-10"><StatusChip status={b.status} /></div>
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                  <div className="text-[10px] font-bold text-foreground/40 tracking-wider uppercase">{t('bookingId')}</div>
                  <div className="font-display font-black text-sm text-foreground">#{b.id.toString().padStart(6, '0')}</div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4 bg-foreground/5 rounded-xl p-3">
                  <div className="flex gap-2 items-center">
                    <Calendar size={14} className="text-primary" />
                    <div>
                      <div className="text-[9px] font-bold text-foreground/40 uppercase">{t('travelDate')}</div>
                      <div className="text-xs font-bold text-foreground">{b.departureDate || t('pendingDate')}</div>
                    </div>
                  </div>
                  <div className="flex gap-2 items-center">
                    <Users size={14} className="text-teal-600" />
                    <div>
                      <div className="text-[9px] font-bold text-foreground/40 uppercase">{t('members')}</div>
                      <div className="text-xs font-bold text-foreground">{b.members} {t('persons')}</div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-glass-border pt-3 flex justify-between items-center">
                  <div>
                    <div className="text-[10px] font-bold text-foreground/40 tracking-wider uppercase mb-0.5">{t('paidTotal')}</div>
                    <div className="font-display font-black text-lg text-green-600">
                      ₹{b.paidAmount?.toLocaleString() || 0} <span className="text-xs text-foreground/40">/ ₹{b.totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                  
                  {b.paymentType === 'advance' && (b.paidAmount || 0) < b.totalAmount && (
                    <button className="bg-green-500/10 text-green-600 border border-green-500/20 px-4 py-2 rounded-xl text-xs font-bold hover:bg-green-500/20 transition-colors">
                      {t('payBalance')}
                    </button>
                  )}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
