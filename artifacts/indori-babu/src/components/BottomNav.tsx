import { Home, Map, Camera, Bell, User } from "lucide-react";
import { useLocation, Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { BLOBS, BlobColor } from "@/lib/utils";

const NAV_ITEMS: { id: string; path: string; icon: typeof Home; color: BlobColor; labelEn: string; labelHi: string }[] = [
  { id: "home", path: "/", icon: Home, color: "orange", labelEn: "Home", labelHi: "होम" },
  { id: "tours", path: "/tours", icon: Map, color: "blue", labelEn: "Tours", labelHi: "यात्राएं" },
  { id: "gallery", path: "/gallery", icon: Camera, color: "teal", labelEn: "Gallery", labelHi: "गैलरी" },
  { id: "announcements", path: "/announcements", icon: Bell, color: "purple", labelEn: "Updates", labelHi: "अपडेट" },
  { id: "profile", path: "/profile", icon: User, color: "amber", labelEn: "Profile", labelHi: "प्रोफ़ाइल" },
];

export function BottomNav() {
  const [location] = useLocation();
  const { lang } = useLanguage();

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-background/90 backdrop-blur-2xl border-t border-glass-border px-2 pt-2 pb-5 z-50 flex justify-around items-center">
      {NAV_ITEMS.map((item, idx) => {
        const isActive = location === item.path || (item.path !== "/" && location.startsWith(item.path));
        const [c1, c2] = BLOBS[item.color];
        
        return (
          <Link key={item.id} href={item.path} className="flex flex-col items-center gap-1 w-14 group">
            <div 
              className={`w-10 h-10 flex items-center justify-center transition-all duration-300 ${isActive ? `blob-shape-${idx % 5}` : 'rounded-xl'}`}
              style={{
                background: isActive ? `linear-gradient(135deg, ${c1}, ${c2})` : 'transparent',
                boxShadow: isActive ? `0 4px 16px ${c1}55` : 'none',
              }}
            >
              <item.icon 
                size={18} 
                strokeWidth={isActive ? 2.5 : 1.8}
                className={`transition-colors duration-300 ${isActive ? 'text-white' : 'text-foreground/40 group-hover:text-foreground/70'}`} 
              />
            </div>
            <span 
              className={`text-[9px] text-center leading-tight transition-all duration-300 ${isActive ? 'font-bold' : 'font-medium text-foreground/40'}`}
              style={{ color: isActive ? c1 : undefined }}
            >
              {lang === 'hi' ? item.labelHi : item.labelEn}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
