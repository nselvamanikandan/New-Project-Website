/* =========================================================
   Akash Real Estate — shared config, data & helpers
   Replace TODO values with real business data before launch.
   ========================================================= */

// ---- BRAND CONFIG (Section 1) -------------------------------------------
const CONFIG = {
  BUSINESS_NAME: "Akash Real Estate",
  TAGLINE: "Your Home in Chennai, Made Simple",
  PRIMARY_PHONE: "+91 90000 00000",          // TODO: replace with real number
  PHONE_TEL: "+919000000000",                // TODO: tel: format, no spaces
  WHATSAPP_NUMBER: "919000000000",           // TODO: 91XXXXXXXXXX (no +)
  EMAIL: "hello@akashrealestate.in",         // TODO
  OFFICE_ADDRESS: "TODO: Door No, Street, Area, Chennai, Tamil Nadu 600XXX",
  RERA_REG_NO: "TODO: TN/XX/Building/XXXX/2026",   // TODO: real TN RERA no.
  YEARS_IN_BUSINESS: 12,
  PROJECTS_COMPLETED: "40+",
  FAMILIES_SERVED: "1,200+",
  GOOGLE_RATING: "4.8",
  RESPONSE_PROMISE: "We reply within 30 minutes, 9am–9pm.",
};

// ---- WhatsApp deep-link helper (Section 9) ------------------------------
function waLink(message){
  const text = encodeURIComponent(message || `Hi ${CONFIG.BUSINESS_NAME}, I'd like to know more about your properties in Chennai.`);
  return `https://wa.me/${CONFIG.WHATSAPP_NUMBER}?text=${text}`;
}
function telLink(){ return `tel:${CONFIG.PHONE_TEL}`; }

// ---- Analytics stub (Section 12) ----------------------------------------
window.dataLayer = window.dataLayer || [];
function pushDataLayer(payload){
  window.dataLayer.push(payload);
  // GTM/GA4 will consume window.dataLayer in production.
  console.debug("[dataLayer]", payload);
}
// Auto-track any element with data-analytics-event
document.addEventListener("click", (e)=>{
  const el = e.target.closest("[data-analytics-event]");
  if(el) pushDataLayer({event: el.getAttribute("data-analytics-event"), label: el.getAttribute("data-analytics-label")||el.textContent.trim().slice(0,40), page: location.pathname});
});

// ---- Indian phone validation --------------------------------------------
function isValidIndianPhone(v){
  const digits = (v||"").replace(/\D/g,"").replace(/^91/,"");
  return /^[6-9]\d{9}$/.test(digits);
}

// ---- UTM capture --------------------------------------------------------
function getUTM(){
  const p = new URLSearchParams(location.search), o = {};
  ["utm_source","utm_medium","utm_campaign","utm_term","utm_content"].forEach(k=>{ if(p.get(k)) o[k]=p.get(k); });
  return o;
}

/* ---- Lead submission (Section 4) ---------------------------------------
   Posts to /api/lead AND offers a WhatsApp fallback. In this static demo
   the fetch will fail gracefully (no backend) and we still show success +
   WhatsApp. In production, /api/lead writes to your CRM / email. */
async function submitLead(form, opts={}){
  const data = Object.fromEntries(new FormData(form).entries());
  const payload = { ...data, ...getUTM(), pageUrl: location.href, ts: new Date().toISOString() };
  pushDataLayer({event:"lead_submit", form: opts.name||"generic", interest: data.interest||data.property||""});
  try{
    await fetch("/api/lead", {            // TODO: implement this endpoint server-side
      method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify(payload)
    });
  }catch(err){ /* demo: no backend — fallback below still runs */ }
  return payload;
}

// ---- Mock Chennai listings (Section 14) — 12 realistic entries ----------
// All prices/areas indicative. Replace with real inventory or API feed.
const PROPERTIES = [
  {slug:"3bhk-sea-view-ecr", name:"Sea-Breeze Residency", type:"Residential", txn:"sale", status:"ready",
   locality:"ECR", bhk:3, baths:3, sqft:1680, priceL:185, facing:"East", floor:"4 / 6", possession:"Ready to move",
   img:"https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&q=75",
   desc:"Spacious sea-facing 3 BHK on East Coast Road with balcony views, modular kitchen and covered parking. CMDA approved, clear title with EC and patta available."},
  {slug:"2bhk-velachery-ready", name:"Lakeview Enclave", type:"Residential", txn:"sale", status:"ready",
   locality:"Velachery", bhk:2, baths:2, sqft:1080, priceL:92, facing:"North", floor:"2 / 5", possession:"Ready to move",
   img:"https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&q=75",
   desc:"Well-ventilated 2 BHK near Phoenix MarketCity and Velachery MRTS. Gated community with lift, power backup and children's play area."},
  {slug:"3bhk-omr-uc", name:"TechPark Heights", type:"Residential", txn:"sale", status:"uc",
   locality:"OMR", bhk:3, baths:3, sqft:1450, priceL:128, facing:"West", floor:"9 / 14", possession:"Dec 2026",
   img:"https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&q=75",
   desc:"Under-construction 3 BHK on the IT corridor, walking distance to major tech parks. RERA registered, ideal for end-use or rental yield."},
  {slug:"2bhk-perumbakkam-budget", name:"Green Meadows", type:"Residential", txn:"sale", status:"ready",
   locality:"Perumbakkam", bhk:2, baths:2, sqft:960, priceL:58, facing:"South", floor:"3 / 8", possession:"Ready to move",
   img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=75",
   desc:"Budget-friendly 2 BHK in a fast-developing suburb close to SIPCOT and Medavakkam. Great first-home option with bank loan assistance."},
  {slug:"4bhk-adyar-premium", name:"Boulevard Grand", type:"Residential", txn:"sale", status:"ready",
   locality:"Adyar", bhk:4, baths:4, sqft:2450, priceL:295, facing:"East", floor:"5 / 7", possession:"Ready to move",
   img:"https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=900&q=75",
   desc:"Premium 4 BHK in the heart of Adyar with private terrace, two covered car parks, clubhouse and 24x7 security. Walk to schools and the beach."},
  {slug:"3bhk-anna-nagar", name:"Maple Court", type:"Residential", txn:"sale", status:"ready",
   locality:"Anna Nagar", bhk:3, baths:3, sqft:1620, priceL:212, facing:"North-East", floor:"6 / 9", possession:"Ready to move",
   img:"https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=900&q=75",
   desc:"Elegant 3 BHK in prime Anna Nagar near the metro. Vaastu-compliant layout, imported fittings and excellent resale value."},
  {slug:"2bhk-porur-uc", name:"Riverside Park", type:"Residential", txn:"sale", status:"uc",
   locality:"Porur", bhk:2, baths:2, sqft:1120, priceL:78, facing:"West", floor:"7 / 12", possession:"Jun 2027",
   img:"https://images.unsplash.com/photo-1567496898669-ee935f5f647a?w=900&q=75",
   desc:"Under-construction 2 BHK near the Chennai bypass and DLF IT Park. Good connectivity to Mount Poonamallee Road and the upcoming metro line."},
  {slug:"3bhk-sholinganallur", name:"Coral Springs", type:"Residential", txn:"sale", status:"ready",
   locality:"Sholinganallur", bhk:3, baths:2, sqft:1390, priceL:118, facing:"South-East", floor:"4 / 11", possession:"Ready to move",
   img:"https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=900&q=75",
   desc:"Family 3 BHK on OMR with swimming pool, gym and landscaped gardens. Close to IT parks, hospitals and international schools."},
  {slug:"2bhk-tambaram-rent", name:"Station View Flats", type:"Residential", txn:"rent", status:"ready",
   locality:"Tambaram", bhk:2, baths:2, sqft:1020, rent:22000, facing:"North", floor:"1 / 4", possession:"Available now",
   img:"https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&q=75",
   desc:"2 BHK for rent near Tambaram railway station and bus terminus. Semi-furnished with wardrobes and modular kitchen, family-only."},
  {slug:"3bhk-medavakkam-rent", name:"Palm Grove", type:"Residential", txn:"rent", status:"ready",
   locality:"Medavakkam", bhk:3, baths:3, sqft:1500, rent:32000, facing:"East", floor:"3 / 6", possession:"Available now",
   img:"https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&q=75",
   desc:"Fully furnished 3 BHK for rent in a gated community with covered parking, gym and power backup. Close to Medavakkam junction."},
  {slug:"1bhk-omr-investor", name:"Studio One OMR", type:"Residential", txn:"sale", status:"ready",
   locality:"OMR", bhk:1, baths:1, sqft:640, priceL:46, facing:"West", floor:"8 / 12", possession:"Ready to move",
   img:"https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?w=900&q=75",
   desc:"Compact 1 BHK perfect for investors — high rental demand from IT professionals. Managed building with strong rental yield."},
  {slug:"4bhk-ecr-villa", name:"Casa Marina Villa", type:"Residential", txn:"sale", status:"uc",
   locality:"ECR", bhk:4, baths:5, sqft:3200, priceL:298, facing:"East", floor:"Independent villa", possession:"Mar 2027",
   img:"https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=900&q=75",
   desc:"Independent 4 BHK villa near the coast with private garden, plunge pool and home-automation. Limited units, RERA registered."},
];

const LOCALITIES = ["Velachery","OMR","Anna Nagar","Adyar","Porur","Tambaram","Perumbakkam","Medavakkam","Sholinganallur","ECR"];

// price formatting in Lakh / Crore
function inr(p){
  if(p == null) return "";
  if(p >= 100){ const cr = (p/100); return "₹" + (cr % 1 === 0 ? cr : cr.toFixed(2)) + " Cr"; }
  return "₹" + p + " L";
}
function rentFmt(r){ return "₹" + r.toLocaleString("en-IN") + "/mo"; }

// in-memory saved set (no localStorage in sandbox; use localStorage in prod)
const SAVED = new Set();

/* ---- Shared UI behaviours ---------------------------------------------- */
function initSharedUI(){
  // mobile menu
  const burger = document.getElementById("burger");
  if(burger) burger.addEventListener("click", ()=> document.getElementById("mobileMenu").classList.toggle("open"));

  // FAQ accordions
  document.querySelectorAll(".faq-q").forEach(q=>{
    q.addEventListener("click", ()=> q.parentElement.classList.toggle("open"));
  });

  // reveal on scroll
  const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target);} }), {threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));

  // animated counters
  document.querySelectorAll("[data-count]").forEach(el=>{
    const target = +el.getAttribute("data-count"), suffix = el.getAttribute("data-suffix")||"";
    const cio = new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){
        let n=0; const step=Math.max(1,Math.ceil(target/60));
        const t=setInterval(()=>{ n+=step; if(n>=target){n=target;clearInterval(t);} el.textContent=n.toLocaleString("en-IN")+suffix; },18);
        cio.unobserve(e.target);
      }
    }),{threshold:.4});
    cio.observe(el);
  });

  // consent notice
  const consent = document.getElementById("consent");
  if(consent){ document.getElementById("consentOk").addEventListener("click", ()=> consent.remove()); }

  // populate phone/WhatsApp links flagged with data-link
  document.querySelectorAll('[data-link="wa"]').forEach(a=>a.href=waLink(a.getAttribute("data-msg")));
  document.querySelectorAll('[data-link="tel"]').forEach(a=>a.href=telLink());
  document.querySelectorAll('[data-fill="phone"]').forEach(el=>el.textContent=CONFIG.PRIMARY_PHONE);
  document.querySelectorAll('[data-fill="rera"]').forEach(el=>el.textContent=CONFIG.RERA_REG_NO);
  document.querySelectorAll('[data-fill="address"]').forEach(el=>el.textContent=CONFIG.OFFICE_ADDRESS);
  document.querySelectorAll('[data-fill="email"]').forEach(el=>{el.textContent=CONFIG.EMAIL;el.href="mailto:"+CONFIG.EMAIL;});
}
document.addEventListener("DOMContentLoaded", initSharedUI);
