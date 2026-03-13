import { useState } from "react";
import { useGetGallery } from "@workspace/api-client-react";
import { Camera, Image as ImageIcon, Map, Mountain, Waves, Trees, Building2 } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell, BlobIcon } from "@/components/SharedUI";
import { BottomNav } from "@/components/BottomNav";

export function Gallery() {
  const { t, lang } = useLanguage();
  const { data: items = [], isLoading } = useGetGallery();
  const [selected, setSelected] = useState<any>(null);

  // Fallback visual icons based on ID if image URL is missing
  const getIcon = (id: number) => {
    const icons = [Mountain, Waves, Trees, Building2, Map];
    return icons[id % icons.length];
  };

  return (
    <AppShell>
      <div className="pb-24">
        <div className="p-5 pt-8">
          <h1 className="font-black text-2xl text-foreground mb-1">{t('gallery')}</h1>
          <p className="text-xs font-medium text-foreground/50">Memories from our past tours</p>
        </div>

        <div className="px-5 columns-2 gap-3 space-y-3">
          {isLoading ? (
            Array(6).fill(0).map((_, i) => <div key={i} className={`bg-foreground/5 animate-pulse rounded-3xl w-full ${i%2===0 ? 'h-48' : 'h-32'} mb-3`} />)
          ) : items.map((item, i) => {
            const Icon = getIcon(item.id);
            const grad1 = item.gradient?.[0] || '#00B894';
            const grad2 = item.gradient?.[1] || '#0099BB';
            
            return (
              <div 
                key={item.id} 
                onClick={() => setSelected(item)}
                className="w-full relative rounded-3xl overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-all hover:-translate-y-1 break-inside-avoid"
                style={{ 
                  height: i % 3 === 0 ? 200 : 140,
                  background: `linear-gradient(135deg, ${grad1}, ${grad2})` 
                }}
              >
                {item.imageUrl ? (
                  <img src={item.imageUrl} alt={item.caption} className="w-full h-full object-cover mix-blend-overlay opacity-80" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    <Icon size={50} color="white" />
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-3">
                  <div className="font-bold text-[11px] text-white leading-tight mb-0.5 drop-shadow-sm">{item.caption}</div>
                  <div className="text-[9px] font-medium text-white/70 uppercase tracking-wider">{item.tourLabel}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <BottomNav />

      {/* Lightbox */}
      {selected && (
        <div 
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[200] flex items-center justify-center p-6 animate-in fade-in duration-200"
          onClick={() => setSelected(null)}
        >
          <div 
            className="w-full max-w-sm rounded-[32px] p-6 text-center relative overflow-hidden"
            style={{ background: `linear-gradient(135deg, ${selected.gradient?.[0] || '#00B894'}, ${selected.gradient?.[1] || '#0099BB'})` }}
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 w-8 h-8 bg-black/20 rounded-full text-white font-bold flex items-center justify-center"
            >×</button>
            
            <div className="py-12 flex justify-center opacity-50">
               {selected.imageUrl ? <img src={selected.imageUrl} alt="" className="w-48 h-48 object-cover rounded-2xl" /> : <ImageIcon size={80} color="white" />}
            </div>
            
            <h3 className="font-black text-xl text-white mb-2">{selected.caption}</h3>
            <p className="text-sm font-medium text-white/80 uppercase tracking-widest">{selected.tourLabel}</p>
          </div>
        </div>
      )}
    </AppShell>
  );
}
