import { useState, useEffect } from "react";
import {
  MapPin, Calendar, Users, Star, Phone, MessageSquare, Bell, Search,
  ChevronRight, ArrowLeft, Home, Image, Megaphone, User, Settings,
  Plus, Edit2, Trash2, Upload, Eye, CheckCircle, Clock, XCircle,
  CreditCard, IndianRupee, Plane, Train, Hotel, Utensils, Camera,
  Heart, Share2, Filter, Menu, X, LogOut, Shield, Globe, Sun, Moon,
  TrendingUp, Package, Send, FileText, ChevronDown, ChevronUp,
  Sparkles, Navigation, Mountain, Trees, Waves, Building2, Map
} from "lucide-react";

/* ─── DESIGN TOKENS (from Vaidya Design System) ─── */
const L = {
  bg:       "#FAF8F5",
  bgMid:    "#EEF0F7",
  glass:    "rgba(15,20,50,0.05)",
  glassBrd: "rgba(15,20,50,0.11)",
  glassHov: "rgba(15,20,50,0.08)",
  teal:     "#00B894",
  tealGlow: "rgba(0,184,148,0.35)",
  cyan:     "#0099BB",
  cyanGlow: "rgba(0,153,187,0.35)",
  purple:   "#7C3AED",
  purpGlow: "rgba(124,58,237,0.35)",
  pink:     "#E91E8C",
  pinkGlow: "rgba(233,30,140,0.35)",
  orange:   "#E85D26",
  orngGlow: "rgba(232,93,38,0.35)",
  amber:    "#D4900A",
  ambrGlow: "rgba(212,144,10,0.35)",
  blue:     "#2266DD",
  blueGlow: "rgba(34,102,221,0.35)",
  green:    "#15A85B",
  grnGlow:  "rgba(21,168,91,0.35)",
  textPri:  "#18192A",
  textSub:  "rgba(24,25,42,0.55)",
  textDim:  "rgba(24,25,42,0.35)",
};

const BLOBS = {
  teal:   ["#00B894","#0099BB"],
  green:  ["#15A85B","#00B894"],
  purple: ["#7C3AED","#2266DD"],
  pink:   ["#E91E8C","#7C3AED"],
  orange: ["#E85D26","#D4900A"],
  cyan:   ["#0099BB","#2266DD"],
  amber:  ["#D4900A","#E85D26"],
  blue:   ["#2266DD","#7C3AED"],
  ocean:  ["#0099BB","#15A85B"],
  sunset: ["#E85D26","#E91E8C"],
  forest: ["#15A85B","#2266DD"],
};

const BLOB_PATHS = [
  "62% 38% 46% 54% / 60% 44% 56% 40%",
  "40% 60% 70% 30% / 50% 60% 40% 50%",
  "54% 46% 38% 62% / 38% 56% 44% 62%",
  "70% 30% 50% 50% / 30% 50% 70% 50%",
  "45% 55% 65% 35% / 55% 45% 35% 65%",
];

/* ─── SHARED COMPONENTS ─── */
function BlobIcon({ Icon, colors, size = 20, cs = 48, idx = 0 }) {
  const [c1, c2] = colors;
  return (
    <div style={{
      width: cs, height: cs, borderRadius: BLOB_PATHS[idx % 5], flexShrink: 0,
      background: `linear-gradient(135deg, ${c1}, ${c2})`,
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: `0 4px 20px ${c1}55, 0 0 0 1px rgba(0,0,0,0.06)`,
    }}>
      <Icon size={size} color="#fff" strokeWidth={2} />
    </div>
  );
}

function Glass({ children, style = {}, onClick }) {
  const [hov, setHov] = useState(false);
  return (
    <div onClick={onClick}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{
        background: hov && onClick ? L.glassHov : L.glass,
        border: `1px solid ${L.glassBrd}`,
        borderRadius: 20, backdropFilter: "blur(20px)",
        boxShadow: "0 4px 24px rgba(0,0,0,0.07), inset 0 1px 0 rgba(255,255,255,0.9)",
        transition: "all 0.25s", cursor: onClick ? "pointer" : "default",
        ...style,
      }}>{children}</div>
  );
}

function Aurora() {
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 0, overflow: "hidden", pointerEvents: "none" }}>
      <style>{`
        @keyframes drift1{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(60px,-40px) scale(1.1)}66%{transform:translate(-30px,60px) scale(0.95)}}
        @keyframes drift2{0%,100%{transform:translate(0,0) scale(1)}33%{transform:translate(-80px,30px) scale(1.05)}66%{transform:translate(50px,-50px) scale(1.1)}}
        @keyframes drift3{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(40px,40px) scale(1.08)}}
        @keyframes slideIn{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
        @keyframes shimmer{0%,100%{opacity:0.7}50%{opacity:1}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
        * { box-sizing: border-box; }
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.15);border-radius:2px}
      `}</style>
      {[
        { color:"#E85D26", x:"5%",  y:"5%",  w:500, h:400, anim:"drift1 18s ease-in-out infinite" },
        { color:"#D4900A", x:"60%", y:"0%",  w:600, h:500, anim:"drift2 22s ease-in-out infinite" },
        { color:"#00B894", x:"70%", y:"55%", w:450, h:400, anim:"drift3 20s ease-in-out infinite" },
        { color:"#7C3AED", x:"15%", y:"55%", w:500, h:450, anim:"drift1 25s ease-in-out infinite reverse" },
      ].map((o,i) => (
        <div key={i} style={{ position:"absolute", left:o.x, top:o.y, width:o.w, height:o.h,
          background:`radial-gradient(ellipse, ${o.color}18 0%, transparent 70%)`,
          animation:o.anim, filter:"blur(40px)" }} />
      ))}
    </div>
  );
}

function StatusChip({ status }) {
  const map = {
    confirmed:  { label:"Confirmed",  bg:"rgba(21,168,91,0.12)",  color:L.green,  brd:"rgba(21,168,91,0.3)" },
    pending:    { label:"Pending",    bg:"rgba(212,144,10,0.12)", color:L.amber,  brd:"rgba(212,144,10,0.3)" },
    cancelled:  { label:"Cancelled",  bg:"rgba(220,40,40,0.10)",  color:"#CC2222",brd:"rgba(220,40,40,0.3)" },
    advance:    { label:"Adv. Paid",  bg:"rgba(0,153,187,0.12)", color:L.cyan,   brd:"rgba(0,153,187,0.3)" },
    full:       { label:"Fully Paid", bg:"rgba(21,168,91,0.12)",  color:L.green,  brd:"rgba(21,168,91,0.3)" },
    open:       { label:"Open",       bg:"rgba(0,184,148,0.12)",  color:L.teal,   brd:"rgba(0,184,148,0.3)" },
    sold_out:   { label:"Sold Out",   bg:"rgba(220,40,40,0.10)",  color:"#CC2222",brd:"rgba(220,40,40,0.3)" },
    upcoming:   { label:"Upcoming",   bg:"rgba(232,93,38,0.12)",  color:L.orange, brd:"rgba(232,93,38,0.3)" },
    custom:     { label:"Custom Tour",bg:"rgba(124,58,237,0.12)", color:L.purple, brd:"rgba(124,58,237,0.3)" },
  };
  const s = map[status] || map.pending;
  return <span style={{ background:s.bg, color:s.color, border:`1px solid ${s.brd}`, borderRadius:7, padding:"3px 10px", fontSize:11, fontWeight:700 }}>{s.label}</span>;
}

function NavIcon({ Icon, colors, label, active, idx=0, onClick }) {
  const [c1] = colors;
  return (
    <button onClick={onClick} style={{ display:"flex", flexDirection:"column", alignItems:"center", gap:3, width:56, background:"none", border:"none", cursor:"pointer", padding:"4px 0" }}>
      <div style={{ width:40, height:40, borderRadius: active ? BLOB_PATHS[idx%5] : "12px",
        background: active ? `linear-gradient(135deg,${colors[0]},${colors[1]})` : "transparent",
        display:"flex", alignItems:"center", justifyContent:"center",
        boxShadow: active ? `0 4px 16px ${c1}55` : "none",
        transition:"all 0.3s cubic-bezier(0.34,1.56,0.64,1)" }}>
        <Icon size={17} color={active ? "#fff" : "rgba(24,25,42,0.35)"} strokeWidth={active ? 2.2 : 1.8} />
      </div>
      <span style={{ fontSize:9, fontWeight: active ? 700 : 500, color: active ? c1 : "rgba(24,25,42,0.38)", textAlign:"center", lineHeight:1.2 }}>{label}</span>
    </button>
  );
}

/* ─── SAMPLE DATA ─── */
const TOURS = [
  {
    id:1, title:"हिमाचल पर्यटन दर्शन", titleEn:"Himachal Pradesh Darshan",
    destinations:["Shimla","Kufri","Kullu","Manali","Kasol","Manikaran","Khajjiar","Dharamshala","Dalhousie","McLeodganj"],
    startDate:"16 May 2026", endDate:"26 May 2026", duration:"11 Days / 10 Nights",
    price:31000, seats:40, bookedSeats:28,
    status:"open", category:"North India",
    highlights:["2 Nights Shimla","3 Nights Manali","1 Night Dharamshala","2 Nights Khajjiar"],
    inclusions:["3rd AC Train","Premium Hotels","Breakfast & Dinner","Personal Vehicle"],
    exclusions:["Lunch","Porter/Horse","Personal expenses","Local transport"],
    image:"mountain", gradient:["#2266DD","#7C3AED"],
    organizer:"Rakesh Sapna Banthia Jain", phone:"+91 8959201008",
    hotels:[{city:"Shimla",nights:2},{city:"Manali",nights:3},{city:"Dharamshala",nights:1},{city:"Khajjiar",nights:2}],
    description:"इंदौरी बाबू के तत्वावधान में सबसे सुंदर मौसम में आयोजित जानदार, शानदार और मनोरंजन से भरपूर हिमाचल पर्यटन दर्शन यात्रा।"
  },
  {
    id:2, title:"राजस्थान रॉयल यात्रा", titleEn:"Rajasthan Royal Tour",
    destinations:["Jaipur","Jodhpur","Jaisalmer","Udaipur","Pushkar"],
    startDate:"10 Dec 2025", endDate:"18 Dec 2025", duration:"9 Days / 8 Nights",
    price:24000, seats:35, bookedSeats:35,
    status:"sold_out", category:"West India",
    highlights:["Desert Safari","Palace Hotels","Folk Culture","Camel Ride"],
    inclusions:["AC Sleeper Train","Heritage Hotels","All Meals"],
    exclusions:["Entry tickets","Personal shopping","Tips"],
    image:"palace", gradient:["#E85D26","#D4900A"],
    organizer:"Rakesh Sapna Banthia Jain", phone:"+91 8959201008",
    hotels:[{city:"Jaipur",nights:2},{city:"Jodhpur",nights:2},{city:"Jaisalmer",nights:2},{city:"Udaipur",nights:2}],
    description:"राजस्थान की शाही विरासत और रंगीन संस्कृति का अनुभव करें इस अद्भुत यात्रा में।"
  },
  {
    id:3, title:"केरल बैकवाटर टूर", titleEn:"Kerala Backwater Tour",
    destinations:["Kochi","Alleppey","Munnar","Thekkady","Kovalam"],
    startDate:"15 Jan 2026", endDate:"22 Jan 2026", duration:"8 Days / 7 Nights",
    price:27500, seats:30, bookedSeats:12,
    status:"open", category:"South India",
    highlights:["Houseboat Stay","Tea Gardens","Spice Plantations","Beach"],
    inclusions:["Flight","Luxury Houseboat","All Meals","Sightseeing"],
    exclusions:["Personal expenses","Entry fees","Shopping"],
    image:"beach", gradient:["#00B894","#15A85B"],
    organizer:"Rakesh Sapna Banthia Jain", phone:"+91 8959201008",
    hotels:[{city:"Kochi",nights:1},{city:"Alleppey Houseboat",nights:2},{city:"Munnar",nights:2},{city:"Kovalam",nights:2}],
    description:"ईश्वर की धरती केरल का अनुभव करें — backwaters, चाय के बागान और खूबसूरत समुद्र तट।"
  }
];

const ANNOUNCEMENTS = [
  { id:1, title:"नई यात्रा — हिमाचल 2026", body:"इंदौरी बाबू की नई यात्रा का पंजीयन शुरू! सीमित सीटें उपलब्ध हैं। जल्दी बुक करें।", time:"2 hours ago", icon:Megaphone, colors:BLOBS.orange, urgent:true },
  { id:2, title:"Early Bird Offer — Kerala Tour", body:"केरल टूर पर ₹2000 की विशेष छूट — 31 दिसंबर 2025 तक बुकिंग करने पर।", time:"1 day ago", icon:Sparkles, colors:BLOBS.green, urgent:false },
  { id:3, title:"Train Booking Confirmed", body:"हिमाचल यात्रा के लिए 3rd AC की सीटें कन्फर्म हो गई हैं। यात्रा सुखद होगी!", time:"3 days ago", icon:Train, colors:BLOBS.blue, urgent:false },
];

const GALLERY = [
  { id:1, tour:"हिमाचल 2024", caption:"Rohtang Pass की सफेद बर्फ", gradient:["#2266DD","#0099BB"], icon:Mountain },
  { id:2, tour:"राजस्थान 2024", caption:"जैसलमेर का सुनहरा किला", gradient:["#E85D26","#D4900A"], icon:Building2 },
  { id:3, tour:"केरल 2024", caption:"Alleppey Houseboat", gradient:["#00B894","#15A85B"], icon:Waves },
  { id:4, tour:"हिमाचल 2024", caption:"Shimla Mall Road", gradient:["#7C3AED","#2266DD"], icon:Trees },
  { id:5, tour:"राजस्थान 2024", caption:"उदयपुर की झीलें", gradient:["#D4900A","#E91E8C"], icon:Map },
  { id:6, tour:"केरल 2024", caption:"Munnar Tea Gardens", gradient:["#15A85B","#0099BB"], icon:Trees },
];

const BOOKINGS = [
  { id:"IB2026001", tourId:1, tourTitle:"हिमाचल पर्यटन", date:"16 May 2026", members:2, amount:62000, paid:31000, status:"advance", bookedOn:"12 Mar 2026" },
];

/* ─── LANGUAGE ─── */
const LANG = {
  en: {
    home:"Home", tours:"Tours", gallery:"Gallery", updates:"Updates", profile:"Profile",
    exploreAll:"Explore All Tours", bookNow:"Book Now", enquire:"Enquire on WhatsApp",
    duration:"Duration", price:"Per Person", seats:"Seats Left", inclusions:"Inclusions",
    exclusions:"Exclusions", hotelPlan:"Hotel Plan", aboutTour:"About This Tour",
    myBookings:"My Bookings", languages:"Language", signIn:"Sign In",
    customTour:"Request Custom Tour", customize:"Customize",
    announcements:"Announcements & Updates",
    admin:"Admin Panel",
  },
  hi: {
    home:"होम", tours:"यात्राएं", gallery:"गैलरी", updates:"अपडेट", profile:"प्रोफ़ाइल",
    exploreAll:"सभी यात्राएं देखें", bookNow:"बुक करें", enquire:"WhatsApp पर पूछें",
    duration:"अवधि", price:"प्रति सदस्य", seats:"सीटें बाकी", inclusions:"सुविधाएं",
    exclusions:"अतिरिक्त खर्च", hotelPlan:"होटल योजना", aboutTour:"यात्रा विवरण",
    myBookings:"मेरी बुकिंग", languages:"भाषा", signIn:"लॉग इन करें",
    customTour:"विशेष यात्रा अनुरोध", customize:"कस्टमाइज़",
    announcements:"घोषणाएं",
    admin:"एडमिन",
  }
};

/* ════════════════════════════════════════
   CUSTOMER APP SCREENS
════════════════════════════════════════ */

function HomeScreen({ onNav, lang }) {
  const t = LANG[lang];
  const featured = TOURS[0];
  return (
    <div style={{ paddingBottom: 90 }}>
      {/* Header */}
      <div style={{ padding:"16px 20px 12px", position:"relative" }}>
        <div style={{ position:"absolute", top:-20, right:-20, width:200, height:200, background:`radial-gradient(circle, ${L.orange}20 0%, transparent 70%)`, pointerEvents:"none" }} />
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", position:"relative", zIndex:1 }}>
          <div>
            <div style={{ fontSize:12, color:L.textSub, marginBottom:2 }}>
              {lang==="hi" ? "स्वागत है," : "Welcome to"}
            </div>
            <div style={{ fontWeight:900, fontSize:26, color:L.textPri, letterSpacing:"-0.02em", lineHeight:1.1 }}>
              <span style={{ background:`linear-gradient(90deg,${L.orange},${L.amber})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>
                इंदौरी बाबू
              </span>
            </div>
            <div style={{ fontSize:11, color:L.textSub, marginTop:2 }}>Tours & Travels • Since 2010</div>
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            <button onClick={() => onNav("announcements")} style={{ width:38, height:38, borderRadius:BLOB_PATHS[1], background:`${L.orange}15`, border:`1px solid ${L.orange}35`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative" }}>
              <Bell size={16} color={L.orange} strokeWidth={2} />
              <div style={{ position:"absolute", top:6, right:6, width:7, height:7, borderRadius:"50%", background:L.orange }} />
            </button>
          </div>
        </div>
      </div>

      {/* Search bar */}
      <div style={{ padding:"0 20px 16px" }}>
        <div style={{ background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:16, padding:"10px 16px", display:"flex", alignItems:"center", gap:10 }}>
          <Search size={16} color={L.textDim} />
          <span style={{ fontSize:13, color:L.textDim }}>{lang==="hi" ? "यात्रा खोजें..." : "Search destinations..."}</span>
        </div>
      </div>

      {/* Featured Tour */}
      <div style={{ padding:"0 20px 16px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <span style={{ fontWeight:800, fontSize:16, color:L.textPri }}>{lang==="hi" ? "✨ विशेष यात्रा" : "✨ Featured Tour"}</span>
          <button onClick={() => onNav("tours")} style={{ fontSize:12, fontWeight:700, color:L.orange, background:"none", border:"none", cursor:"pointer" }}>{t.exploreAll}</button>
        </div>
        <div onClick={() => onNav("tourDetail", featured)} style={{
          background:`linear-gradient(135deg,${featured.gradient[0]},${featured.gradient[1]})`,
          borderRadius:24, padding:"20px", cursor:"pointer",
          boxShadow:`0 12px 40px ${featured.gradient[0]}44, inset 0 1px 0 rgba(255,255,255,0.2)`,
          border:"1px solid rgba(255,255,255,0.15)", position:"relative", overflow:"hidden"
        }}>
          <div style={{ position:"absolute", top:-30, right:-30, width:150, height:150, background:"rgba(255,255,255,0.1)", borderRadius:"50%" }} />
          <div style={{ position:"absolute", bottom:-20, left:-20, width:100, height:100, background:"rgba(255,255,255,0.06)", borderRadius:"50%" }} />
          <div style={{ position:"relative", zIndex:1 }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:10 }}>
              <StatusChip status={featured.status} />
              <span style={{ background:"rgba(255,255,255,0.2)", borderRadius:8, padding:"3px 10px", fontSize:11, fontWeight:700, color:"#fff" }}>{featured.duration}</span>
            </div>
            <div style={{ fontWeight:900, fontSize:20, color:"#fff", marginBottom:6, lineHeight:1.2 }}>{featured.title}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)", marginBottom:14, display:"flex", alignItems:"center", gap:5 }}>
              <MapPin size={12} color="rgba(255,255,255,0.8)" />
              {featured.destinations.slice(0,4).join(" • ")} +{featured.destinations.length-4} more
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)" }}>{t.price}</div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:24, color:"#fff" }}>₹{featured.price.toLocaleString()}</div>
              </div>
              <div style={{ display:"flex", alignItems:"center", gap:6, background:"rgba(255,255,255,0.2)", borderRadius:12, padding:"8px 14px" }}>
                <Users size={13} color="#fff" />
                <span style={{ fontSize:12, fontWeight:700, color:"#fff" }}>{featured.seats - featured.bookedSeats} {t.seats}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats */}
      <div style={{ padding:"0 20px 16px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:10 }}>
          {[
            { Icon:Plane, colors:BLOBS.orange, label:lang==="hi"?"यात्राएं":"Tours", val:"50+", idx:0 },
            { Icon:Users, colors:BLOBS.teal, label:lang==="hi"?"यात्री":"Travellers", val:"2000+", idx:1 },
            { Icon:Star, colors:BLOBS.amber, label:lang==="hi"?"रेटिंग":"Rating", val:"4.9★", idx:2 },
          ].map(s => (
            <Glass key={s.label} style={{ padding:"14px 10px", textAlign:"center" }}>
              <BlobIcon Icon={s.Icon} colors={s.colors} size={16} cs={36} idx={s.idx} />
              <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:18, color:s.colors[0], marginTop:8 }}>{s.val}</div>
              <div style={{ fontSize:10, color:L.textSub, marginTop:2 }}>{s.label}</div>
            </Glass>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ padding:"0 20px 16px" }}>
        <div style={{ fontWeight:800, fontSize:16, color:L.textPri, marginBottom:12 }}>{lang==="hi" ? "त्वरित क्रिया" : "Quick Actions"}</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
          {[
            { label:lang==="hi"?"सभी यात्राएं":"All Tours", Icon:Map, colors:BLOBS.orange, screen:"tours", idx:0 },
            { label:lang==="hi"?"कस्टम यात्रा":"Custom Tour", Icon:Sparkles, colors:BLOBS.purple, screen:"customTour", idx:1 },
            { label:lang==="hi"?"गैलरी":"Gallery", Icon:Camera, colors:BLOBS.teal, screen:"gallery", idx:2 },
            { label:lang==="hi"?"मेरी बुकिंग":"My Bookings", Icon:Package, colors:BLOBS.green, screen:"myBookings", idx:3 },
          ].map(a => (
            <Glass key={a.label} onClick={() => onNav(a.screen)} style={{ padding:"16px 14px", display:"flex", alignItems:"center", gap:12, cursor:"pointer" }}>
              <BlobIcon Icon={a.Icon} colors={a.colors} size={18} cs={40} idx={a.idx} />
              <span style={{ fontWeight:700, fontSize:13, color:L.textPri }}>{a.label}</span>
            </Glass>
          ))}
        </div>
      </div>

      {/* Latest Announcement */}
      <div style={{ padding:"0 20px" }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
          <span style={{ fontWeight:800, fontSize:16, color:L.textPri }}>{lang==="hi" ? "ताज़ा अपडेट" : "Latest Update"}</span>
          <button onClick={() => onNav("announcements")} style={{ fontSize:12, fontWeight:700, color:L.teal, background:"none", border:"none", cursor:"pointer" }}>See All</button>
        </div>
        {ANNOUNCEMENTS.slice(0,1).map(a => (
          <div key={a.id} style={{
            background:`linear-gradient(135deg,${a.colors[0]},${a.colors[1]})`,
            borderRadius:18, padding:"16px", boxShadow:`0 8px 28px ${a.colors[0]}44`,
            border:"1px solid rgba(255,255,255,0.15)"
          }}>
            {a.urgent && <span style={{ background:"rgba(255,255,255,0.2)", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700, color:"#fff", display:"inline-block", marginBottom:8 }}>🔔 URGENT</span>}
            <div style={{ fontWeight:800, fontSize:15, color:"#fff", marginBottom:5 }}>{a.title}</div>
            <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)", lineHeight:1.6 }}>{a.body}</div>
            <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", marginTop:8 }}>{a.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ToursScreen({ onNav, lang }) {
  const [filter, setFilter] = useState("All");
  const cats = ["All","North India","South India","West India"];
  const filtered = filter === "All" ? TOURS : TOURS.filter(t => t.category === filter);
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px 12px" }}>
        <div style={{ fontWeight:900, fontSize:22, color:L.textPri, marginBottom:4 }}>{lang==="hi" ? "सभी यात्राएं" : "All Tours"}</div>
        <div style={{ fontSize:12, color:L.textSub }}>{TOURS.length} tours available</div>
      </div>
      <div style={{ padding:"0 20px 14px", display:"flex", gap:8, overflowX:"auto" }}>
        {cats.map(c => (
          <button key={c} onClick={() => setFilter(c)} style={{
            background: c===filter ? `linear-gradient(135deg,${L.orange},${L.amber})` : L.glass,
            border:`1px solid ${c===filter ? "transparent" : L.glassBrd}`,
            borderRadius:100, padding:"6px 16px", fontSize:12, fontWeight: c===filter ? 700 : 500,
            color: c===filter ? "#fff" : L.textSub, cursor:"pointer", whiteSpace:"nowrap",
            boxShadow: c===filter ? `0 4px 16px ${L.orngGlow}` : "none",
          }}>{c}</button>
        ))}
      </div>
      <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:14 }}>
        {filtered.map(tour => (
          <Glass key={tour.id} onClick={() => onNav("tourDetail", tour)} style={{ overflow:"hidden", cursor:"pointer" }}>
            <div style={{ height:120, background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`, position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", opacity:0.2 }}>
                <Mountain size={80} color="#fff" />
              </div>
              <div style={{ position:"absolute", top:12, left:12 }}><StatusChip status={tour.status} /></div>
              <div style={{ position:"absolute", top:12, right:12, background:"rgba(255,255,255,0.2)", borderRadius:8, padding:"3px 10px" }}>
                <span style={{ fontSize:11, fontWeight:700, color:"#fff" }}>{tour.duration}</span>
              </div>
              <div style={{ position:"absolute", bottom:12, left:12, right:12 }}>
                <div style={{ fontWeight:900, fontSize:17, color:"#fff" }}>{tour.title}</div>
              </div>
            </div>
            <div style={{ padding:"14px 16px" }}>
              <div style={{ fontSize:12, color:L.textSub, marginBottom:10, display:"flex", alignItems:"center", gap:5 }}>
                <MapPin size={12} color={L.textDim} />
                {tour.destinations.slice(0,3).join(" • ")}{tour.destinations.length > 3 ? ` +${tour.destinations.length-3}` : ""}
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ fontSize:10, color:L.textDim }}>Per Person</div>
                  <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:20, color:tour.gradient[0] }}>₹{tour.price.toLocaleString()}</div>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                  <div style={{ fontSize:12, color:L.textSub }}>{tour.seats - tour.bookedSeats} seats left</div>
                  <div style={{ background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`, borderRadius:10, padding:"7px 14px", boxShadow:`0 4px 12px ${tour.gradient[0]}44` }}>
                    <span style={{ fontSize:12, fontWeight:700, color:"#fff" }}>View →</span>
                  </div>
                </div>
              </div>
            </div>
          </Glass>
        ))}
      </div>
    </div>
  );
}

function TourDetailScreen({ tour, onBack, lang, isLoggedIn, onLoginRequired }) {
  const [tab, setTab] = useState("about");
  const [showBooking, setShowBooking] = useState(false);
  const [showLoginGate, setShowLoginGate] = useState(false);
  const [members, setMembers] = useState(1);
  const [payType, setPayType] = useState("advance");
  const seatsLeft = tour.seats - tour.bookedSeats;
  const pct = (tour.bookedSeats / tour.seats) * 100;

  function handleBookNow() {
    if (tour.status === "sold_out") return;
    if (!isLoggedIn) { setShowLoginGate(true); return; }
    setShowBooking(true);
  }

  if (showBooking) {
    const advanceAmt = members * (tour.price * 0.5);
    const fullAmt = members * tour.price;
    return (
      <div style={{ paddingBottom:40 }}>
        <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={() => setShowBooking(false)} style={{ width:36, height:36, borderRadius:BLOB_PATHS[2], background:L.glass, border:`1px solid ${L.glassBrd}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <ArrowLeft size={16} color={L.textPri} />
          </button>
          <span style={{ fontWeight:800, fontSize:18, color:L.textPri }}>Booking Details</span>
        </div>
        <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:14 }}>
          <Glass style={{ padding:18 }}>
            <div style={{ fontWeight:700, fontSize:14, color:L.textPri, marginBottom:12 }}>{tour.title}</div>
            <div style={{ fontSize:12, color:L.textSub, display:"flex", gap:5, alignItems:"center" }}>
              <Calendar size={12} color={L.textDim} /> {tour.startDate} – {tour.endDate}
            </div>
          </Glass>

          <Glass style={{ padding:18 }}>
            <div style={{ fontWeight:700, fontSize:13, color:L.textPri, marginBottom:12 }}>Number of Members</div>
            <div style={{ display:"flex", alignItems:"center", gap:16 }}>
              <button onClick={() => setMembers(Math.max(1, members-1))} style={{ width:36, height:36, borderRadius:BLOB_PATHS[0], background:`${L.orange}15`, border:`1px solid ${L.orange}35`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontSize:20, color:L.orange, lineHeight:1 }}>−</span>
              </button>
              <span style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:28, color:L.textPri }}>{members}</span>
              <button onClick={() => setMembers(Math.min(seatsLeft, members+1))} style={{ width:36, height:36, borderRadius:BLOB_PATHS[0], background:`${L.orange}15`, border:`1px solid ${L.orange}35`, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center" }}>
                <span style={{ fontSize:20, color:L.orange, lineHeight:1 }}>+</span>
              </button>
              <span style={{ fontSize:12, color:L.textSub }}>× ₹{tour.price.toLocaleString()}</span>
            </div>
          </Glass>

          <Glass style={{ padding:18 }}>
            <div style={{ fontWeight:700, fontSize:13, color:L.textPri, marginBottom:12 }}>Payment Option</div>
            {[
              { key:"advance", label:"Advance (50%)", amt:advanceAmt, note:"Pay rest before departure" },
              { key:"full", label:"Full Payment", amt:fullAmt, note:"No further payment needed" },
            ].map(p => (
              <div key={p.key} onClick={() => setPayType(p.key)} style={{
                border:`2px solid ${payType===p.key ? L.orange : L.glassBrd}`,
                borderRadius:14, padding:"12px 14px", marginBottom:8, cursor:"pointer",
                background: payType===p.key ? `${L.orange}08` : "transparent",
                transition:"all 0.2s"
              }}>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontWeight:700, fontSize:13, color:L.textPri }}>{p.label}</div>
                    <div style={{ fontSize:11, color:L.textSub, marginTop:2 }}>{p.note}</div>
                  </div>
                  <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:18, color:L.orange }}>₹{p.amt.toLocaleString()}</div>
                </div>
              </div>
            ))}
          </Glass>

          <div style={{ background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`, borderRadius:18, padding:"16px", boxShadow:`0 8px 28px ${tour.gradient[0]}44` }}>
            <div style={{ display:"flex", justifyContent:"space-between", marginBottom:12 }}>
              <div style={{ fontSize:12, color:"rgba(255,255,255,0.8)" }}>Total Payable Now</div>
              <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)" }}>{members} × ₹{payType==="advance" ? (tour.price*0.5).toLocaleString() : tour.price.toLocaleString()}</div>
            </div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:30, color:"#fff", marginBottom:14 }}>
              ₹{(payType==="advance" ? advanceAmt : fullAmt).toLocaleString()}
            </div>
            <button style={{ width:"100%", padding:"14px", background:"rgba(255,255,255,0.25)", border:"1px solid rgba(255,255,255,0.4)", borderRadius:14, color:"#fff", fontWeight:800, fontSize:15, cursor:"pointer", backdropFilter:"blur(10px)" }}>
              💳 Pay Now (Razorpay coming soon)
            </button>
            <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)", textAlign:"center", marginTop:8 }}>
              Or contact: {tour.phone}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ paddingBottom:90 }}>
      {/* Hero */}
      <div style={{ height:200, background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`, position:"relative", display:"flex", alignItems:"center", justifyContent:"center" }}>
        <div style={{ opacity:0.15 }}><Mountain size={100} color="#fff" /></div>
        <button onClick={onBack} style={{ position:"absolute", top:16, left:16, width:36, height:36, borderRadius:BLOB_PATHS[2], background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <ArrowLeft size={16} color="#fff" />
        </button>
        <div style={{ position:"absolute", top:16, right:16, display:"flex", gap:8 }}>
          <button style={{ width:36, height:36, borderRadius:BLOB_PATHS[1], background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <Heart size={15} color="#fff" />
          </button>
          <button style={{ width:36, height:36, borderRadius:BLOB_PATHS[0], background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <Share2 size={15} color="#fff" />
          </button>
        </div>
        <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"16px 20px", background:"linear-gradient(to top, rgba(0,0,0,0.4), transparent)" }}>
          <StatusChip status={tour.status} />
          <div style={{ fontWeight:900, fontSize:22, color:"#fff", marginTop:6 }}>{tour.title}</div>
        </div>
      </div>

      {/* Key info strip */}
      <div style={{ padding:"16px 20px 0" }}>
        <div style={{ display:"flex", gap:10 }}>
          {[
            { Icon:Calendar, label:tour.startDate + " – " + tour.endDate, color:tour.gradient[0] },
            { Icon:Clock, label:tour.duration, color:L.textSub },
          ].map((i,idx) => (
            <div key={idx} style={{ display:"flex", alignItems:"center", gap:6, flex:1, background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:12, padding:"10px 12px" }}>
              <i.Icon size={14} color={i.color} />
              <span style={{ fontSize:11, color:L.textSub, fontWeight:600, lineHeight:1.3 }}>{i.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Price + seats */}
      <div style={{ padding:"12px 20px" }}>
        <Glass style={{ padding:"14px 16px", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <div style={{ fontSize:11, color:L.textDim }}>Per Person</div>
            <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:28, color:tour.gradient[0] }}>₹{tour.price.toLocaleString()}</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ fontSize:11, color:L.textDim, marginBottom:6 }}>{seatsLeft} of {tour.seats} seats left</div>
            <div style={{ width:120, height:6, background:`${L.glassBrd}`, borderRadius:3, overflow:"hidden" }}>
              <div style={{ width:`${pct}%`, height:"100%", background:`linear-gradient(90deg,${tour.gradient[0]},${tour.gradient[1]})`, borderRadius:3 }} />
            </div>
          </div>
        </Glass>
      </div>

      {/* Tabs */}
      <div style={{ padding:"0 20px 12px", display:"flex", gap:8 }}>
        {["about","hotels","inclusions"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: t===tab ? `linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})` : L.glass,
            border:`1px solid ${t===tab ? "transparent" : L.glassBrd}`,
            borderRadius:100, padding:"6px 16px", fontSize:12, fontWeight: t===tab ? 700 : 500,
            color: t===tab ? "#fff" : L.textSub, cursor:"pointer",
            boxShadow: t===tab ? `0 4px 12px ${tour.gradient[0]}44` : "none"
          }}>
            {t==="about" ? (lang==="hi" ? "विवरण" : "About") : t==="hotels" ? (lang==="hi" ? "होटल" : "Hotels") : (lang==="hi" ? "सुविधाएं" : "Includes")}
          </button>
        ))}
      </div>

      <div style={{ padding:"0 20px" }}>
        {tab === "about" && (
          <Glass style={{ padding:16 }}>
            <div style={{ fontSize:13, color:L.textSub, lineHeight:1.8, marginBottom:12 }}>{tour.description}</div>
            <div style={{ fontWeight:700, fontSize:13, color:L.textPri, marginBottom:8 }}>Destinations</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6 }}>
              {tour.destinations.map(d => (
                <span key={d} style={{ background:`${tour.gradient[0]}15`, color:tour.gradient[0], border:`1px solid ${tour.gradient[0]}30`, borderRadius:8, padding:"4px 10px", fontSize:11, fontWeight:600 }}>{d}</span>
              ))}
            </div>
          </Glass>
        )}
        {tab === "hotels" && (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            {tour.hotels.map((h,i) => (
              <Glass key={h.city} style={{ padding:"14px 16px", display:"flex", alignItems:"center", gap:12 }}>
                <BlobIcon Icon={Hotel} colors={i%2===0 ? BLOBS.blue : BLOBS.teal} size={16} cs={38} idx={i} />
                <div>
                  <div style={{ fontWeight:700, fontSize:14, color:L.textPri }}>{h.city}</div>
                  <div style={{ fontSize:12, color:L.textSub }}>{h.nights} {h.nights===1 ? "Night" : "Nights"}</div>
                </div>
                <div style={{ marginLeft:"auto" }}>
                  <span style={{ background:`${L.blue}12`, color:L.blue, border:`1px solid ${L.blue}25`, borderRadius:6, padding:"3px 8px", fontSize:11, fontWeight:700 }}>{h.nights}N</span>
                </div>
              </Glass>
            ))}
          </div>
        )}
        {tab === "inclusions" && (
          <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
            <Glass style={{ padding:16 }}>
              <div style={{ fontWeight:700, fontSize:13, color:L.green, marginBottom:10, display:"flex", alignItems:"center", gap:6 }}>
                <CheckCircle size={14} color={L.green} /> Inclusions
              </div>
              {tour.inclusions.map(inc => (
                <div key={inc} style={{ display:"flex", gap:8, fontSize:13, color:L.textSub, marginBottom:8, alignItems:"center" }}>
                  <span style={{ color:L.green, flexShrink:0 }}>✓</span>{inc}
                </div>
              ))}
            </Glass>
            <Glass style={{ padding:16 }}>
              <div style={{ fontWeight:700, fontSize:13, color:"#CC2222", marginBottom:10, display:"flex", alignItems:"center", gap:6 }}>
                <XCircle size={14} color="#CC2222" /> Exclusions
              </div>
              {tour.exclusions.map(ex => (
                <div key={ex} style={{ display:"flex", gap:8, fontSize:13, color:L.textSub, marginBottom:8, alignItems:"center" }}>
                  <span style={{ color:"#CC2222", flexShrink:0 }}>✗</span>{ex}
                </div>
              ))}
            </Glass>
          </div>
        )}
      </div>

      {/* CTA */}
      <div style={{ padding:"20px 20px 0", display:"flex", gap:10 }}>
        <a href={`https://wa.me/918959201008?text=I'm interested in ${tour.title}`} style={{ flex:1, textDecoration:"none" }}>
          <div style={{ background:`${L.green}15`, border:`1px solid ${L.green}35`, borderRadius:16, padding:"14px", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <MessageSquare size={16} color={L.green} />
            <span style={{ fontWeight:700, fontSize:13, color:L.green }}>WhatsApp</span>
          </div>
        </a>
        <button onClick={handleBookNow} style={{
          flex:2, background: tour.status==="sold_out" ? "rgba(0,0,0,0.1)" : `linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`,
          border:"none", borderRadius:16, padding:"14px", cursor: tour.status==="sold_out" ? "not-allowed" : "pointer",
          boxShadow: tour.status!=="sold_out" ? `0 6px 20px ${tour.gradient[0]}55` : "none"
        }}>
          <span style={{ fontWeight:800, fontSize:14, color: tour.status==="sold_out" ? L.textDim : "#fff" }}>
            {tour.status === "sold_out" ? "Sold Out" : "Book Now →"}
          </span>
        </button>
      </div>

      {/* Login Gate Modal */}
      {showLoginGate && (
        <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", zIndex:200, display:"flex", alignItems:"flex-end", justifyContent:"center" }}
          onClick={() => setShowLoginGate(false)}>
          <div onClick={e => e.stopPropagation()} style={{
            width:"100%", maxWidth:480, background:L.bg,
            borderRadius:"28px 28px 0 0", padding:"28px 24px 40px",
            boxShadow:"0 -8px 40px rgba(0,0,0,0.2)",
            border:"1px solid rgba(255,255,255,0.8)"
          }}>
            {/* Drag handle */}
            <div style={{ width:40, height:4, borderRadius:2, background:L.glassBrd, margin:"0 auto 24px" }} />

            {/* Icon */}
            <div style={{ width:64, height:64, borderRadius:BLOB_PATHS[0], background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 18px", boxShadow:`0 8px 24px ${tour.gradient[0]}44` }}>
              <User size={28} color="#fff" />
            </div>

            <div style={{ textAlign:"center", marginBottom:24 }}>
              <div style={{ fontWeight:900, fontSize:20, color:L.textPri, marginBottom:8 }}>
                {lang==="hi" ? "बुकिंग के लिए लॉग इन करें" : "Login to Book"}
              </div>
              <div style={{ fontSize:13, color:L.textSub, lineHeight:1.7 }}>
                {lang==="hi"
                  ? `"${tour.title}" बुक करने के लिए पहले अपना अकाउंट बनाएं या लॉग इन करें।`
                  : `Sign in to book "${tour.title}" and track your booking easily.`}
              </div>
            </div>

            <button onClick={() => { setShowLoginGate(false); onLoginRequired(); }} style={{
              width:"100%", padding:"15px", marginBottom:10,
              background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`,
              border:"none", borderRadius:18, color:"#fff", fontWeight:800, fontSize:15,
              cursor:"pointer", boxShadow:`0 6px 20px ${tour.gradient[0]}44`,
              display:"flex", alignItems:"center", justifyContent:"center", gap:10
            }}>
              <User size={18} color="#fff" />
              {lang==="hi" ? "📱 लॉग इन करें" : "📱 Login with Mobile"}
            </button>

            <button onClick={() => setShowLoginGate(false)} style={{
              width:"100%", padding:"13px", background:"transparent",
              border:`1px solid ${L.glassBrd}`, borderRadius:18,
              color:L.textSub, fontWeight:700, fontSize:13, cursor:"pointer"
            }}>
              {lang==="hi" ? "अभी नहीं" : "Maybe later"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function GalleryScreen({ lang }) {
  const [selected, setSelected] = useState(null);
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px 16px" }}>
        <div style={{ fontWeight:900, fontSize:22, color:L.textPri, marginBottom:4 }}>{lang==="hi" ? "यात्रा गैलरी" : "Tour Gallery"}</div>
        <div style={{ fontSize:12, color:L.textSub }}>Memories from past tours</div>
      </div>
      <div style={{ padding:"0 20px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {GALLERY.map((g,i) => (
          <div key={g.id} onClick={() => setSelected(g)} style={{
            height: i%3===0 ? 180 : 140,
            background:`linear-gradient(135deg,${g.gradient[0]},${g.gradient[1]})`,
            borderRadius:18, cursor:"pointer", position:"relative", overflow:"hidden",
            boxShadow:`0 6px 20px ${g.gradient[0]}40`,
            display:"flex", alignItems:"center", justifyContent:"center"
          }}>
            <div style={{ opacity:0.2 }}><g.icon size={60} color="#fff" /></div>
            <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"10px 12px", background:"linear-gradient(to top, rgba(0,0,0,0.5), transparent)" }}>
              <div style={{ fontSize:11, fontWeight:700, color:"#fff", lineHeight:1.3 }}>{g.caption}</div>
              <div style={{ fontSize:10, color:"rgba(255,255,255,0.7)" }}>{g.tour}</div>
            </div>
          </div>
        ))}
      </div>
      {selected && (
        <div onClick={() => setSelected(null)} style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.8)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
          <div style={{ width:"100%", maxWidth:340, background:`linear-gradient(135deg,${selected.gradient[0]},${selected.gradient[1]})`, borderRadius:24, padding:24, textAlign:"center" }}>
            <selected.icon size={80} color="rgba(255,255,255,0.5)" />
            <div style={{ fontWeight:800, fontSize:18, color:"#fff", marginTop:16 }}>{selected.caption}</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.8)", marginTop:6 }}>{selected.tour}</div>
            <button style={{ marginTop:16, background:"rgba(255,255,255,0.2)", border:"1px solid rgba(255,255,255,0.3)", borderRadius:12, padding:"10px 24px", color:"#fff", fontWeight:700, cursor:"pointer" }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function AnnouncementsScreen({ lang }) {
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px 16px" }}>
        <div style={{ fontWeight:900, fontSize:22, color:L.textPri, marginBottom:4 }}>{lang==="hi" ? "घोषणाएं" : "Announcements"}</div>
        <div style={{ fontSize:12, color:L.textSub }}>Latest updates from Indori Babu</div>
      </div>
      <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:14 }}>
        {ANNOUNCEMENTS.map(a => (
          <div key={a.id} style={{ background:`linear-gradient(135deg,${a.colors[0]},${a.colors[1]})`, borderRadius:20, padding:"18px", boxShadow:`0 8px 28px ${a.colors[0]}44`, border:"1px solid rgba(255,255,255,0.15)" }}>
            <div style={{ display:"flex", alignItems:"flex-start", gap:12 }}>
              <BlobIcon Icon={a.icon} colors={a.colors} size={16} cs={36} idx={0} />
              <div style={{ flex:1 }}>
                {a.urgent && <span style={{ background:"rgba(255,255,255,0.2)", borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700, color:"#fff", display:"inline-block", marginBottom:6 }}>🔔 URGENT</span>}
                <div style={{ fontWeight:800, fontSize:15, color:"#fff", marginBottom:6 }}>{a.title}</div>
                <div style={{ fontSize:12, color:"rgba(255,255,255,0.85)", lineHeight:1.7 }}>{a.body}</div>
                <div style={{ fontSize:10, color:"rgba(255,255,255,0.6)", marginTop:8 }}>{a.time}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileScreen({ lang, setLang, onNav, isLoggedIn, setIsLoggedIn }) {
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px 16px" }}>
        <div style={{ fontWeight:900, fontSize:22, color:L.textPri }}>{lang==="hi" ? "प्रोफ़ाइल" : "Profile"}</div>
      </div>
      {!isLoggedIn ? (
        <div style={{ padding:"0 20px" }}>
          <Glass style={{ padding:24, textAlign:"center", marginBottom:16 }}>
            <div style={{ width:70, height:70, borderRadius:BLOB_PATHS[0], background:`linear-gradient(135deg,${L.orange},${L.amber})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px", boxShadow:`0 8px 24px ${L.orange}44` }}>
              <User size={32} color="#fff" />
            </div>
            <div style={{ fontWeight:800, fontSize:18, color:L.textPri, marginBottom:6 }}>
              {lang==="hi" ? "लॉग इन करें" : "Sign In"}
            </div>
            <div style={{ fontSize:13, color:L.textSub, marginBottom:20, lineHeight:1.6 }}>
              {lang==="hi" ? "अपनी बुकिंग ट्रैक करें और विशेष ऑफर पाएं" : "Sign in to book tours, track your trips and get exclusive offers"}
            </div>
            <button onClick={() => setIsLoggedIn(true)} style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg,${L.orange},${L.amber})`, border:"none", borderRadius:16, color:"#fff", fontWeight:800, fontSize:15, cursor:"pointer", boxShadow:`0 6px 20px ${L.orange}44` }}>
              {lang==="hi" ? "📱 मोबाइल से लॉग इन" : "📱 Login with Mobile"}
            </button>
          </Glass>

          {/* Guest can still browse info */}
          <div style={{ display:"flex", alignItems:"center", gap:10, padding:"14px 16px", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:16 }}>
            <BlobIcon Icon={Shield} colors={BLOBS.teal} size={14} cs={34} idx={2} />
            <span style={{ fontSize:12, color:L.textSub, lineHeight:1.5 }}>
              {lang==="hi" ? "लॉग इन के बिना यात्राएं देख सकते हैं, बुकिंग के लिए लॉग इन ज़रूरी है।" : "You can browse all tours freely. Login is required only to book."}
            </span>
          </div>
        </div>
      ) : (
        <div style={{ padding:"0 20px" }}>
          <Glass style={{ padding:18, marginBottom:14, display:"flex", alignItems:"center", gap:14 }}>
            <div style={{ width:52, height:52, borderRadius:BLOB_PATHS[0], background:`linear-gradient(135deg,${L.orange},${L.amber})`, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 6px 20px ${L.orange}44` }}>
              <User size={24} color="#fff" />
            </div>
            <div>
              <div style={{ fontWeight:800, fontSize:16, color:L.textPri }}>Priya Sharma</div>
              <div style={{ fontSize:12, color:L.textSub }}>+91 98765 43210</div>
            </div>
          </Glass>

          <Glass style={{ padding:4, marginBottom:14 }}>
            {[
              { Icon:Package, label:lang==="hi"?"मेरी बुकिंग":"My Bookings", colors:BLOBS.orange, screen:"myBookings" },
              { Icon:Sparkles, label:lang==="hi"?"कस्टम यात्रा":"Custom Tour", colors:BLOBS.purple, screen:"customTour" },
              { Icon:Phone, label:lang==="hi"?"संपर्क करें":"Contact Us", colors:BLOBS.teal, screen:null },
            ].map((item,i) => (
              <div key={item.label} onClick={() => item.screen && onNav(item.screen)} style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 16px", borderBottom: i<2 ? `1px solid ${L.glassBrd}` : "none", cursor:"pointer" }}>
                <BlobIcon Icon={item.Icon} colors={item.colors} size={16} cs={36} idx={i} />
                <span style={{ flex:1, fontWeight:600, fontSize:14, color:L.textPri }}>{item.label}</span>
                <ChevronRight size={16} color={L.textDim} />
              </div>
            ))}
          </Glass>

          {/* Language Toggle */}
          <Glass style={{ padding:16, marginBottom:14 }}>
            <div style={{ fontWeight:700, fontSize:13, color:L.textPri, marginBottom:12 }}>
              {lang==="hi" ? "भाषा / Language" : "Language / भाषा"}
            </div>
            <div style={{ display:"flex", gap:8 }}>
              {[{k:"en", label:"English"},{k:"hi", label:"हिंदी"}].map(l => (
                <button key={l.k} onClick={() => setLang(l.k)} style={{
                  flex:1, padding:"10px", borderRadius:12,
                  background: lang===l.k ? `linear-gradient(135deg,${L.orange},${L.amber})` : L.glass,
                  border:`1px solid ${lang===l.k ? "transparent" : L.glassBrd}`,
                  color: lang===l.k ? "#fff" : L.textSub,
                  fontWeight: lang===l.k ? 700 : 500, fontSize:13, cursor:"pointer"
                }}>{l.label}</button>
              ))}
            </div>
          </Glass>

          <button onClick={() => setIsLoggedIn(false)} style={{ width:"100%", padding:"14px", background:"rgba(220,40,40,0.08)", border:"1px solid rgba(220,40,40,0.25)", borderRadius:16, color:"#CC2222", fontWeight:700, fontSize:14, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <LogOut size={16} color="#CC2222" /> {lang==="hi" ? "लॉग आउट" : "Sign Out"}
          </button>
        </div>
      )}
    </div>
  );
}

function MyBookingsScreen({ onBack, lang }) {
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:BLOB_PATHS[2], background:L.glass, border:`1px solid ${L.glassBrd}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <ArrowLeft size={16} color={L.textPri} />
        </button>
        <span style={{ fontWeight:800, fontSize:18, color:L.textPri }}>{lang==="hi" ? "मेरी बुकिंग" : "My Bookings"}</span>
      </div>
      <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:14 }}>
        {BOOKINGS.map(b => {
          const tour = TOURS.find(t => t.id === b.tourId);
          return (
            <Glass key={b.id} style={{ overflow:"hidden" }}>
              <div style={{ height:80, background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`, padding:"12px 16px", display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
                <div style={{ fontWeight:800, fontSize:15, color:"#fff" }}>{b.tourTitle}</div>
                <StatusChip status={b.status} />
              </div>
              <div style={{ padding:"14px 16px" }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontSize:11, color:L.textDim }}>Booking ID</span>
                  <span style={{ fontSize:11, fontWeight:700, color:L.textPri, fontFamily:"monospace" }}>{b.id}</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontSize:11, color:L.textDim }}>Travel Date</span>
                  <span style={{ fontSize:11, fontWeight:600, color:L.textPri }}>{b.date}</span>
                </div>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8 }}>
                  <span style={{ fontSize:11, color:L.textDim }}>Members</span>
                  <span style={{ fontSize:11, fontWeight:600, color:L.textPri }}>{b.members}</span>
                </div>
                <div style={{ borderTop:`1px solid ${L.glassBrd}`, paddingTop:10, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <div>
                    <div style={{ fontSize:10, color:L.textDim }}>Paid / Total</div>
                    <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:16, color:L.green }}>₹{b.paid.toLocaleString()} <span style={{ fontSize:12, color:L.textDim }}>/ ₹{b.amount.toLocaleString()}</span></div>
                  </div>
                  <button style={{ background:`${L.green}15`, border:`1px solid ${L.green}30`, borderRadius:10, padding:"8px 14px", color:L.green, fontWeight:700, fontSize:12, cursor:"pointer" }}>
                    Pay Balance →
                  </button>
                </div>
              </div>
            </Glass>
          );
        })}
      </div>
    </div>
  );
}

function CustomTourScreen({ onBack, lang }) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ destination:"", members:"", dates:"", budget:"", preferences:"", name:"", phone:"" });
  const update = (k,v) => setForm(p => ({...p, [k]:v}));

  return (
    <div style={{ paddingBottom:40 }}>
      <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={step===1 ? onBack : () => setStep(s=>s-1)} style={{ width:36, height:36, borderRadius:BLOB_PATHS[2], background:L.glass, border:`1px solid ${L.glassBrd}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <ArrowLeft size={16} color={L.textPri} />
        </button>
        <div>
          <div style={{ fontWeight:800, fontSize:18, color:L.textPri }}>{lang==="hi" ? "कस्टम यात्रा अनुरोध" : "Custom Tour Request"}</div>
          <div style={{ fontSize:11, color:L.textSub }}>Step {step} of 2</div>
        </div>
      </div>

      {/* Progress */}
      <div style={{ padding:"0 20px 20px" }}>
        <div style={{ display:"flex", gap:4 }}>
          {[1,2].map(s => (
            <div key={s} style={{ flex:1, height:4, borderRadius:2, background: s<=step ? `linear-gradient(90deg,${L.orange},${L.amber})` : L.glassBrd, transition:"all 0.3s" }} />
          ))}
        </div>
      </div>

      <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:14 }}>
        {step===1 ? (
          <>
            <Glass style={{ padding:16 }}>
              <div style={{ fontWeight:700, fontSize:14, color:L.textPri, marginBottom:12 }}>Tour Preferences</div>
              {[
                { key:"destination", label:lang==="hi"?"गंतव्य":"Destination(s)", placeholder:lang==="hi"?"जैसे: गोवा, हिमाचल":"e.g. Goa, Himachal Pradesh" },
                { key:"members", label:lang==="hi"?"सदस्य संख्या":"Number of Members", placeholder:"e.g. 10 adults, 2 kids" },
                { key:"dates", label:lang==="hi"?"यात्रा तिथि":"Preferred Travel Dates", placeholder:"e.g. March 2026, flexible" },
                { key:"budget", label:lang==="hi"?"बजट":"Budget per Person (₹)", placeholder:"e.g. ₹20,000–₹30,000" },
              ].map(f => (
                <div key={f.key} style={{ marginBottom:12 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:L.textSub, marginBottom:6 }}>{f.label}</div>
                  <input value={form[f.key]} onChange={e => update(f.key, e.target.value)}
                    placeholder={f.placeholder}
                    style={{ width:"100%", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:12, padding:"10px 14px", fontSize:13, color:L.textPri, outline:"none", fontFamily:"'Outfit',sans-serif" }} />
                </div>
              ))}
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:L.textSub, marginBottom:6 }}>{lang==="hi" ? "विशेष प्राथमिकताएं" : "Special Preferences"}</div>
                <textarea value={form.preferences} onChange={e => update("preferences", e.target.value)}
                  placeholder={lang==="hi" ? "जैसे: शाकाहारी भोजन, हनीमून, पारिवारिक यात्रा..." : "e.g. vegetarian food, honeymoon, senior citizens..."}
                  style={{ width:"100%", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:12, padding:"10px 14px", fontSize:13, color:L.textPri, outline:"none", fontFamily:"'Outfit',sans-serif", minHeight:80, resize:"vertical" }} />
              </div>
            </Glass>
            <button onClick={() => setStep(2)} style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg,${L.orange},${L.amber})`, border:"none", borderRadius:16, color:"#fff", fontWeight:800, fontSize:15, cursor:"pointer", boxShadow:`0 6px 20px ${L.orange}44` }}>
              Next →
            </button>
          </>
        ) : (
          <>
            <Glass style={{ padding:16 }}>
              <div style={{ fontWeight:700, fontSize:14, color:L.textPri, marginBottom:12 }}>Your Contact Details</div>
              {[
                { key:"name", label:lang==="hi"?"आपका नाम":"Your Name", placeholder:"Full name" },
                { key:"phone", label:lang==="hi"?"मोबाइल नंबर":"Mobile Number", placeholder:"+91 XXXXX XXXXX" },
              ].map(f => (
                <div key={f.key} style={{ marginBottom:12 }}>
                  <div style={{ fontSize:12, fontWeight:600, color:L.textSub, marginBottom:6 }}>{f.label}</div>
                  <input value={form[f.key]} onChange={e => update(f.key, e.target.value)}
                    placeholder={f.placeholder}
                    style={{ width:"100%", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:12, padding:"10px 14px", fontSize:13, color:L.textPri, outline:"none", fontFamily:"'Outfit',sans-serif" }} />
                </div>
              ))}
            </Glass>

            {/* Summary */}
            <Glass style={{ padding:16, borderColor:`${L.orange}30` }}>
              <div style={{ fontWeight:700, fontSize:13, color:L.orange, marginBottom:10 }}>Request Summary</div>
              {[["Destination", form.destination],["Members",form.members],["Dates",form.dates],["Budget",form.budget]].filter(([,v])=>v).map(([k,v]) => (
                <div key={k} style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:L.textSub, marginBottom:6 }}>
                  <span>{k}</span><span style={{ fontWeight:600, color:L.textPri }}>{v}</span>
                </div>
              ))}
            </Glass>

            <button style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg,${L.orange},${L.amber})`, border:"none", borderRadius:16, color:"#fff", fontWeight:800, fontSize:15, cursor:"pointer", boxShadow:`0 6px 20px ${L.orange}44` }}>
              🚀 {lang==="hi" ? "अनुरोध भेजें" : "Submit Request"}
            </button>
            <div style={{ textAlign:"center", fontSize:12, color:L.textSub }}>Our team will contact you within 24 hours</div>
          </>
        )}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   ADMIN APP SCREENS
════════════════════════════════════════ */

function AdminDashboard({ onNav }) {
  const stats = [
    { Icon:Map, colors:BLOBS.orange, label:"Active Tours", val:"3", unit:"running", idx:0 },
    { Icon:Users, colors:BLOBS.blue, label:"Total Bookings", val:"41", unit:"this season", idx:1 },
    { Icon:IndianRupee, colors:BLOBS.green, label:"Revenue", val:"₹12.7L", unit:"collected", idx:2 },
    { Icon:MessageSquare, colors:BLOBS.purple, label:"Enquiries", val:"8", unit:"pending", idx:3 },
  ];
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px 14px", background:`linear-gradient(135deg,${L.orange}15,${L.amber}10)`, borderBottom:`1px solid ${L.orange}20` }}>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div>
            <span style={{ background:`${L.orange}20`, border:`1px solid ${L.orange}40`, borderRadius:6, padding:"2px 8px", fontSize:10, fontWeight:700, color:L.orange, display:"inline-block", marginBottom:6 }}>ADMIN PANEL</span>
            <div style={{ fontWeight:900, fontSize:20, color:L.textPri }}>इंदौरी बाबू</div>
            <div style={{ fontSize:11, color:L.textSub }}>Tour Management Dashboard</div>
          </div>
          <BlobIcon Icon={Shield} colors={BLOBS.orange} size={18} cs={42} idx={0} />
        </div>
      </div>

      <div style={{ padding:"16px 20px 0" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          {stats.map(s => (
            <Glass key={s.label} style={{ padding:"14px 14px", display:"flex", alignItems:"center", gap:10 }}>
              <BlobIcon Icon={s.Icon} colors={s.colors} size={16} cs={36} idx={s.idx} />
              <div>
                <div style={{ fontSize:11, color:L.textSub, fontWeight:600 }}>{s.label}</div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:18, color:s.colors[0] }}>{s.val}</div>
                <div style={{ fontSize:10, color:L.textDim }}>{s.unit}</div>
              </div>
            </Glass>
          ))}
        </div>

        <div style={{ fontWeight:800, fontSize:16, color:L.textPri, marginBottom:12 }}>Quick Actions</div>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10, marginBottom:16 }}>
          {[
            { label:"Add New Tour", Icon:Plus, colors:BLOBS.orange, screen:"adminTours", idx:0 },
            { label:"View Bookings", Icon:Package, colors:BLOBS.blue, screen:"adminBookings", idx:1 },
            { label:"Send Announcement", Icon:Megaphone, colors:BLOBS.green, screen:"adminAnnouncements", idx:2 },
            { label:"Manage Gallery", Icon:Camera, colors:BLOBS.purple, screen:"adminGallery", idx:3 },
          ].map(a => (
            <Glass key={a.label} onClick={() => onNav(a.screen)} style={{ padding:"16px 14px", display:"flex", flexDirection:"column", alignItems:"center", gap:10, cursor:"pointer", textAlign:"center" }}>
              <BlobIcon Icon={a.Icon} colors={a.colors} size={18} cs={42} idx={a.idx} />
              <span style={{ fontWeight:700, fontSize:12, color:L.textPri }}>{a.label}</span>
            </Glass>
          ))}
        </div>

        {/* Recent enquiries */}
        <div style={{ fontWeight:800, fontSize:16, color:L.textPri, marginBottom:12 }}>Recent Enquiries</div>
        <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
          {[
            { name:"Priya Sharma", tour:"हिमाचल", members:2, time:"2h ago", status:"pending" },
            { name:"Raj Verma", tour:"Kerala Tour", members:4, time:"5h ago", status:"confirmed" },
          ].map((e,i) => (
            <Glass key={i} style={{ padding:"14px 16px", display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ width:38, height:38, borderRadius:BLOB_PATHS[i%5], background:`linear-gradient(135deg,${L.purple},${L.blue})`, display:"flex", alignItems:"center", justifyContent:"center" }}>
                <User size={16} color="#fff" />
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontWeight:700, fontSize:13, color:L.textPri }}>{e.name}</div>
                <div style={{ fontSize:11, color:L.textSub }}>{e.tour} · {e.members} members</div>
              </div>
              <div style={{ textAlign:"right" }}>
                <StatusChip status={e.status} />
                <div style={{ fontSize:10, color:L.textDim, marginTop:4 }}>{e.time}</div>
              </div>
            </Glass>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdminToursScreen({ onBack }) {
  const [showForm, setShowForm] = useState(false);
  const [newTour, setNewTour] = useState({ title:"", destinations:"", dates:"", price:"", seats:"" });
  const upd = (k,v) => setNewTour(p=>({...p,[k]:v}));

  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={{ width:36, height:36, borderRadius:BLOB_PATHS[2], background:L.glass, border:`1px solid ${L.glassBrd}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <ArrowLeft size={16} color={L.textPri} />
          </button>
          <span style={{ fontWeight:800, fontSize:18, color:L.textPri }}>Manage Tours</span>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ display:"flex", alignItems:"center", gap:6, background:`linear-gradient(135deg,${L.orange},${L.amber})`, border:"none", borderRadius:12, padding:"9px 14px", color:"#fff", fontWeight:700, fontSize:12, cursor:"pointer", boxShadow:`0 4px 14px ${L.orange}44` }}>
          <Plus size={14} color="#fff" /> New Tour
        </button>
      </div>

      {showForm && (
        <div style={{ padding:"0 20px 16px" }}>
          <Glass style={{ padding:18, borderColor:`${L.orange}30` }}>
            <div style={{ fontWeight:700, fontSize:14, color:L.orange, marginBottom:14 }}>✨ Create New Tour</div>
            {[
              { k:"title", l:"Tour Title (Hindi/English)", p:"e.g. हिमाचल पर्यटन दर्शन" },
              { k:"destinations", l:"Destinations", p:"Shimla, Manali, Dharamshala..." },
              { k:"dates", l:"Travel Dates", p:"16 May – 26 May 2026" },
              { k:"price", l:"Price per Person (₹)", p:"31000" },
              { k:"seats", l:"Total Seats", p:"40" },
            ].map(f => (
              <div key={f.k} style={{ marginBottom:10 }}>
                <div style={{ fontSize:11, fontWeight:600, color:L.textSub, marginBottom:5 }}>{f.l}</div>
                <input value={newTour[f.k]} onChange={e => upd(f.k, e.target.value)} placeholder={f.p}
                  style={{ width:"100%", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:10, padding:"9px 13px", fontSize:12, color:L.textPri, outline:"none", fontFamily:"'Outfit',sans-serif" }} />
              </div>
            ))}
            <div style={{ display:"flex", gap:10, marginTop:4 }}>
              <button style={{ flex:1, padding:"11px", background:`linear-gradient(135deg,${L.orange},${L.amber})`, border:"none", borderRadius:12, color:"#fff", fontWeight:700, fontSize:13, cursor:"pointer" }}>Save Tour</button>
              <button onClick={() => setShowForm(false)} style={{ flex:1, padding:"11px", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:12, color:L.textSub, fontWeight:700, fontSize:13, cursor:"pointer" }}>Cancel</button>
            </div>
          </Glass>
        </div>
      )}

      <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:12 }}>
        {TOURS.map((tour,i) => (
          <Glass key={tour.id} style={{ overflow:"hidden" }}>
            <div style={{ height:70, background:`linear-gradient(135deg,${tour.gradient[0]},${tour.gradient[1]})`, padding:"10px 16px", display:"flex", alignItems:"flex-end", justifyContent:"space-between" }}>
              <span style={{ fontWeight:800, fontSize:15, color:"#fff" }}>{tour.title}</span>
              <StatusChip status={tour.status} />
            </div>
            <div style={{ padding:"12px 16px" }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:8 }}>
                <div style={{ fontSize:12, color:L.textSub }}>{tour.duration} · ₹{tour.price.toLocaleString()}/person</div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:14, color:tour.gradient[0] }}>{tour.bookedSeats}/{tour.seats}</div>
              </div>
              {/* Seat fill bar */}
              <div style={{ width:"100%", height:4, background:L.glassBrd, borderRadius:2, marginBottom:10 }}>
                <div style={{ width:`${(tour.bookedSeats/tour.seats)*100}%`, height:"100%", background:`linear-gradient(90deg,${tour.gradient[0]},${tour.gradient[1]})`, borderRadius:2 }} />
              </div>
              <div style={{ display:"flex", gap:8 }}>
                <button style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:6, padding:"8px", background:`${L.blue}12`, border:`1px solid ${L.blue}25`, borderRadius:10, color:L.blue, fontWeight:700, fontSize:12, cursor:"pointer" }}>
                  <Edit2 size={12} color={L.blue} /> Edit
                </button>
                <button style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", gap:6, padding:"8px", background:`rgba(220,40,40,0.08)`, border:`1px solid rgba(220,40,40,0.25)`, borderRadius:10, color:"#CC2222", fontWeight:700, fontSize:12, cursor:"pointer" }}>
                  <Trash2 size={12} color="#CC2222" /> Delete
                </button>
              </div>
            </div>
          </Glass>
        ))}
      </div>
    </div>
  );
}

function AdminBookingsScreen({ onBack }) {
  const allBookings = [
    { id:"IB2026001", name:"Priya Sharma", tour:"हिमाचल", members:2, amount:62000, paid:31000, status:"advance", date:"16 May 2026" },
    { id:"IB2026002", name:"Raj Verma", tour:"Kerala Tour", members:4, amount:110000, paid:110000, status:"full", date:"15 Jan 2026" },
    { id:"IB2025089", name:"Meena Jain", tour:"राजस्थान", members:3, amount:72000, paid:72000, status:"full", date:"10 Dec 2025" },
  ];
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:BLOB_PATHS[2], background:L.glass, border:`1px solid ${L.glassBrd}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <ArrowLeft size={16} color={L.textPri} />
        </button>
        <span style={{ fontWeight:800, fontSize:18, color:L.textPri }}>All Bookings</span>
      </div>
      <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:12 }}>
        {allBookings.map((b,i) => (
          <Glass key={b.id} style={{ padding:"14px 16px" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
              <div>
                <div style={{ fontWeight:800, fontSize:14, color:L.textPri }}>{b.name}</div>
                <div style={{ fontSize:11, color:L.textSub }}>{b.tour} · {b.members} members</div>
              </div>
              <StatusChip status={b.status} />
            </div>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", borderTop:`1px solid ${L.glassBrd}`, paddingTop:10 }}>
              <div>
                <div style={{ fontSize:10, color:L.textDim }}>Paid / Total</div>
                <div style={{ fontFamily:"'Space Grotesk',sans-serif", fontWeight:800, fontSize:14, color:L.green }}>
                  ₹{b.paid.toLocaleString()} <span style={{ fontSize:11, color:L.textDim }}>/ ₹{b.amount.toLocaleString()}</span>
                </div>
              </div>
              <div style={{ fontFamily:"monospace", fontSize:10, color:L.textDim }}>{b.id}</div>
            </div>
          </Glass>
        ))}
      </div>
    </div>
  );
}

function AdminAnnouncementsScreen({ onBack }) {
  const [form, setForm] = useState({ title:"", body:"", urgent:false });
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", gap:12 }}>
        <button onClick={onBack} style={{ width:36, height:36, borderRadius:BLOB_PATHS[2], background:L.glass, border:`1px solid ${L.glassBrd}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
          <ArrowLeft size={16} color={L.textPri} />
        </button>
        <span style={{ fontWeight:800, fontSize:18, color:L.textPri }}>Send Announcement</span>
      </div>
      <div style={{ padding:"0 20px", display:"flex", flexDirection:"column", gap:14 }}>
        <Glass style={{ padding:18 }}>
          <div style={{ fontWeight:700, fontSize:14, color:L.textPri, marginBottom:14 }}>New Announcement</div>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:12, fontWeight:600, color:L.textSub, marginBottom:6 }}>Title</div>
            <input value={form.title} onChange={e => setForm(p=>({...p,title:e.target.value}))} placeholder="Announcement title..."
              style={{ width:"100%", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:12, padding:"10px 14px", fontSize:13, color:L.textPri, outline:"none", fontFamily:"'Outfit',sans-serif" }} />
          </div>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontSize:12, fontWeight:600, color:L.textSub, marginBottom:6 }}>Message</div>
            <textarea value={form.body} onChange={e => setForm(p=>({...p,body:e.target.value}))} placeholder="Type your announcement here (Hindi or English)..."
              style={{ width:"100%", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:12, padding:"10px 14px", fontSize:13, color:L.textPri, outline:"none", fontFamily:"'Outfit',sans-serif", minHeight:100, resize:"vertical" }} />
          </div>
          <div onClick={() => setForm(p=>({...p,urgent:!p.urgent}))} style={{ display:"flex", alignItems:"center", gap:10, cursor:"pointer", marginBottom:16 }}>
            <div style={{ width:20, height:20, borderRadius:6, border:`2px solid ${form.urgent ? L.orange : L.glassBrd}`, background: form.urgent ? `${L.orange}20` : "transparent", display:"flex", alignItems:"center", justifyContent:"center", transition:"all 0.2s" }}>
              {form.urgent && <span style={{ color:L.orange, fontSize:12, lineHeight:1 }}>✓</span>}
            </div>
            <span style={{ fontSize:13, fontWeight:600, color:L.textSub }}>Mark as Urgent 🔔</span>
          </div>
          <button style={{ width:"100%", padding:"14px", background:`linear-gradient(135deg,${L.green},${L.teal})`, border:"none", borderRadius:16, color:"#fff", fontWeight:800, fontSize:15, cursor:"pointer", boxShadow:`0 6px 20px ${L.green}44`, display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
            <Send size={16} color="#fff" /> Send to All Users
          </button>
        </Glass>

        <div style={{ fontWeight:700, fontSize:15, color:L.textPri }}>Recent Announcements</div>
        {ANNOUNCEMENTS.map(a => (
          <Glass key={a.id} style={{ padding:"14px 16px", display:"flex", alignItems:"flex-start", gap:12 }}>
            <BlobIcon Icon={a.icon} colors={a.colors} size={14} cs={34} idx={0} />
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:13, color:L.textPri }}>{a.title}</div>
              <div style={{ fontSize:11, color:L.textSub, marginTop:3, lineHeight:1.5 }}>{a.body.slice(0,70)}...</div>
              <div style={{ fontSize:10, color:L.textDim, marginTop:4 }}>{a.time}</div>
            </div>
            <button style={{ background:`rgba(220,40,40,0.08)`, border:`1px solid rgba(220,40,40,0.25)`, borderRadius:8, padding:"4px 8px", color:"#CC2222", fontWeight:700, fontSize:11, cursor:"pointer" }}>Del</button>
          </Glass>
        ))}
      </div>
    </div>
  );
}

function AdminGalleryScreen({ onBack }) {
  return (
    <div style={{ paddingBottom:90 }}>
      <div style={{ padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <button onClick={onBack} style={{ width:36, height:36, borderRadius:BLOB_PATHS[2], background:L.glass, border:`1px solid ${L.glassBrd}`, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
            <ArrowLeft size={16} color={L.textPri} />
          </button>
          <span style={{ fontWeight:800, fontSize:18, color:L.textPri }}>Gallery Manager</span>
        </div>
        <button style={{ display:"flex", alignItems:"center", gap:6, background:`linear-gradient(135deg,${L.teal},${L.cyan})`, border:"none", borderRadius:12, padding:"9px 14px", color:"#fff", fontWeight:700, fontSize:12, cursor:"pointer" }}>
          <Upload size={14} color="#fff" /> Upload
        </button>
      </div>
      <div style={{ padding:"0 20px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:12 }}>
        {GALLERY.map((g,i) => (
          <div key={g.id} style={{ position:"relative" }}>
            <div style={{ height:130, background:`linear-gradient(135deg,${g.gradient[0]},${g.gradient[1]})`, borderRadius:16, display:"flex", alignItems:"center", justifyContent:"center" }}>
              <div style={{ opacity:0.3 }}><g.icon size={50} color="#fff" /></div>
            </div>
            <div style={{ padding:"8px 4px 0" }}>
              <div style={{ fontSize:11, fontWeight:700, color:L.textPri }}>{g.caption}</div>
              <div style={{ fontSize:10, color:L.textSub }}>{g.tour}</div>
            </div>
            <button style={{ position:"absolute", top:8, right:8, width:28, height:28, borderRadius:8, background:"rgba(220,40,40,0.7)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              <Trash2 size={12} color="#fff" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ════════════════════════════════════════
   MAIN APP
════════════════════════════════════════ */
export default function IndoriBabuApp() {
  const [mode, setMode] = useState("splash"); // splash | customer | admin
  const [lang, setLang] = useState("hi");
  const [isLoggedIn, setIsLoggedIn] = useState(false); // global auth state

  // Customer nav
  const [custTab, setCustTab] = useState("home");
  const [custStack, setCustStack] = useState([]); // [{screen, data}]
  const currentCust = custStack.length > 0 ? custStack[custStack.length-1] : { screen: custTab };

  // Admin nav
  const [adminScreen, setAdminScreen] = useState("adminDashboard");

  function custNav(screen, data) {
    if (["home","tours","gallery","announcements","profile"].includes(screen)) {
      setCustTab(screen); setCustStack([]);
    } else {
      setCustStack(s => [...s, { screen, data }]);
    }
  }
  function custBack() { setCustStack(s => s.slice(0,-1)); }

  if (mode === "splash") {
    return (
      <div style={{ fontFamily:"'Outfit',sans-serif", minHeight:"100vh", background:L.bg, position:"relative", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:24 }}>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet" />
        <Aurora />
        <style>{`*{box-sizing:border-box;}@keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}} @keyframes slideIn{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
        <div style={{ position:"relative", zIndex:10, textAlign:"center", animation:"slideIn 0.6s ease" }}>
          <div style={{ width:90, height:90, borderRadius:BLOB_PATHS[0], background:`linear-gradient(135deg,${L.orange},${L.amber})`, display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 24px", boxShadow:`0 12px 40px ${L.orange}55`, animation:"float 4s ease-in-out infinite" }}>
            <Train size={40} color="#fff" strokeWidth={2} />
          </div>
          <div style={{ fontWeight:900, fontSize:34, color:L.textPri, letterSpacing:"-0.02em", lineHeight:1.1, marginBottom:6 }}>
            <span style={{ background:`linear-gradient(90deg,${L.orange},${L.amber})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>इंदौरी बाबू</span>
          </div>
          <div style={{ fontSize:16, color:L.textSub, marginBottom:4 }}>Tours & Travels</div>
          <div style={{ fontSize:12, color:L.textDim, marginBottom:36 }}>आपका अपना साथी — Since 2010</div>

          <div style={{ display:"flex", flexDirection:"column", gap:12, width:"100%", maxWidth:320 }}>
            <button onClick={() => setMode("customer")} style={{ padding:"16px", background:`linear-gradient(135deg,${L.orange},${L.amber})`, border:"none", borderRadius:20, color:"#fff", fontWeight:800, fontSize:16, cursor:"pointer", boxShadow:`0 8px 28px ${L.orange}55`, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
              <Plane size={20} color="#fff" /> यात्री ऐप खोलें
            </button>
            <button onClick={() => setMode("admin")} style={{ padding:"14px", background:L.glass, border:`1px solid ${L.glassBrd}`, borderRadius:20, color:L.textSub, fontWeight:700, fontSize:14, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
              <Shield size={16} color={L.textDim} /> Admin Portal
            </button>
          </div>

          <div style={{ marginTop:28, fontSize:11, color:L.textDim }}>
            Contact: +91 8959201008 · Rakesh Banthia Jain
          </div>
        </div>
      </div>
    );
  }

  if (mode === "admin") {
    const adminNav = [
      { Icon:Home, colors:BLOBS.orange, label:"Dashboard", screen:"adminDashboard", idx:0 },
      { Icon:Map, colors:BLOBS.blue, label:"Tours", screen:"adminTours", idx:1 },
      { Icon:Package, colors:BLOBS.green, label:"Bookings", screen:"adminBookings", idx:2 },
      { Icon:Megaphone, colors:BLOBS.purple, label:"Announce", screen:"adminAnnouncements", idx:3 },
      { Icon:Camera, colors:BLOBS.teal, label:"Gallery", screen:"adminGallery", idx:4 },
    ];
    return (
      <div style={{ fontFamily:"'Outfit',sans-serif", minHeight:"100vh", background:L.bg, position:"relative", maxWidth:480, margin:"0 auto" }}>
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet" />
        <Aurora />
        <style>{`*{box-sizing:border-box;}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.15);border-radius:2px} @keyframes slideIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>
        <div style={{ position:"relative", zIndex:10, animation:"slideIn 0.3s ease" }} key={adminScreen}>
          {adminScreen === "adminDashboard" && <AdminDashboard onNav={setAdminScreen} />}
          {adminScreen === "adminTours" && <AdminToursScreen onBack={() => setAdminScreen("adminDashboard")} />}
          {adminScreen === "adminBookings" && <AdminBookingsScreen onBack={() => setAdminScreen("adminDashboard")} />}
          {adminScreen === "adminAnnouncements" && <AdminAnnouncementsScreen onBack={() => setAdminScreen("adminDashboard")} />}
          {adminScreen === "adminGallery" && <AdminGalleryScreen onBack={() => setAdminScreen("adminDashboard")} />}
        </div>
        {/* Admin bottom nav */}
        <div style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:480, background:"rgba(248,246,242,0.98)", borderTop:`1px solid ${L.glassBrd}`, padding:"10px 4px 8px", display:"flex", justifyContent:"space-around", backdropFilter:"blur(20px)", zIndex:100 }}>
          {adminNav.map(n => (
            <NavIcon key={n.screen} Icon={n.Icon} colors={n.colors} label={n.label} active={adminScreen===n.screen} idx={n.idx} onClick={() => setAdminScreen(n.screen)} />
          ))}
          <NavIcon Icon={LogOut} colors={BLOBS.sunset} label="Exit" active={false} idx={5} onClick={() => setMode("splash")} />
        </div>
      </div>
    );
  }

  // Customer app
  const custNavItems = [
    { Icon:Home, colors:BLOBS.orange, label:LANG[lang].home, tab:"home", idx:0 },
    { Icon:Map, colors:BLOBS.blue, label:LANG[lang].tours, tab:"tours", idx:1 },
    { Icon:Camera, colors:BLOBS.teal, label:LANG[lang].gallery, tab:"gallery", idx:2 },
    { Icon:Bell, colors:BLOBS.purple, label:LANG[lang].updates, tab:"announcements", idx:3 },
    { Icon:User, colors:BLOBS.amber, label:LANG[lang].profile, tab:"profile", idx:4 },
  ];

  const showBottomNav = custStack.length === 0;

  return (
    <div style={{ fontFamily:"'Outfit',sans-serif", minHeight:"100vh", background:L.bg, position:"relative", maxWidth:480, margin:"0 auto" }}>
      <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@600;700;800&display=swap" rel="stylesheet" />
      <Aurora />
      <style>{`*{box-sizing:border-box;}::-webkit-scrollbar{width:4px}::-webkit-scrollbar-thumb{background:rgba(0,0,0,0.15);border-radius:2px} @keyframes slideIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}`}</style>

      <div style={{ position:"relative", zIndex:10, animation:"slideIn 0.3s ease" }} key={currentCust.screen + currentCust.data?.id}>
        {currentCust.screen === "home" && <HomeScreen onNav={custNav} lang={lang} />}
        {currentCust.screen === "tours" && <ToursScreen onNav={custNav} lang={lang} />}
        {currentCust.screen === "tourDetail" && <TourDetailScreen tour={currentCust.data} onBack={custBack} lang={lang} isLoggedIn={isLoggedIn} onLoginRequired={() => custNav("profile")} />}
        {currentCust.screen === "gallery" && <GalleryScreen lang={lang} />}
        {currentCust.screen === "announcements" && <AnnouncementsScreen lang={lang} />}
        {currentCust.screen === "profile" && <ProfileScreen lang={lang} setLang={setLang} onNav={custNav} isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />}
        {currentCust.screen === "myBookings" && <MyBookingsScreen onBack={custBack} lang={lang} />}
        {currentCust.screen === "customTour" && <CustomTourScreen onBack={custBack} lang={lang} />}
      </div>

      {showBottomNav && (
        <div style={{ position:"fixed", bottom:0, left:"50%", transform:"translateX(-50%)", width:"100%", maxWidth:480, background:"rgba(248,246,242,0.98)", borderTop:`1px solid ${L.glassBrd}`, padding:"10px 4px 8px", display:"flex", justifyContent:"space-around", backdropFilter:"blur(20px)", zIndex:100 }}>
          {custNavItems.map(n => (
            <NavIcon key={n.tab} Icon={n.Icon} colors={n.colors} label={n.label} active={custTab===n.tab} idx={n.idx} onClick={() => custNav(n.tab)} />
          ))}
        </div>
      )}
    </div>
  );
}
