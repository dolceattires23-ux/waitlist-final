
// Images are loaded from images.js as global constants

const { useState, useEffect, createElement: h } = React;
const TALLY_URL = "https://tally.so/r/RGrlZd";

const HENLEY_SLIDES = [
  { src: HENLEY_DARK,        alt: "Henley Shirt - dark moody portrait" },
  { src: MODEL_SEATED_BLACK, alt: "Henley and Pinstripe Pants - charcoal look" },
  { src: MODEL_SEATED_WHITE, alt: "White Henley with grey pinstripe" },
];
const PANTS_SLIDES = [
  { src: PANTS_OLD,          alt: "Pinstripe Pants - product shot" },
  { src: PANTS_BACK,         alt: "Pinstripe Pants - back detail" },
  { src: PANTS_LABEL,        alt: "Dolce Attires label closeup" },
  { src: MODEL_SEATED_BLACK, alt: "Pants on model - full look" },
];

const SIZE_CHARTS = {
  henley: {
    headers: ["Size","Chest (in)","Shoulders (in)","Length (in)"],
    rows:[["XS","34-36","16.5","27"],["S","36-38","17","27.5"],["M","38-40","17.5","28"],["L","40-42","18","28.5"],["XL","42-44","18.5","29"],["XXL","44-46","19","29.5"]],
  },
  pants: {
    headers: ["Size","Waist (in)","Hip (in)","Inseam (in)"],
    rows:[["28","28","36","30"],["30","30","38","30.5"],["32","32","40","31"],["34","34","42","31.5"],["36","36","44","32"],["38","38","46","32"]],
  },
};

/* ── Slider ── */
function Slider({ slides, height, mobileHeight }) {
  const [idx, setIdx] = useState(0);
  const n = slides.length;
  const prev = () => setIdx(i => (i - 1 + n) % n);
  const next = () => setIdx(i => (i + 1) % n);
  useEffect(() => { const t = setInterval(next, 4200); return () => clearInterval(t); }, []);
  return h("div", { className:"slider-wrap", style:{ height:`clamp(${mobileHeight},45vw,${height})` } },
    h("div", { className:"slider-track", style:{ transform:`translateX(-${idx*100}%)` } },
      slides.map((s,i) => h("img",{ key:i, src:s.src, alt:s.alt, className:"slider-img" }))
    ),
    h("button",{ className:"slider-btn slider-btn-prev", onClick:prev },"<"),
    h("button",{ className:"slider-btn slider-btn-next", onClick:next },">"),
    h("div",{ className:"slider-dots" },
      slides.map((_,i) => h("div",{ key:i, className:`slider-dot${i===idx?" slider-dot-active":""}`, onClick:()=>setIdx(i) }))
    )
  );
}

/* ── SizeModal ── */
function SizeModal({ product, onClose }) {
  const c = SIZE_CHARTS[product];
  return h("div",{ className:"backdrop", onClick:onClose },
    h("div",{ className:"modal", style:{ padding:"36px 28px" }, onClick:e=>e.stopPropagation() },
      h("div",{ style:{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:28 } },
        h("div",null,
          h("p",{ className:"eyebrow", style:{ marginBottom:8 } },"Size Reference"),
          h("h3",{ className:"serif", style:{ fontSize:24, fontWeight:400, color:"var(--ivory)" } }, product==="henley"?"Henley Shirt":"Pinstripe Pants")
        ),
        h("button",{ onClick:onClose, style:{ background:"none",border:"none",color:"var(--silver)",cursor:"pointer",fontSize:24,lineHeight:1 } },"x")
      ),
      h("div",{ style:{ overflowX:"auto" } },
        h("table",{ style:{ width:"100%", borderCollapse:"collapse", minWidth:280 } },
          h("thead",null, h("tr",null, c.headers.map((hd,i)=>h("th",{ key:i, style:{ padding:"9px 8px",textAlign:"left",fontSize:9,letterSpacing:"0.2em",textTransform:"uppercase",color:"var(--beige)",borderBottom:"1px solid var(--ghost)",fontFamily:"Inter,sans-serif",fontWeight:400 } },hd)))),
          h("tbody",null, c.rows.map((row,ri)=>h("tr",{ key:ri, style:{ borderBottom:"1px solid var(--ghost)" } },
            row.map((cell,ci)=>h("td",{ key:ci, style:{ padding:"10px 8px",fontSize:12,fontWeight:300,color:ci===0?"var(--ivory)":"var(--silver)",fontFamily:"Inter,sans-serif" } },cell))
          )))
        )
      ),
      h("p",{ style:{ marginTop:20,fontSize:10,color:"var(--silver)" } },"All measurements in inches. Size up for a relaxed fit.")
    )
  );
}

/* ── Nav ── */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const go = id => { document.getElementById(id)?.scrollIntoView({ behavior:"smooth" }); setMenuOpen(false); };
  return h(React.Fragment, null,
    h("nav",{ style:{ position:"fixed",top:0,left:0,right:0,zIndex:1000,padding:"18px 24px",display:"flex",alignItems:"center",justifyContent:"space-between",background:scrolled?"rgba(10,10,10,0.95)":"transparent",backdropFilter:scrolled?"blur(18px)":"none",borderBottom:scrolled?"1px solid var(--ghost)":"1px solid transparent",transition:"all 0.4s" } },
      h("div",{ className:"nav-desktop", style:{ display:"flex",gap:28,minWidth:180 } },
        h("span",{ className:"nav-link", onClick:()=>go("products") },"Collection"),
        h("span",{ className:"nav-link", onClick:()=>go("benefits") },"Benefits")
      ),
      h("div",{ style:{ textAlign:"center",flex:1 } },
        h("div",{ className:"serif", style:{ fontSize:16,fontWeight:500,letterSpacing:"0.28em",color:"var(--ivory)" } },"DOLCE ATTIRES"),
        h("div",{ style:{ fontSize:7,letterSpacing:"0.45em",color:"var(--beige)",textTransform:"uppercase",marginTop:1 } },"Est. 2023")
      ),
      h("div",{ className:"nav-desktop", style:{ display:"flex",gap:28,minWidth:180,justifyContent:"flex-end" } },
        h("span",{ className:"nav-link", onClick:()=>go("lookbook") },"Lookbook"),
        h("a",{ href:TALLY_URL,target:"_blank",rel:"noopener noreferrer",className:"nav-link" },"Reserve")
      ),
      h("button",{ className:"nav-mobile-btn", onClick:()=>setMenuOpen(m=>!m), style:{ display:"none",background:"none",border:"none",color:"var(--ivory)",cursor:"pointer",fontSize:22,padding:4 } }, menuOpen?"X":"=")
    ),
    menuOpen && h("div",{ style:{ position:"fixed",top:0,left:0,right:0,bottom:0,background:"rgba(10,10,10,0.97)",zIndex:999,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:36 } },
      ...[["products","Collection"],["lookbook","Lookbook"],["benefits","Benefits"]].map(([id,label])=>
        h("span",{ key:id, className:"nav-link", style:{ fontSize:22,letterSpacing:"0.35em" }, onClick:()=>go(id) },label)
      ),
      h("a",{ href:TALLY_URL,target:"_blank",rel:"noopener noreferrer",className:"btn",style:{ marginTop:16 } },h("span",null,"Join The Waitlist"))
    )
  );
}

/* ── UrgencyBanner ── */
function UrgencyBanner() {
  return h("div",{ className:"urgency-bar" },
    h("p",{ style:{ fontSize:10,letterSpacing:"0.22em",color:"var(--beige)",textTransform:"uppercase" } },
      "First 50 Pieces - 20% Early Bird Discount - Limited Pre-Order Run"
    )
  );
}

/* ── Hero ── */
function Hero() {
  return h("section",{ style:{ minHeight:"100vh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"clamp(110px,14vw,140px) clamp(24px,5vw,48px) 80px",position:"relative",overflow:"hidden",textAlign:"center" } },
    h("div",{ style:{ position:"absolute",top:"40%",left:"50%",transform:"translate(-50%,-50%)",width:"min(700px,90vw)",height:400,borderRadius:"50%",background:"radial-gradient(ellipse,rgba(201,185,154,0.055) 0%,transparent 68%)",pointerEvents:"none" } }),
    h("p",{ className:"eyebrow", style:{ marginBottom:28,animation:"fadeUp 0.7s ease forwards",opacity:0 } },"Pre-Order - 2025 Collection"),
    h("h1",{ className:"serif", style:{ fontSize:"clamp(44px,9vw,104px)",fontWeight:300,lineHeight:1.02,color:"var(--ivory)",marginBottom:28,animation:"fadeUp 0.8s 0.1s ease forwards",opacity:0 } },
      "Refined.",h("br"),h("em",{ style:{ fontStyle:"italic",color:"var(--beige)" } },"Timeless."),h("br"),"Limited."
    ),
    h("p",{ style:{ fontSize:"clamp(13px,2vw,15px)",fontWeight:300,color:"var(--silver)",lineHeight:1.85,maxWidth:440,marginBottom:44,animation:"fadeUp 0.8s 0.22s ease forwards",opacity:0 } },
      "Be among the first to access Dolce Attires newest essentials - the Henley Shirt and Pinstripe Pants."
    ),
    h("div",{ style:{ animation:"fadeUp 0.8s 0.34s ease forwards",opacity:0,display:"flex",flexDirection:"column",alignItems:"center",gap:14 } },
      h("a",{ href:TALLY_URL,target:"_blank",rel:"noopener noreferrer",className:"btn" },h("span",null,"Join The Waitlist")),
      h("p",{ style:{ fontSize:10,color:"var(--beige)",letterSpacing:"0.18em" } },"First 50 pieces - 20% off")
    ),
    h("p",{ style:{ marginTop:18,fontSize:9,color:"var(--ghost)",letterSpacing:"0.2em",animation:"fadeUp 0.8s 0.46s ease forwards",opacity:0 } },"Limited first production run - Priority access for members"),
    h("div",{ style:{ position:"absolute",bottom:32,left:"50%",transform:"translateX(-50%)",animation:"fadeIn 2s 1.4s ease forwards",opacity:0 } },
      h("div",{ style:{ width:1,height:40,background:"linear-gradient(180deg,transparent,var(--beige))",animation:"breathe 2.5s ease-in-out infinite" } })
    )
  );
}

/* ── ProductsSection ── */
function ProductsSection() {
  const [modal, setModal] = useState(null);
  return h("section",{ id:"products", style:{ padding:"clamp(64px,8vw,100px) clamp(24px,5vw,48px)",maxWidth:1160,margin:"0 auto" } },
    modal && h(SizeModal,{ product:modal, onClose:()=>setModal(null) }),
    h("div",{ style:{ textAlign:"center",marginBottom:56 } },
      h("p",{ className:"eyebrow", style:{ marginBottom:14 } },"The Collection"),
      h("h2",{ className:"serif", style:{ fontSize:"clamp(26px,4vw,48px)",fontWeight:300,color:"var(--ivory)" } },"Two Essentials. One Standard.")
    ),
    h("div",{ className:"two-col", style:{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:20 } },
      /* Henley */
      h("div",{ className:"card", style:{ overflow:"hidden" } },
        h(Slider,{ slides:HENLEY_SLIDES, height:"480px", mobileHeight:"300px" }),
        h("p",{ className:"rep-note" },"Closest visual representation - final product may vary slightly"),
        h("div",{ style:{ padding:"clamp(20px,3vw,28px)" } },
          h("p",{ className:"eyebrow", style:{ marginBottom:8 } },"01"),
          h("h3",{ className:"serif", style:{ fontSize:"clamp(20px,2.5vw,28px)",fontWeight:400,color:"var(--ivory)",marginBottom:8 } },"Henley Shirt"),
          h("p",{ style:{ fontSize:13,color:"var(--silver)",lineHeight:1.75,marginBottom:22 } },"Crafted for quiet confidence. Premium cotton blend with a refined henley placket and relaxed tailoring."),
          h("hr",{ className:"divider", style:{ marginBottom:18 } }),
          h("div",{ style:{ display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10 } },
            h("div",null,
              h("p",{ style:{ fontSize:8,letterSpacing:"0.18em",color:"var(--silver)",textTransform:"uppercase",marginBottom:4 } },"From"),
              h("p",{ className:"serif", style:{ fontSize:22,fontWeight:400,color:"var(--ivory)" } },"Rs 900 ",h("span",{ style:{ fontSize:13,color:"var(--silver)" } },"- 1,400"))
            ),
            h("button",{ className:"btn-ghost", onClick:()=>setModal("henley") },"Size Guide")
          )
        )
      ),
      /* Pants */
      h("div",{ className:"card", style:{ overflow:"hidden" } },
        h(Slider,{ slides:PANTS_SLIDES, height:"480px", mobileHeight:"300px" }),
        h("p",{ className:"rep-note" },"Closest visual representation - final product may vary slightly"),
        h("div",{ style:{ padding:"clamp(20px,3vw,28px)" } },
          h("p",{ className:"eyebrow", style:{ marginBottom:8 } },"02"),
          h("h3",{ className:"serif", style:{ fontSize:"clamp(20px,2.5vw,28px)",fontWeight:400,color:"var(--ivory)",marginBottom:8 } },"Pinstripe Pants"),
          h("p",{ style:{ fontSize:13,color:"var(--silver)",lineHeight:1.75,marginBottom:22 } },"Impeccably tailored. A modern interpretation of a timeless suiting silhouette with subtle pinstripe detailing."),
          h("hr",{ className:"divider", style:{ marginBottom:18 } }),
          h("div",{ style:{ display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:10 } },
            h("div",null,
              h("p",{ style:{ fontSize:8,letterSpacing:"0.18em",color:"var(--silver)",textTransform:"uppercase",marginBottom:4 } },"From"),
              h("p",{ className:"serif", style:{ fontSize:22,fontWeight:400,color:"var(--ivory)" } },"Rs 900 ",h("span",{ style:{ fontSize:13,color:"var(--silver)" } },"- 1,500"))
            ),
            h("button",{ className:"btn-ghost", onClick:()=>setModal("pants") },"Size Guide")
          )
        )
      )
    )
  );
}

/* ── LookbookSection ── */
function LookbookSection() {
  return h("section",{ id:"lookbook", style:{ background:"var(--charcoal)",borderTop:"1px solid var(--ghost)",borderBottom:"1px solid var(--ghost)",padding:"clamp(64px,8vw,110px) clamp(24px,5vw,48px)" } },
    h("div",{ style:{ maxWidth:1060,margin:"0 auto" } },
      h("div",{ style:{ textAlign:"center",marginBottom:48 } },
        h("p",{ className:"eyebrow", style:{ marginBottom:14 } },"Complete The Look"),
        h("h2",{ className:"serif", style:{ fontSize:"clamp(24px,3.5vw,44px)",fontWeight:300,color:"var(--ivory)" } },"Worn Together. Made for Each Other."),
        h("p",{ style:{ fontSize:13,color:"var(--silver)",marginTop:14,lineHeight:1.75,maxWidth:380,margin:"14px auto 0" } },"The Henley Shirt and Pinstripe Pants - a pairing built for quiet distinction.")
      ),
      h("div",{ className:"two-col", style:{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginBottom:36 } },
        ...[
          { src:MODEL_SEATED_BLACK, label:"Charcoal Henley + Black Pinstripe", price:"Rs 900 - 1,400" },
          { src:MODEL_SEATED_WHITE, label:"White Henley + Grey Pinstripe",      price:"Rs 900 - 1,400" },
        ].map((item,i) =>
          h("div",{ key:i, style:{ position:"relative",overflow:"hidden",background:"#111113",border:"1px solid var(--ghost)" } },
            h("img",{ src:item.src, alt:item.label, style:{ width:"100%",height:"clamp(260px,42vw,500px)",objectFit:"cover",objectPosition:"center top",display:"block",transition:"transform 0.6s" },
              onMouseEnter:e=>e.currentTarget.style.transform="scale(1.04)",
              onMouseLeave:e=>e.currentTarget.style.transform="scale(1)" }),
            h("div",{ style:{ position:"absolute",bottom:0,left:0,right:0,padding:"18px 20px",background:"linear-gradient(0deg,rgba(0,0,0,0.78) 0%,transparent 100%)" } },
              h("p",{ className:"serif", style:{ fontSize:15,fontWeight:400,color:"var(--ivory)" } },item.label),
              h("p",{ style:{ fontSize:10,color:"var(--beige)",marginTop:3 } },item.price)
            )
          )
        )
      ),
      h("p",{ style:{ textAlign:"center",fontSize:8,color:"var(--silver)",fontStyle:"italic",marginBottom:36,opacity:0.65 } },"Images are closest visual representations. Final garments may differ slightly."),
      h("div",{ className:"combo-card combo-inner", style:{ padding:"clamp(24px,4vw,44px) clamp(20px,4vw,52px)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:24 } },
        h("div",null,
          h("p",{ className:"eyebrow", style:{ marginBottom:10 } },"Best Value - Complete Combo"),
          h("h3",{ className:"serif", style:{ fontSize:"clamp(20px,3vw,30px)",fontWeight:300,color:"var(--ivory)",marginBottom:8 } },"Save 20% When Purchased Together"),
          h("p",{ style:{ fontSize:13,color:"var(--silver)",lineHeight:1.75 } },
            "Henley Shirt + Pinstripe Pants - curated to wear together or apart.",h("br"),
            h("span",{ style:{ textDecoration:"line-through",marginRight:8,opacity:0.6 } },"Rs 2,900"),
            h("span",{ style:{ color:"var(--beige)" } },"20% off when pre-ordered as a set.")
          )
        ),
        h("a",{ href:TALLY_URL,target:"_blank",rel:"noopener noreferrer",className:"btn",style:{ whiteSpace:"nowrap",flexShrink:0 } },h("span",null,"Reserve This Look"))
      )
    )
  );
}

/* ── Benefits ── */
function Benefits() {
  const items = [
    { label:"First 50 - 20% Discount", desc:"The first 50 customers to pre-order receive an exclusive 20% discount. Lock in your price before they are gone.", highlight:true },
    { label:"Early Access",             desc:"Be first in line when pre-orders open, before the general public." },
    { label:"Limited Stock Priority",   desc:"Secure your size and colour from the first production run." },
    { label:"Exclusive Launch Updates", desc:"Private previews, campaign imagery, and collection notes." },
    { label:"New Colorways First",      desc:"First access to seasonal colour additions, reserved for members." },
    { label:"Priority Purchasing",      desc:"A dedicated purchasing window, solely for the waitlist." },
  ];
  return h("section",{ id:"benefits", style:{ padding:"clamp(64px,8vw,100px) clamp(24px,5vw,48px)",maxWidth:860,margin:"0 auto" } },
    h("div",{ style:{ marginBottom:52 } },
      h("p",{ className:"eyebrow", style:{ marginBottom:14 } },"Member Benefits"),
      h("h2",{ className:"serif", style:{ fontSize:"clamp(24px,3.5vw,44px)",fontWeight:300,color:"var(--ivory)" } },"The Advantage of",h("br"),"Being First")
    ),
    ...items.map((item,i) =>
      h("div",{ key:i, className:"benefit-row", style:{ display:"grid",gridTemplateColumns:"28px 1fr",gap:22,padding:"20px 0",alignItems:"start" } },
        h("span",{ className:"serif", style:{ fontSize:12,color:"var(--beige)",paddingTop:2,fontStyle:"italic" } },String(i+1).padStart(2,"0")),
        h("div",null,
          h("h4",{ className:"serif", style:{ fontSize:18,fontWeight:400,color:item.highlight?"var(--beige)":"var(--ivory)",marginBottom:4 } },item.label),
          h("p",{ style:{ fontSize:13,color:"var(--silver)",lineHeight:1.7 } },item.desc)
        )
      )
    )
  );
}

/* ── BrandValues ── */
function BrandValues() {
  const vals = [
    { label:"Quality",          text:"Every piece passes rigorous quality checks before it reaches your hands." },
    { label:"Craftsmanship",    text:"Precision-constructed - seams, cuts, and finishes built to endure." },
    { label:"Timeless Design",  text:"Beyond seasons and trends. Designed to remain relevant for decades." },
    { label:"Luxury Materials", text:"Premium fabrics sourced with intention. Worn close, felt longer." },
  ];
  return h("section",{ style:{ background:"var(--charcoal)",borderTop:"1px solid var(--ghost)" } },
    h("div",{ style:{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",background:"var(--ghost)",gap:1 } },
      ...vals.map((v,i) =>
        h("div",{ key:i, style:{ background:"var(--charcoal)",padding:"clamp(28px,4vw,48px) clamp(18px,3vw,36px)" } },
          h("p",{ className:"eyebrow", style:{ marginBottom:14 } },v.label),
          h("p",{ style:{ fontSize:13,color:"var(--silver)",lineHeight:1.85 } },v.text)
        )
      )
    )
  );
}

/* ── WaitlistCTA ── */
function WaitlistCTA() {
  return h("section",{ id:"waitlist", style:{ padding:"clamp(72px,10vw,120px) clamp(24px,5vw,48px)",borderTop:"1px solid var(--ghost)",textAlign:"center" } },
    h("div",{ style:{ maxWidth:520,margin:"0 auto" } },
      h("p",{ className:"eyebrow", style:{ marginBottom:18 } },"Reserve Your Place"),
      h("h2",{ className:"serif", style:{ fontSize:"clamp(30px,5vw,58px)",fontWeight:300,color:"var(--ivory)",lineHeight:1.1,marginBottom:20 } },
        "Join The",h("br"),h("em",{ style:{ fontStyle:"italic",color:"var(--beige)" } },"Inner Circle.")
      ),
      h("div",{ style:{ border:"1px solid rgba(201,185,154,0.3)",padding:"16px 20px",marginBottom:28,background:"rgba(201,185,154,0.04)" } },
        h("p",{ style:{ fontSize:11,letterSpacing:"0.14em",color:"var(--beige)",textTransform:"uppercase",marginBottom:6 } },"Founding Member Offer"),
        h("p",{ style:{ fontSize:14,color:"var(--ivory)",lineHeight:1.7 } },
          "The first ",h("strong",{ style:{ color:"var(--beige)" } },"50 pieces"),
          " are sold at a ",h("strong",{ style:{ color:"var(--beige)" } },"20% discount"),".",h("br"),
          "Secure your spot before they are gone."
        )
      ),
      h("p",{ style:{ fontSize:14,color:"var(--silver)",lineHeight:1.85,marginBottom:40 } },"Limited first production run. Priority access reserved exclusively for waitlist members."),
      h("a",{ href:TALLY_URL,target:"_blank",rel:"noopener noreferrer",className:"btn",style:{ padding:"16px clamp(32px,6vw,64px)" } },h("span",null,"Join The Waitlist")),
      h("p",{ style:{ marginTop:22,fontSize:9,color:"var(--ghost)",letterSpacing:"0.18em" } },"Limited first production run - Priority access for members")
    )
  );
}

/* ── Footer ── */
function Footer() {
  const go = id => () => document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
  return h("footer",{ style:{ borderTop:"1px solid var(--ghost)",padding:"clamp(36px,5vw,56px) clamp(24px,5vw,48px) 28px" } },
    h("div",{ style:{ maxWidth:1100,margin:"0 auto" } },
      h("div",{ className:"footer-inner", style:{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:32,marginBottom:44 } },
        h("div",null,
          h("div",{ className:"serif", style:{ fontSize:16,fontWeight:500,letterSpacing:"0.28em",color:"var(--ivory)",marginBottom:5 } },"DOLCE ATTIRES"),
          h("p",{ style:{ fontSize:10,color:"var(--silver)",letterSpacing:"0.1em",marginBottom:3 } },"Refined. Timeless. Limited."),
          h("p",{ style:{ fontSize:9,color:"var(--ghost)" } },"Est. 2023 - Mauritius")
        ),
        h("div",{ style:{ display:"flex",gap:44,flexWrap:"wrap" } },
          h("div",null,
            h("p",{ className:"eyebrow", style:{ marginBottom:12 } },"Collection"),
            ...[["products","Henley Shirt"],["products","Pinstripe Pants"],["lookbook","Complete Combo"]].map(([id,label])=>
              h("p",{ key:label, style:{ marginBottom:8 } }, h("span",{ className:"nav-link", style:{ fontSize:11 }, onClick:go(id) },label))
            )
          ),
          h("div",null,
            h("p",{ className:"eyebrow", style:{ marginBottom:12 } },"Info"),
            ...["Sizing","Shipping","Contact"].map(l=>
              h("p",{ key:l, style:{ marginBottom:8 } }, h("span",{ className:"nav-link", style:{ fontSize:11 } },l))
            )
          )
        )
      ),
      h("hr",{ className:"divider", style:{ marginBottom:18 } }),
      h("div",{ style:{ display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:10 } },
        h("p",{ style:{ fontSize:9,color:"var(--silver)" } },"2025 Dolce Attires. All rights reserved."),
        h("p",{ style:{ fontSize:9,color:"var(--silver)" } },"MAURITIUS - LUXURY ESSENTIALS")
      )
    )
  );
}

/* ── Mount ── */
function App() {
  return h(React.Fragment, null,
    h(UrgencyBanner),
    h(Nav),
    h("main",null,
      h(Hero),
      h("hr",{ className:"divider" }),
      h(ProductsSection),
      h("hr",{ className:"divider" }),
      h(LookbookSection),
      h(Benefits),
      h(BrandValues),
      h(WaitlistCTA),
      h(Footer)
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
