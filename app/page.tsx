const categories = [
  { title: "موهيتو", subtitle: "انتعاش فوري" },
  { title: "عصائر", subtitle: "ألوان الطبيعة" },
  { title: "مكسيمام باور", subtitle: "طاقة بلا حدود" },
  { title: "برجر", subtitle: "لهواة العص juicy" },
  { title: "زنجر", subtitle: "قرمشة مثالية" },
  { title: "بروست", subtitle: "تكسر الجوع" },
  { title: "شاورما", subtitle: "نكهة شرقية" },
  { title: "الحلويات", subtitle: "لحظات حلوة" }
];

const popularItems = [
  {
    title: "موهيتو منعش",
    tag: "بارد",
    description: "انتعاش الصيف في كوب! مزيج الصودا الفوارة مع النعناع والليمون ونكهتك المفضلة."
  },
  {
    title: "برجر دابل تشيز",
    tag: "الأكثر طلباً",
    description: "لحم مشوي على اللهب مع جبن تذوب، صوص خاص وخس مقرمش."
  },
  {
    title: "شاورما عربي",
    tag: "من المطبخ",
    description: "شاورما دجاج متبلة، خبز عربي، صوصات حارة وباردة في طبق واحد."
  }
];

const flavors = ["فراولة", "توت أزرق", "بلاك بيري", "رمان", "بطيخ", "تفاح أخضر", "هاواي"];

const contactInfo = [
  { label: "العنوان", value: "صنعاء - شملان - يمين دوار دار الحجر - سوق السودة", icon: "📍" },
  { label: "الهاتف", value: "782015207", icon: "📞" },
  { label: "الدوام", value: "10:00 ص - 01:00 ص", icon: "🕒" }
];

export default function Home() {
  return (
    <main>
      <section style={{ padding: "32px clamp(24px, 4vw, 60px)" }}>
        <div className="hero">
          <div className="accent-pill">
            <span className="icon-circle">✨</span>
            من كل طعم لقمة
          </div>
          <div className="split-layout">
            <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                <h1 className="hero-title">
                  حلو ومالح <span className="gradient-text">نكهات ترقص</span> على لسانك
                </h1>
                <p className="hero-description">
                  وجهتك الأولى للموهيتو والعصائر والبرجر والشاورما. اكتشف توليفات مبتكرة تعبّر عن
                  شغفنا بالطعم والمزاج.
                </p>
              </div>
              <div className="search-bar glass-card">
                <input
                  className="search-input"
                  placeholder="ابحث عن وجبتك المفضلة..."
                  type="search"
                  aria-label="ابحث عن وجبتك المفضلة"
                />
                <button className="search-button" type="button">
                  بحث
                </button>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
                <span className="badge">
                  <span className="icon-circle">🔥</span>
                  الأكثر طلباً
                </span>
                <span className="badge" style={{ color: "var(--primary)" }}>
                  <span className="icon-circle">🧊</span>
                  موهيتو اليوم
                </span>
              </div>
            </div>
            <div className="hero-art glass-card">
              <div className="hero-drink">
                <h2 className="drink-title">موهيتو منعش</h2>
                <p className="drink-subtitle">
                  انتعاش الصيف في كوب! مزيج الصودا الفوارة مع النعناع والليمون ونكهتك المفضلة.
                </p>
                <div className="price-tag">
                  <span>600</span>
                  <span className="price-currency">ر.ي</span>
                </div>
              </div>
              <div className="flavor-grid">
                <h3 style={{ margin: "0 0 6px", fontSize: "20px", fontWeight: 700 }}>اختر النكهة:</h3>
                {flavors.map((flavor) => (
                  <div key={flavor} className="flavor-option">
                    <span>{flavor}</span>
                    <span className="flavor-bullet" aria-hidden="true" />
                  </div>
                ))}
              </div>
              <button className="button-primary" type="button">
                إضافة للطلب
              </button>
            </div>
          </div>
        </div>

        <section style={{ marginTop: "20px" }}>
          <h2 className="section-title">حلو ومالح</h2>
          <p className="special-tagline">من كل طعم لقمة</p>
        </section>

        <section style={{ marginTop: "36px" }}>
          <div className="grid grid-responsive">
            {categories.map((category) => (
              <article key={category.title} className="category-card">
                <h3 className="category-title">{category.title}</h3>
                <p className="category-subtitle">{category.subtitle}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="specials">
          <div className="promo-banner glass-card">
            <strong>ابحث عن وجبتك المفضلة وتلذذ بإحساس الموهيتو البارد</strong>
            <span className="icon-circle" aria-hidden="true">
              🍹
            </span>
          </div>
          <div className="popular-grid">
            {popularItems.map((item) => (
              <article key={item.title} className="popular-card">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3>{item.title}</h3>
                  <span className="badge">{item.tag}</span>
                </div>
                <p className="text-secondary" style={{ margin: 0 }}>
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <footer className="glass-card" style={{ marginTop: "64px", padding: "30px" }}>
          <h2 className="section-title" style={{ fontSize: "26px" }}>
            تواصل معنا
          </h2>
          <div className="footer">
            {contactInfo.map((item) => (
              <div key={item.label} className="contact-item">
                <span className="icon-circle" aria-hidden="true">
                  {item.icon}
                </span>
                <span>
                  <strong>{item.label}:</strong> {item.value}
                </span>
              </div>
            ))}
          </div>
        </footer>
      </section>
    </main>
  );
}
