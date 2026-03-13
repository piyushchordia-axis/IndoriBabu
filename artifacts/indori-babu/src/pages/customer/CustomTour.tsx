import { useState } from "react";
import { useCreateEnquiry } from "@workspace/api-client-react";
import { ArrowLeft, Send, MapPin, Calendar, Users, IndianRupee, MessageSquare, CheckCircle } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";
import { AppShell, GlassCard } from "@/components/SharedUI";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export function CustomTour() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ 
    destination: "", groupSize: "", travelDate: "", budget: "", message: "", 
    name: user?.name || "", phone: user?.phone || "" 
  });
  const [success, setSuccess] = useState(false);

  const update = (k: string, v: any) => setForm(p => ({...p, [k]:v}));

  const createEnquiry = useCreateEnquiry({
    mutation: {
      onSuccess: () => setSuccess(true),
      onError: () => toast({ variant: "destructive", title: "Failed to submit request" })
    }
  });

  const handleSubmit = () => {
    if (!form.name || !form.phone) return toast({ title: "Name & Phone required" });
    createEnquiry.mutate({
      data: {
        name: form.name,
        phone: form.phone,
        destination: form.destination,
        travelDate: form.travelDate,
        groupSize: parseInt(form.groupSize) || undefined,
        budget: form.budget,
        message: form.message,
        type: "custom"
      }
    });
  };

  if (success) {
    return (
      <AppShell>
        <div className="h-full flex flex-col items-center justify-center p-8 text-center mt-20 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-6 border-8 border-green-500/20">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          <h2 className="font-black text-3xl text-foreground mb-3">Request Sent!</h2>
          <p className="text-foreground/60 font-medium leading-relaxed mb-10">Our team has received your custom tour request and will contact you shortly on {form.phone} to discuss details.</p>
          <button 
            onClick={() => setLocation('/')}
            className="w-full py-4 rounded-2xl bg-foreground text-background font-black text-lg shadow-xl hover:-translate-y-1 transition-transform"
          >
            Back to Home
          </button>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="pb-10">
        <div className="p-5 flex items-center gap-4 mb-2">
          <button onClick={() => step === 1 ? setLocation('/profile') : setStep(1)} className="w-10 h-10 blob-shape-3 bg-glass-bg border border-glass-border flex items-center justify-center hover:bg-glass-hover transition-colors">
            <ArrowLeft size={18} className="text-foreground" />
          </button>
          <div>
            <div className="font-black text-xl text-foreground leading-tight">{t('customTour')}</div>
            <div className="text-xs font-bold text-primary tracking-widest uppercase mt-1">Step {step} of 2</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="px-5 mb-6 flex gap-2">
          <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-primary' : 'bg-glass-border'}`} />
          <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-primary' : 'bg-glass-border'}`} />
        </div>

        <div className="px-5">
          {step === 1 ? (
            <div className="animate-in slide-in-from-right-8 duration-300">
              <GlassCard className="p-5 mb-6">
                <div className="font-black text-sm text-foreground mb-5 uppercase tracking-wide">Tour Preferences</div>
                
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider ml-1 mb-1 block flex items-center gap-1.5"><MapPin size={12}/> Destinations</label>
                    <input 
                      value={form.destination} onChange={e=>update('destination', e.target.value)}
                      placeholder="e.g. Goa, Kashmir, Dubai" 
                      className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-xl py-3 px-4 text-sm font-bold outline-none transition-all"
                    />
                  </div>
                  <div className="flex gap-4">
                    <div className="flex-1">
                      <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider ml-1 mb-1 block flex items-center gap-1.5"><Calendar size={12}/> Month/Date</label>
                      <input 
                        value={form.travelDate} onChange={e=>update('travelDate', e.target.value)}
                        placeholder="e.g. Oct 2026" 
                        className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-xl py-3 px-4 text-sm font-bold outline-none transition-all"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider ml-1 mb-1 block flex items-center gap-1.5"><Users size={12}/> Members</label>
                      <input 
                        type="number" value={form.groupSize} onChange={e=>update('groupSize', e.target.value)}
                        placeholder="Count" 
                        className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-xl py-3 px-4 text-sm font-bold outline-none transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider ml-1 mb-1 block flex items-center gap-1.5"><IndianRupee size={12}/> Budget per Person</label>
                    <input 
                      value={form.budget} onChange={e=>update('budget', e.target.value)}
                      placeholder="e.g. ₹20,000 - ₹30,000" 
                      className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-xl py-3 px-4 text-sm font-bold outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider ml-1 mb-1 block flex items-center gap-1.5"><MessageSquare size={12}/> Special Requirements</label>
                    <textarea 
                      value={form.message} onChange={e=>update('message', e.target.value)}
                      placeholder="Veg food, wheelchair needed, honeymoon package..." 
                      className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-xl py-3 px-4 text-sm font-bold outline-none transition-all min-h-[100px] resize-y"
                    />
                  </div>
                </div>
              </GlassCard>
              <button 
                onClick={() => setStep(2)}
                className="w-full py-4 rounded-2xl text-white font-black text-lg bg-gradient-to-r from-primary to-amber-500 shadow-xl shadow-primary/20 hover:-translate-y-0.5 transition-transform"
              >
                Next Step →
              </button>
            </div>
          ) : (
            <div className="animate-in slide-in-from-right-8 duration-300">
              <GlassCard className="p-5 mb-6">
                <div className="font-black text-sm text-foreground mb-5 uppercase tracking-wide">Contact Details</div>
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider ml-1 mb-1 block">Your Name</label>
                    <input 
                      value={form.name} onChange={e=>update('name', e.target.value)}
                      placeholder="Full Name" 
                      className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-xl py-3 px-4 text-sm font-bold outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-foreground/50 uppercase tracking-wider ml-1 mb-1 block">Mobile Number</label>
                    <input 
                      value={form.phone} onChange={e=>update('phone', e.target.value)}
                      placeholder="+91 XXXXX XXXXX" 
                      className="w-full bg-foreground/5 border-2 border-transparent focus:border-primary/50 focus:bg-white rounded-xl py-3 px-4 text-sm font-bold outline-none transition-all"
                    />
                  </div>
                </div>
              </GlassCard>

              <GlassCard className="p-5 mb-6 border border-primary/20 bg-primary/5">
                <div className="font-black text-sm text-primary mb-3 uppercase tracking-wide">Request Summary</div>
                <div className="flex flex-col gap-2">
                  {Object.entries({ Destination: form.destination, Members: form.groupSize, Dates: form.travelDate })
                    .filter(([,v]) => v)
                    .map(([k,v]) => (
                      <div key={k} className="flex justify-between items-center text-[13px]">
                        <span className="font-semibold text-foreground/60">{k}</span>
                        <span className="font-black text-foreground">{v}</span>
                      </div>
                    ))}
                </div>
              </GlassCard>

              <button 
                onClick={handleSubmit}
                disabled={createEnquiry.isPending}
                className="w-full py-4 rounded-2xl text-white font-black text-lg bg-gradient-to-r from-primary to-amber-500 shadow-xl shadow-primary/20 hover:-translate-y-0.5 transition-transform disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {createEnquiry.isPending ? "Submitting..." : <><Send size={18} /> Submit Request</>}
              </button>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
