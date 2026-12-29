"use client";

import { useEffect, useState } from "react";

type Lang = "en" | "ar";
const copy = {
  en: {
    nav: ["Home", "Services", "About", "Gallery", "Boutique", "Contact"], book: "Book a visit", heroKicker: "A Mediterranean beauty destination", heroTitle: <>Beauty,<br/>with a <em>Greek</em><br/>soul.</>, heroText: "A considered world of hair, beauty and self-care, inspired by the calm elegance of the Aegean.", explore: "Explore the experience", discover: "Our philosophy", introKicker: "The art of feeling beautiful", introTitle: <>A slower kind<br/>of <em>luxury.</em></>, introText: "Rooted in the effortless beauty of the Greek islands, THALASSA is a space to pause, reconnect and feel entirely yourself. Thoughtful details, considered rituals and a modern approach to beauty come together in one serene destination.", philosophy: "The THALASSA philosophy", servicesKicker: "Considered beauty rituals", servicesTitle: "Our services", servicesText: "Personalised treatments, expert hands and a little time devoted entirely to you.", serviceNames: ["Hair studio", "Nail atelier", "Makeup & beauty", "Skin rituals"], serviceSubs: ["Shape & movement", "The finishing touch", "Your natural radiance", "Cleanse & hydrate"], serviceDescs: ["Thoughtful cuts, colour and styling shaped around your natural character.", "Refined nail care, soft tones and beautifully considered details.", "Modern beauty rituals designed to let your own radiance take the lead.", "Gentle skincare sessions centred on comfort and hydration."], details: "Discover service", before: "Before", after: "After", compare: "Drag to explore the transformation", aboutKicker: "Our story", aboutTitle: <>Inspired by the sea.<br/><em>Made for you.</em></>, aboutText: "THALASSA takes its name from the Greek word for sea — a symbol of renewal, freedom and timeless beauty. We bring that spirit into every detail: the textures we choose, the care we give and the atmosphere we create.", aboutText2: "Our approach is simple: modern expertise, a personal touch and beauty that feels as good as it looks.", galleryKicker: "A glimpse inside", galleryTitle: "The THALASSA mood", visit: "Visit the studio", shopKicker: "The beauty edit", shopTitle: "From our boutique", shopText: "A curated collection of everyday essentials, chosen for a little Mediterranean glow.", quickView: "View details", productCategory: "THE THALASSA EDIT", productAction: "Ask about this product", testimonialsKicker: "Kind words", testimonialsTitle: <>Beauty is <em>personal.</em></>, bookingKicker: "Your time, beautifully spent", bookingTitle: <>Make room for<br/>a little <em>you.</em></>, bookingText: "Whether it’s a fresh look or a moment to unwind, we’d love to welcome you to THALASSA.", bookingButton: "Request an appointment", footerText: "Beauty, with a Greek soul. A contemporary beauty destination inspired by the Aegean.", exploreFooter: "EXPLORE", visitFooter: "VISIT", follow: "FOLLOW ALONG", address: "Studio address to be confirmed", hours: "By appointment", rights: "ALL RIGHTS RESERVED", close: "Close", send: "Send enquiry", serviceNote: "Tell us what you have in mind and our team will help you choose the right ritual.", email: "Email", name: "Your name", message: "How can we help?", formHint: "Your email app will open with your enquiry ready to send.", langLabel: "العربية", made: "Inspired by the Aegean · Est. 2024"
  },
  ar: {
    nav: ["الرئيسية", "الخدمات", "قصتنا", "المعرض", "المتجر", "تواصل"], book: "احجزي موعدك", heroKicker: "وجهة جمال بروح المتوسط", heroTitle: <>جمالك،<br/>بروح <em>يونانية</em><br/>خالدة.</>, heroText: "عالم متكامل من العناية بالشعر والجمال، يستلهم هدوء بحر إيجه وأناقة الجزر اليونانية.", explore: "اكتشفي التجربة", discover: "فلسفتنا", introKicker: "فن الإحساس بالجمال", introTitle: <>رفاهية<br/><em>على مهل.</em></>, introText: "من وحي جمال الجزر اليونانية العفوي، صُممت THALASSA لتكون مساحة تتوقفين فيها قليلاً، وتستعيدين هدوءك، وتكونين على طبيعتك. تفاصيل مدروسة وطقوس عناية عصرية في وجهة واحدة هادئة.", philosophy: "فلسفة THALASSA", servicesKicker: "طقوس جمال مختارة بعناية", servicesTitle: "خدماتنا", servicesText: "جلسات مخصصة، خبرة احترافية، ووقت جميل مكرّس لكِ وحدك.", serviceNames: ["استوديو الشعر", "عناية الأظافر", "المكياج والجمال", "طقوس البشرة"], serviceSubs: ["قصة وحركة وأناقة", "التفصيل الذي يكمل إطلالتك", "إشراقتك الطبيعية", "تنظيف وترطيب"], serviceDescs: ["قصّات وصبغات وتسريحات مدروسة تبرز طابعكِ الطبيعي.", "عناية راقية بالأظافر، ألوان هادئة وتفاصيل متقنة.", "طقوس جمال عصرية تترك لإشراقتكِ الطبيعية المساحة لتتألق.", "جلسات عناية لطيفة تركز على راحة البشرة وترطيبها."], details: "اكتشفي الخدمة", before: "قبل", after: "بعد", compare: "حرّكي المؤشر لمشاهدة الفرق", aboutKicker: "حكايتنا", aboutTitle: <>من وحي البحر.<br/><em>صُممت لأجلكِ.</em></>, aboutText: "استُلهم اسم THALASSA من الكلمة اليونانية التي تعني البحر؛ رمز التجدد والحرية والجمال الذي لا يزول. نحمل هذه الروح في كل تفصيل: الخامات، والعناية، والأجواء التي نصنعها.", aboutText2: "فلسفتنا بسيطة: خبرة عصرية، لمسة شخصية، وجمال تشعرين به كما ترينه.", galleryKicker: "لمحة من عالمنا", galleryTitle: "أجواء THALASSA", visit: "زوري الاستوديو", shopKicker: "اختيارات الجمال", shopTitle: "من متجرنا", shopText: "مجموعة مختارة من أساسيات العناية اليومية، لتضيف لمسة متوسطية مشرقة إلى روتينك.", quickView: "اكتشفي التفاصيل", productCategory: "اختيارات THALASSA", productAction: "استفسري عن المنتج", testimonialsKicker: "قالوا عنا", testimonialsTitle: <>الجمال <em>تجربة شخصية.</em></>, bookingKicker: "وقتكِ، بأجمل تفاصيله", bookingTitle: <>امنحي نفسكِ<br/>قليلاً من <em>الوقت.</em></>, bookingText: "سواء كنتِ ترغبين بإطلالة جديدة أو لحظة للاسترخاء، يسعدنا استقبالُكِ في THALASSA.", bookingButton: "اطلبي موعداً", footerText: "جمال بروح يونانية. وجهة عصرية تستلهم سحر بحر إيجه والبحر المتوسط.", exploreFooter: "اكتشفي", visitFooter: "زورينا", follow: "تابعينا", address: "عنوان الاستوديو يُعلن قريباً", hours: "بموعد مسبق", rights: "جميع الحقوق محفوظة", close: "إغلاق", send: "إرسال الاستفسار", serviceNote: "أخبرينا بما ترغبين به، وسنساعدكِ في اختيار جلسة العناية المناسبة.", email: "البريد الإلكتروني", name: "اسمكِ", message: "كيف يمكننا مساعدتكِ؟", formHint: "سيفتح تطبيق البريد لديكِ مع تجهيز رسالة الاستفسار للإرسال.", langLabel: "English", made: "من وحي بحر إيجه · تأسس عام 2024"
  }
} as const;

const serviceSlugs = ["hair", "nails", "makeup", "skin"];
const serviceImages = [
  "/images/services/hair-styling.webp",
  "https://professionalnailsca.com/img/manicure.jpg",
  "https://static.wixstatic.com/media/3eca91_304d4ca09b5b4253ab165b55bd769b29~mv2.jpg/v1/fill/w_2048%2Ch_2048%2Cal_c%2Cq_90%2Cenc_auto/3eca91_304d4ca09b5b4253ab165b55bd769b29~mv2.jpg",
  "https://cdn.readysetglow.io/images/services/hydrating-facial/hero.jpg",
];
const products = [
  { name: "Aegean Glow Face Oil", ar: "زيت إشراقة بحر إيجه", desc: "Nourishing botanical blend", arDesc: "مزيج نباتي مغذٍ للعناية اليومية", price: "€38", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=800&q=85", tag: "Bestseller" },
  { name: "Olive Silk Hand Cream", ar: "كريم اليدين بزيت الزيتون", desc: "Daily comfort & hydration", arDesc: "ترطيب وراحة لليدين كل يوم", price: "€22", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=800&q=85", tag: "" },
  { name: "Santorini Hair Mist", ar: "رذاذ شعر سانتوريني", desc: "Light, luminous finishing mist", arDesc: "رذاذ خفيف بلمسة نهائية مشرقة", price: "€32", image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=800&q=85", tag: "" },
];
const reviews = [
  ["“A beautiful space, thoughtful service and the most relaxing appointment. I left feeling completely renewed.”", "ELENA M. · CLIENT", ""],
  ["“Every detail feels considered. The team understood exactly what I wanted, and the result felt completely like me.”", "MARIA K. · CLIENT", ""],
  ["“مكان جميل وخدمة راقية واهتمام بأدق التفاصيل. كانت تجربة مريحة وسأكررها بالتأكيد.”", "سارة · عميلة", ""],
];

export default function Home() {
  const [lang, setLang] = useState<Lang>("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const [split, setSplit] = useState(50);
  const [review, setReview] = useState(0);
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const t = copy[lang];
  const isAr = lang === "ar";
  const navIds = ["home", "services", "about", "gallery", "shop", "contact"];

  useEffect(() => {
    try { const saved = localStorage.getItem("thalassa-lang"); if (saved === "ar" || saved === "en") setLang(saved); } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem("thalassa-lang", lang); } catch {}
  }, [lang]);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isAr ? "rtl" : "ltr";
  }, [lang, isAr]);
  useEffect(() => {
    const nodes = document.querySelectorAll(".reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [lang]);
  useEffect(() => {
    const updateScrollState = () => setScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setSelected(null); setMenuOpen(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  // Reviews progress gently on their own; dots remain available for direct selection.
  useEffect(() => {
    const timer = window.setInterval(() => setReview((current) => (current + 1) % reviews.length), 6500);
    return () => window.clearInterval(timer);
  }, []);
  const emailLink = (subject: string) => `mailto:hello@thalassa.studio?subject=${encodeURIComponent(subject)}`;

  return <div className={`site-shell ${isAr ? "is-ar" : ""}`}>
    <div className="topline" />
    <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
      <a className="logo" href="#home">THALASSA<span>BEAUTY STUDIO</span></a>
      <nav id="primary-navigation" className={`nav-links ${menuOpen ? "open" : ""}`} aria-label={isAr ? "التنقل الرئيسي" : "Main navigation"}>{t.nav.map((label, i) => <a key={navIds[i]} href={["/","/services","/about","/gallery","/shop","/contact"][i]} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav>
      <div className="nav-actions"><button className="language-switch" onClick={() => setLang(isAr ? "en" : "ar")} aria-label="Switch language">{t.langLabel}</button><a className="language-switch account-action" href="/account" aria-label="My account">♙</a><a className="language-switch cart-action" href="/cart" aria-label="Shopping bag">♧</a><a className="nav-book" href="/booking">{t.book}<span className="arrow-icon">↗</span></a></div>
      <button className={`menu-toggle ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? (isAr ? "إغلاق القائمة" : "Close navigation") : (isAr ? "فتح القائمة" : "Open navigation")} aria-expanded={menuOpen} aria-controls="primary-navigation"><span/><span/><span/></button>
    </header>

    <main>
      <section className="hero" id="home"><div className="hero-image hero-image-custom"/><div className="hero-grain"/><div className="hero-atmosphere" aria-hidden="true"><span/><span/><span/></div><div className="hero-content"><div className="eyebrow light"><i/> {t.heroKicker}</div><h1>{t.heroTitle}</h1><p>{t.heroText}</p><div className="hero-actions"><a className="button button-ivory" href="#services">{t.explore}<span className="arrow-icon">↗</span></a><a className="under-link light" href="#about">{t.discover}</a></div></div><div className="hero-arch" aria-hidden="true"><div/></div><div className="hero-caption">{t.made}</div><div className="scroll-cue"><span/> {isAr ? "مرّري لاكتشاف المزيد" : "SCROLL TO EXPLORE"}</div><div className="sun-orb" aria-hidden="true"/><div className="hero-side-note">THALASSA · BEAUTY STUDIO</div></section>

      <section className="intro section-pad"><div className="intro-copy reveal"><div className="eyebrow"><i/> {t.introKicker}</div><h2>{t.introTitle}</h2><p>{t.introText}</p><a className="under-link" href="#about">{t.philosophy} <span className="arrow-icon">↗</span></a></div><div className="intro-visual reveal"><img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85" alt="Warm minimalist Mediterranean interior"/><span className="image-note">NATURAL LIGHT · QUIET MOMENTS</span><div className="image-stamp">A<br/>SENSE<br/>OF CALM</div></div></section>

      <section className="services section-pad" id="services"><div className="section-heading reveal"><div><div className="eyebrow"><i/> {t.servicesKicker}</div><h2>{t.servicesTitle}</h2></div><p>{t.servicesText}</p></div><div className="service-grid">{serviceImages.map((image, i) => <a className="service-card reveal" key={serviceSlugs[i]} href={`/service/${serviceSlugs[i]}`}><img src={image} alt={t.serviceNames[i]}/><div className="service-shade"/><div className="service-content"><span>0{i + 1} · {t.serviceSubs[i]}</span><h3>{t.serviceNames[i]}</h3><p>{t.serviceDescs[i]}</p><span className="circle-arrow" aria-hidden="true">↗</span></div><div className="card-outline"/></a>)}</div></section>

      <section className="before-after section-pad"><div className="center-heading reveal"><div className="eyebrow"><i/> THE THALASSA TOUCH</div><h2>{t.before} <em>&</em> {t.after}</h2><p>{isAr ? "نفس الإطلالة والتكوين — لمسة عناية تصنع الفرق." : "The same portrait and composition — a considered beauty finish makes the difference."}</p></div><div className="comparison reveal" style={{ "--split": `${split}%` } as React.CSSProperties}><img className="comparison-base" src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1500&q=85" alt="After beauty styling"/><div className="comparison-overlay"><img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1500&q=85" alt="Before beauty styling"/></div><span className="compare-label before-label">{t.before}</span><span className="compare-label after-label">{t.after}</span><div className="compare-rule"><b>↔</b></div><input aria-label="Move before and after comparison" type="range" min="0" max="100" value={split} onChange={(e) => setSplit(Number(e.target.value))}/></div><p className="comparison-caption">{t.compare}</p></section>

      <section className="about section-pad" id="about"><div className="about-image reveal"><img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=85" alt="Sculptural Mediterranean spa interior"/><span className="about-image-caption">A PLACE TO EXHALE</span></div><div className="about-copy reveal"><div className="eyebrow"><i/> {t.aboutKicker}</div><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><p>{t.aboutText2}</p><a className="button button-blue" href="#contact">{t.book}<span className="arrow-icon">↗</span></a></div></section>

      <section className="gallery section-pad" id="gallery"><div className="section-heading reveal"><div><div className="eyebrow"><i/> {t.galleryKicker}</div><h2>{t.galleryTitle}</h2></div><a className="under-link" href="#contact">{t.visit} <span className="arrow-icon">↗</span></a></div><div className="gallery-grid reveal"><figure className="gallery-tall"><img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1100&q=85" alt="Minimal sunlit interior"/><figcaption>01 / QUIET FORMS</figcaption></figure><figure><img src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=85" alt="Natural beauty editorial"/><figcaption>02 / NATURAL BEAUTY</figcaption></figure><figure><img src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=85" alt="Beauty studio details"/><figcaption>03 / THE DETAILS</figcaption></figure><figure className="gallery-wide"><img src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1400&q=85" alt="Warm stone and neutral interior"/><figcaption>04 / MEDITERRANEAN STILLNESS</figcaption></figure></div></section>

      <section className="shop section-pad" id="shop"><div className="section-heading reveal"><div><div className="eyebrow"><i/> {t.shopKicker}</div><h2>{t.shopTitle}</h2></div><p>{t.shopText}</p></div><div className="product-grid">{products.map((product) => <button className="product-card reveal" key={product.name} onClick={() => setSelected(product)}><div className="product-photo">{product.tag && <span className="product-tag">{product.tag}</span>}<img src={product.image} alt={isAr ? product.ar : product.name}/><span className="quick-view">{t.quickView} ↗</span></div><span className="product-category">{t.productCategory}</span><h3>{isAr ? product.ar : product.name}</h3><p>{isAr ? product.arDesc : product.desc}</p><strong>{product.price}</strong></button>)}</div></section>

      <section className="testimonials section-pad"><div className="eyebrow light"><i/> {t.testimonialsKicker}</div><h2>{t.testimonialsTitle}</h2><blockquote key={review}>{isAr && review < 2 ? ["مساحة جميلة وخدمة مدروسة وجلسة مريحة للغاية. غادرت وأنا أشعر بتجدد حقيقي.", "كل تفصيل محسوب بعناية. فهم الفريق تماماً ما أريده، وكانت النتيجة تشبهني تماماً."][review] : reviews[review][0]}</blockquote><div className="review-author">{isAr && review < 2 ? ["إيلينا م. · عميلة", "ماريا ك. · عميلة"][review] : reviews[review][1]}</div><div className="review-controls">{reviews.map((_, i) => <button key={i} className={review === i ? "active" : ""} onClick={() => setReview(i)} aria-label={`Show review ${i + 1}`}/>)}</div><span className="quote-mark">“</span></section>

      <section className="booking" id="contact"><div className="booking-image"/><div className="booking-content reveal"><div className="eyebrow light"><i/> {t.bookingKicker}</div><h2>{t.bookingTitle}</h2><p>{t.bookingText}</p><a className="button button-ivory" href={emailLink(isAr ? "طلب حجز موعد - THALASSA" : "Appointment request - THALASSA")}>{t.bookingButton}<span className="arrow-icon">↗</span></a></div><div className="booking-ring" aria-hidden="true"/></section>
    </main>

    <footer className="footer"><div className="footer-main"><div className="footer-brand"><a className="logo logo-light" href="#home">THALASSA<span>BEAUTY STUDIO</span></a><p>{t.footerText}</p></div><div className="footer-col"><b>{t.exploreFooter}</b><a href="#services">{t.nav[1]}</a><a href="#about">{t.nav[2]}</a><a href="#gallery">{t.nav[3]}</a><a href="#shop">{t.nav[4]}</a></div><div className="footer-col"><b>{t.visitFooter}</b><p>{t.address}</p><a href="mailto:hello@thalassa.studio">hello@thalassa.studio</a><p>{t.hours}</p></div><div className="footer-col"><b>{t.follow}</b><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.pinterest.com/" target="_blank" rel="noreferrer">Pinterest ↗</a></div></div><div className="footer-bottom"><span>© 2026 THALASSA BEAUTY STUDIO. {t.rights}.</span><span>BEAUTY, WITH A GREEK SOUL.</span></div></footer>

    {selected && <div className="modal-backdrop" role="presentation" onClick={() => setSelected(null)}><div className="product-modal" role="dialog" aria-modal="true" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label={t.close}>×</button><img src={selected.image} alt={isAr ? selected.ar : selected.name}/><div className="modal-copy"><div className="eyebrow"><i/> THE THALASSA BOUTIQUE</div><h3>{isAr ? selected.ar : selected.name}</h3><p>{isAr ? selected.arDesc : selected.desc} — {isAr ? "اختيار مدروس لطقوس جمالك اليومية." : "thoughtfully selected for your everyday beauty ritual."}</p><strong>{selected.price}</strong><a className="button button-blue" href={emailLink(`${isAr ? "استفسار عن المنتج: " : "Product enquiry: "}${isAr ? selected.ar : selected.name}`)}>{t.productAction} ↗</a></div></div></div>}
  </div>;
}
