import { createContext, useContext, useState, ReactNode, useEffect } from "react";

export type Language = "en" | "hi";

interface LanguageContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: keyof typeof translations.en) => string;
}

const translations = {
  en: {
    home: "Home", tours: "Tours", gallery: "Gallery", updates: "Updates", profile: "Profile",
    exploreAll: "Explore All Tours", bookNow: "Book Now", enquire: "Enquire on WhatsApp",
    duration: "Duration", price: "Per Person", seats: "Seats Left", inclusions: "Inclusions",
    exclusions: "Exclusions", hotelPlan: "Hotel Plan", aboutTour: "About This Tour",
    myBookings: "My Bookings", languages: "Language", signIn: "Sign In",
    customTour: "Custom Tour", customize: "Customize", announcements: "Announcements & Updates",
    admin: "Admin Panel", welcome: "Welcome to", featured: "✨ Featured Tour",
    quickActions: "Quick Actions", latestUpdate: "Latest Update", seeAll: "See All",
    searchPlaceholder: "Search destinations...", loginToBook: "Login to Book",
    loginPrompt: "Sign in to book tours, track your trips and get exclusive offers",
    loginWithMobile: "📱 Login with Mobile", logout: "Sign Out",
    destinations: "Destinations", totalPayable: "Total Payable Now", payNow: "Pay Now"
  },
  hi: {
    home: "होम", tours: "यात्राएं", gallery: "गैलरी", updates: "अपडेट", profile: "प्रोफ़ाइल",
    exploreAll: "सभी यात्राएं देखें", bookNow: "बुक करें", enquire: "WhatsApp पर पूछें",
    duration: "अवधि", price: "प्रति सदस्य", seats: "सीटें बाकी", inclusions: "सुविधाएं",
    exclusions: "अतिरिक्त खर्च", hotelPlan: "होटल योजना", aboutTour: "यात्रा विवरण",
    myBookings: "मेरी बुकिंग", languages: "भाषा", signIn: "लॉग इन करें",
    customTour: "विशेष यात्रा अनुरोध", customize: "कस्टमाइज़", announcements: "घोषणाएं",
    admin: "एडमिन", welcome: "स्वागत है,", featured: "✨ विशेष यात्रा",
    quickActions: "त्वरित क्रिया", latestUpdate: "ताज़ा अपडेट", seeAll: "सभी देखें",
    searchPlaceholder: "यात्रा खोजें...", loginToBook: "बुकिंग के लिए लॉग इन करें",
    loginPrompt: "अपनी बुकिंग ट्रैक करें और विशेष ऑफर पाएं",
    loginWithMobile: "📱 मोबाइल से लॉग इन", logout: "लॉग आउट",
    destinations: "गंतव्य", totalPayable: "कुल देय राशि", payNow: "भुगतान करें"
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("hi");

  useEffect(() => {
    const savedLang = localStorage.getItem("app_lang") as Language;
    if (savedLang && (savedLang === "en" || savedLang === "hi")) {
      setLangState(savedLang);
    }
  }, []);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
    localStorage.setItem("app_lang", newLang);
  };

  const t = (key: keyof typeof translations.en) => {
    return translations[lang][key] || translations.en[key];
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      <div className={lang === "hi" ? "font-hindi" : "font-sans"}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used within LanguageProvider");
  return context;
};
