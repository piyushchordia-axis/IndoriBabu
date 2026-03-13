import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useSendOtp, useVerifyOtp } from "@workspace/api-client-react";
import { AppShell, GlassCard, BlobIcon } from "@/components/SharedUI";
import { BottomNav } from "@/components/BottomNav";
import { User, Phone, Package, Sparkles, LogOut, ChevronRight, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";

export function Profile() {
  const { user, isLoggedIn, logout } = useAuth();
  const { lang, setLang, t } = useLanguage();
  const { toast } = useToast();
  
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [step, setStep] = useState<"phone" | "otp">("phone");

  const sendOtp = useSendOtp({
    mutation: {
      onSuccess: () => setStep("otp"),
      onError: (err) => toast({ variant: "destructive", title: t('sendError'), description: err.message || t('sendError') })
    }
  });

  const verifyOtp = useVerifyOtp({
    mutation: {
      onSuccess: () => {
        toast({ title: t('welcomeBack'), description: t('welcomeBackDesc') });
        window.location.reload(); 
      },
      onError: (err) => toast({ variant: "destructive", title: t('invalidOtp'), description: err.message || t('invalidOtpDesc') })
    }
  });

  const handleSendOtp = () => {
    if (phone.length < 10) return toast({ title: t('invalidPhone'), description: t('invalidPhoneDesc') });
    sendOtp.mutate({ data: { phone } });
  };

  const handleVerify = () => {
    if (otp.length < 6) return toast({ title: t('invalidOtp'), description: t('invalidOtpDesc') });
    verifyOtp.mutate({ data: { phone, otp } });
  };

  return (
    <AppShell>
      <div className="pb-24">
        <div className="p-5 pt-8">
          <h1 className="font-black text-2xl text-foreground">{t('profile')}</h1>
        </div>

        {!isLoggedIn ? (
          <div className="px-5">
            <GlassCard className="p-8 text-center mb-5 bg-gradient-to-b from-white/40 to-white/10">
              <div className="w-20 h-20 rounded-[24px] bg-gradient-to-br from-primary to-amber-500 mx-auto flex items-center justify-center shadow-xl shadow-primary/30 mb-6 rotate-3">
                <User size={36} color="white" className="-rotate-3" />
              </div>
              <h2 className="font-black text-2xl text-foreground mb-2">{t('signIn')}</h2>
              <p className="text-sm font-medium text-foreground/60 mb-8 px-2">{t('loginPrompt')}</p>

              {step === "phone" ? (
                <div className="flex flex-col gap-4">
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground/40 font-bold">+91</div>
                    <input 
                      type="tel" 
                      value={phone} 
                      onChange={e => setPhone(e.target.value)}
                      placeholder={t('enterMobile')}
                      className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-2xl py-4 pl-12 pr-4 font-bold text-foreground outline-none transition-all"
                    />
                  </div>
                  <button 
                    onClick={handleSendOtp}
                    disabled={sendOtp.isPending}
                    className="w-full py-4 rounded-2xl text-white font-black text-[15px] bg-gradient-to-r from-primary to-amber-500 shadow-lg shadow-primary/30 hover:-translate-y-0.5 transition-transform disabled:opacity-50"
                  >
                    {sendOtp.isPending ? t('sending') : t('getOtp')}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-4 animate-in fade-in zoom-in-95">
                  <div className="text-sm font-bold text-primary mb-1">{t('otpSentTo')} {phone}</div>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 text-xs text-amber-700 font-semibold text-center">
                    {lang === "hi" ? "डेमो OTP: 123456" : "Demo OTP: 123456"}
                  </div>
                  <input 
                    type="text" 
                    value={otp} 
                    onChange={e => setOtp(e.target.value)}
                    placeholder={t('enterOtp')}
                    className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-2xl py-4 px-4 font-black text-center text-xl text-foreground outline-none tracking-[0.5em] transition-all"
                    maxLength={6}
                  />
                  <button 
                    onClick={handleVerify}
                    disabled={verifyOtp.isPending}
                    className="w-full py-4 rounded-2xl text-white font-black text-[15px] bg-gradient-to-r from-primary to-amber-500 shadow-lg shadow-primary/30 hover:-translate-y-0.5 transition-transform disabled:opacity-50"
                  >
                    {verifyOtp.isPending ? t('verifying') : t('verifyLogin')}
                  </button>
                  <button onClick={() => setStep("phone")} className="text-xs font-bold text-foreground/50 hover:text-primary mt-2">{t('changeNumber')}</button>
                </div>
              )}
            </GlassCard>

            <div className="flex items-start gap-3 p-4 bg-teal-500/10 border border-teal-500/20 rounded-2xl">
              <ShieldCheck size={20} className="text-teal-600 flex-shrink-0 mt-0.5" />
              <p className="text-xs font-medium text-teal-800 leading-relaxed">{t('browseNote')}</p>
            </div>
          </div>
        ) : (
          <div className="px-5 flex flex-col gap-4">
            <GlassCard className="p-5 flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-amber-500 flex items-center justify-center shadow-lg shadow-primary/30 text-white font-black text-xl">
                {user?.name?.[0] || 'U'}
              </div>
              <div className="flex-1">
                <div className="font-black text-lg text-foreground leading-tight mb-1">{user?.name || 'Indori Traveler'}</div>
                <div className="text-xs font-bold text-foreground/50">{user?.phone}</div>
              </div>
              {user?.role === 'admin' && (
                <Link href="/admin" className="px-3 py-1.5 bg-foreground/10 rounded-lg text-xs font-bold hover:bg-foreground/20 transition-colors">{t('admin')}</Link>
              )}
            </GlassCard>

            <GlassCard className="overflow-hidden">
              {[
                { icon: Package, labelKey: "myBookings" as const, color: "orange", path: "/bookings" },
                { icon: Sparkles, labelKey: "customTour" as const, color: "purple", path: "/custom-tour" },
              ].map((item, i) => (
                <Link key={i} href={item.path}>
                  <div className={`flex items-center gap-4 p-4 hover:bg-foreground/5 transition-colors cursor-pointer ${i===0 ? 'border-b border-glass-border' : ''}`}>
                    <BlobIcon icon={item.icon} color={item.color as any} size={18} containerSize={40} shapeIdx={i} />
                    <span className="flex-1 font-bold text-[15px] text-foreground">{t(item.labelKey)}</span>
                    <ChevronRight size={18} className="text-foreground/30" />
                  </div>
                </Link>
              ))}
              <div className="flex items-center gap-4 p-4 hover:bg-foreground/5 transition-colors cursor-pointer border-t border-glass-border" onClick={() => window.open('https://wa.me/918959201008', '_blank')}>
                <BlobIcon icon={Phone} color="teal" size={18} containerSize={40} shapeIdx={3} />
                <span className="flex-1 font-bold text-[15px] text-foreground">{t('contactSupport')}</span>
                <ChevronRight size={18} className="text-foreground/30" />
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <div className="font-bold text-sm text-foreground mb-4 uppercase tracking-wide">
                {t('languagePref')}
              </div>
              <div className="flex bg-foreground/5 p-1 rounded-xl">
                <button 
                  onClick={() => setLang("en")}
                  className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${lang === "en" ? 'bg-white shadow-sm text-primary' : 'text-foreground/50 hover:text-foreground'}`}
                >English</button>
                <button 
                  onClick={() => setLang("hi")}
                  className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all font-hindi ${lang === "hi" ? 'bg-white shadow-sm text-primary' : 'text-foreground/50 hover:text-foreground'}`}
                >हिंदी</button>
              </div>
            </GlassCard>

            <button 
              onClick={logout}
              className="w-full p-4 mt-2 bg-red-50 text-red-600 border border-red-100 rounded-2xl font-black text-[15px] flex items-center justify-center gap-2 hover:bg-red-100 transition-colors"
            >
              <LogOut size={18} /> {t('logout')}
            </button>
          </div>
        )}
      </div>
      <BottomNav />
    </AppShell>
  );
}
