import { useGetAnnouncements } from "@workspace/api-client-react";
import { Bell, Megaphone, Sparkles, Train } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell, BlobIcon } from "@/components/SharedUI";
import { BottomNav } from "@/components/BottomNav";
import { formatDistanceToNow } from "date-fns";

export function Announcements() {
  const { t, lang } = useLanguage();
  const { data: items = [], isLoading } = useGetAnnouncements();

  const getIcon = (iconName?: string) => {
    if (iconName === 'sparkles') return Sparkles;
    if (iconName === 'train') return Train;
    return Megaphone;
  };

  return (
    <AppShell>
      <div className="pb-24">
        <div className="p-5 pt-8">
          <h1 className="font-black text-2xl text-foreground mb-1">{t('announcements')}</h1>
          <p className="text-xs font-medium text-foreground/50">Latest news and offers from Indori Babu</p>
        </div>

        <div className="px-5 flex flex-col gap-4">
          {isLoading ? (
            Array(4).fill(0).map((_, i) => <div key={i} className="h-32 bg-foreground/5 animate-pulse rounded-3xl" />)
          ) : items.length === 0 ? (
            <div className="text-center py-10 opacity-50">No announcements yet.</div>
          ) : items.map((item) => {
            const Icon = getIcon(item.icon);
            const c1 = item.colorTheme?.split(',')[0] || '#2266DD';
            const c2 = item.colorTheme?.split(',')[1] || '#7C3AED';
            
            return (
              <div 
                key={item.id} 
                className="rounded-[24px] p-5 shadow-lg shadow-black/5 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${c1}, ${c2})` }}
              >
                <div className="absolute -right-6 -bottom-6 opacity-10"><Icon size={120} color="white" /></div>
                
                <div className="relative z-10 flex gap-4">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-[18px] flex items-center justify-center flex-shrink-0 shadow-inner">
                    <Icon size={24} color="white" />
                  </div>
                  
                  <div className="flex-1 pt-1">
                    {item.urgent && (
                      <span className="bg-white/20 backdrop-blur-md rounded-lg px-2 py-1 text-[9px] font-bold text-white mb-2 inline-flex uppercase tracking-wider items-center gap-1.5 shadow-sm">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" /> Urgent
                      </span>
                    )}
                    <h3 className="font-black text-base text-white mb-1.5 leading-tight">{item.title}</h3>
                    <p className="text-[13px] text-white/90 leading-relaxed font-medium mb-3">{item.body}</p>
                    <div className="text-[10px] font-bold text-white/60 tracking-wider uppercase">
                      {item.createdAt ? formatDistanceToNow(new Date(item.createdAt), { addSuffix: true }) : 'Recently'}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <BottomNav />
    </AppShell>
  );
}
