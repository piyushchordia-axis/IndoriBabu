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
    destinations: "Destinations", totalPayable: "Total Payable Now", payNow: "Pay Now",
    tagline: "Tours & Travels • Since 2010",
    seatsLeft: "seats left",
    viewTour: "View →",
    uncategorized: "Uncategorized",
    toursAvailable: "tours available",
    completeBooking: "Complete Booking",
    numberOfMembers: "Number of Members",
    paymentOption: "Payment Option",
    advance50: "Advance (50%)",
    payRestBefore: "Pay rest before departure",
    fullPayment: "Full Payment",
    noFurtherPayment: "No further payment needed",
    processing: "Processing...",
    securePayment: "Powered by Secure Payment Gateway",
    toDate: "to",
    ofSeats: "of",
    seatsLeftFull: "seats left",
    soldOut: "SOLD OUT",
    overview: "Overview",
    hotels: "Hotels",
    includes: "Includes",
    nightsStay: "Night(s) Premium Stay",
    night: "Night",
    nights: "Nights",
    noBookings: "No Bookings Yet",
    noBookingsDesc: "You haven't booked any tours with us.",
    exploreTours: "Explore Tours",
    bookingId: "Booking ID",
    travelDate: "Travel Date",
    members: "Members",
    persons: "Persons",
    paidTotal: "Paid / Total",
    pendingDate: "Pending",
    payBalance: "Pay Balance →",
    enterMobile: "Enter mobile number",
    getOtp: "Get OTP",
    otpSentTo: "OTP sent to",
    enterOtp: "Enter 6-digit OTP",
    verifyLogin: "Verify & Login",
    changeNumber: "Change Number",
    sending: "Sending...",
    verifying: "Verifying...",
    browseNote: "You can browse all tours freely. Login is required only to manage bookings.",
    languagePref: "Language Preference",
    contactSupport: "Contact Support",
    allTours: "All Tours",
    toursLabel: "Tours",
    travellers: "Travellers",
    rating: "Rating",
    bookingSuccess: "Booking Successful!",
    bookingSuccessDesc: "Your tour has been booked.",
    bookingError: "Error",
    bookingErrorDesc: "Could not complete booking.",
    invalidPhone: "Invalid Phone",
    invalidPhoneDesc: "Enter 10 digit number",
    invalidOtp: "Invalid OTP",
    invalidOtpDesc: "Enter 6 digit OTP",
    sendError: "Error",
    welcomeBack: "Welcome back!",
    welcomeBackDesc: "Successfully logged in.",
    maybeLater: "Maybe later",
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
    destinations: "गंतव्य", totalPayable: "कुल देय राशि", payNow: "भुगतान करें",
    tagline: "टूर्स & ट्रेवल्स • 2010 से",
    seatsLeft: "सीटें बाकी",
    viewTour: "देखें →",
    uncategorized: "अवर्गीकृत",
    toursAvailable: "यात्राएं उपलब्ध हैं",
    completeBooking: "बुकिंग पूरी करें",
    numberOfMembers: "सदस्यों की संख्या",
    paymentOption: "भुगतान विकल्प",
    advance50: "अग्रिम (50%)",
    payRestBefore: "शेष राशि प्रस्थान से पहले दें",
    fullPayment: "पूरा भुगतान",
    noFurtherPayment: "और कोई भुगतान नहीं",
    processing: "प्रक्रिया जारी है...",
    securePayment: "सुरक्षित पेमेंट गेटवे द्वारा संचालित",
    toDate: "से",
    ofSeats: "में से",
    seatsLeftFull: "सीटें बाकी",
    soldOut: "बिक गया",
    overview: "विवरण",
    hotels: "होटल",
    includes: "सुविधाएं",
    nightsStay: "रात प्रीमियम ठहराव",
    night: "रात",
    nights: "रातें",
    noBookings: "कोई बुकिंग नहीं",
    noBookingsDesc: "आपने अभी तक कोई यात्रा बुक नहीं की है।",
    exploreTours: "यात्राएं देखें",
    bookingId: "बुकिंग आईडी",
    travelDate: "यात्रा तिथि",
    members: "सदस्य",
    persons: "व्यक्ति",
    paidTotal: "चुकाया / कुल",
    pendingDate: "लंबित",
    payBalance: "बकाया चुकाएं →",
    enterMobile: "मोबाइल नंबर दर्ज करें",
    getOtp: "OTP प्राप्त करें",
    otpSentTo: "OTP भेजा गया",
    enterOtp: "6-अंकीय OTP दर्ज करें",
    verifyLogin: "सत्यापित करें और लॉग इन करें",
    changeNumber: "नंबर बदलें",
    sending: "भेजा जा रहा है...",
    verifying: "सत्यापित हो रहा है...",
    browseNote: "बिना लॉग इन के यात्राएं देख सकते हैं। बुकिंग के लिए लॉग इन आवश्यक है।",
    languagePref: "भाषा प्राथमिकता",
    contactSupport: "संपर्क करें",
    allTours: "सभी यात्राएं",
    toursLabel: "यात्राएं",
    travellers: "यात्री",
    rating: "रेटिंग",
    bookingSuccess: "बुकिंग सफल!",
    bookingSuccessDesc: "आपकी यात्रा बुक हो गई है।",
    bookingError: "त्रुटि",
    bookingErrorDesc: "बुकिंग पूरी नहीं हो सकी।",
    invalidPhone: "गलत नंबर",
    invalidPhoneDesc: "10 अंकों का नंबर दर्ज करें",
    invalidOtp: "गलत OTP",
    invalidOtpDesc: "6 अंकों का OTP दर्ज करें",
    sendError: "त्रुटि",
    welcomeBack: "स्वागत है!",
    welcomeBackDesc: "सफलतापूर्वक लॉग इन हो गए।",
    maybeLater: "अभी नहीं",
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
