import { useMemo, useState } from "react";
import { timelineEvents } from "./data/timeline";
import { mediaKit } from "./data/mediaKit";
import { resources, sourceList } from "./data/resources";

const filters = [
  { id: "all", label: "All", arLabel: "الكل" },
  { id: "early-life", label: "Early Life", arLabel: "البدايات" },
  { id: "human-side", label: "Human Side", arLabel: "مروان الإنسان" },
  { id: "political-life", label: "Political Life", arLabel: "الحياة السياسية" },
  { id: "prison", label: "Prison", arLabel: "السجن" },
  { id: "trial", label: "Trial", arLabel: "المحاكمة" },
  { id: "prison-conditions", label: "Prison Conditions", arLabel: "ظروف الأسر" },
  { id: "assault-reports", label: "Assault Reports", arLabel: "تقارير الاعتداءات" },
  { id: "campaign", label: "Campaign", arLabel: "الحملة الدولية" },
  { id: "current", label: "Current", arLabel: "الوضع الحالي" }
];

function App() {
  const [language, setLanguage] = useState("ar");
  const [activeFilter, setActiveFilter] = useState("all");

  const isArabic = language === "ar";

  const filteredEvents = useMemo(() => {
    if (activeFilter === "all") return timelineEvents;
    return timelineEvents.filter((event) => event.category === activeFilter);
  }, [activeFilter]);

  return (
    <main className={isArabic ? "app rtl" : "app"}>
      <Navbar isArabic={isArabic} language={language} setLanguage={setLanguage} />
      <Hero isArabic={isArabic} />
      <Disclaimer isArabic={isArabic} />
      <Timeline
        isArabic={isArabic}
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        filteredEvents={filteredEvents}
      />
      <About isArabic={isArabic} />
      <MediaKit isArabic={isArabic} />
      <Resources isArabic={isArabic} />
      <Sources isArabic={isArabic} />
      <Contact isArabic={isArabic} />
      <Footer isArabic={isArabic} />
    </main>
  );
}

function Navbar({ isArabic, language, setLanguage }) {
  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        <span>Free Marwan</span>
        <small>{isArabic ? "Digital Archive" : "Digital Archive"}</small>
      </a>

      <div className="nav-links">
        <a href="#timeline">{isArabic ? "الخط الزمني" : "Timeline"}</a>
        <a href="#about">{isArabic ? "عن مروان" : "About"}</a>
        <a href="#media-kit">{isArabic ? "Media Kit" : "Media Kit"}</a>
        <a href="#sources">{isArabic ? "المصادر" : "Sources"}</a>
      </div>

      <div className="language-switch">
        <button
          className={language === "ar" ? "active" : ""}
          onClick={() => setLanguage("ar")}
        >
          عربي
        </button>
        <button
          className={language === "en" ? "active" : ""}
          onClick={() => setLanguage("en")}
        >
          EN
        </button>
      </div>
    </nav>
  );
}

function Hero({ isArabic }) {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="section-tag">
          {isArabic ? "الأرشيف الرقمي لقضية مروان البرغوثي" : "Free Marwan Digital Archive"}
        </p>

        <h1>
          {isArabic
            ? "مروان البرغوثي: خط زمني لقضية لم تنتهِ"
            : "Marwan Barghouti: A Timeline of an Unfinished Case"}
        </h1>

        <p className="hero-text">
          {isArabic
            ? "من قرية كوبر قرب رام الله، إلى موقعه كأحد أبرز القيادات الفلسطينية، ثم إلى أكثر من عقدين داخل السجون الإسرائيلية، يوثّق هذا الأرشيف أبرز المحطات في حياة مروان البرغوثي وقضيته."
            : "From Kobar near Ramallah to becoming one of the most prominent Palestinian political figures, and then to more than two decades inside Israeli prisons, this archive documents the key moments in Marwan Barghouti’s life and case."}
        </p>

        <div className="hero-buttons">
          <a href="#timeline" className="primary-btn">
            {isArabic ? "استكشف الخط الزمني" : "Explore Timeline"}
          </a>
          <a href="#media-kit" className="secondary-btn">
            {isArabic ? "Media Kit" : "Media Kit"}
          </a>
        </div>
      </div>

      <div className="hero-card">
  <div className="hero-image-wrap">
    <img
      src="/Marwan-AlBarghouthi.png"
      alt="Marwan Barghouti"
      className="hero-image"
    />
  </div>

  <div className="hero-card-content">
    <span className="card-year">1959 — Now</span>
    <h3>
      {isArabic ? "توثيق. ذاكرة. مصادر." : "Documentation. Memory. Sources."}
    </h3>
    <p>
      {isArabic
        ? "صفحة واحدة تجمع التاريخ، المحطات السياسية، سنوات الاعتقال، وتقارير ظروف السجن والاعتداءات بحسب المصادر العامة."
        : "One page bringing together history, political milestones, imprisonment years, and prison-condition reports based on public sources."}
    </p>
  </div>
</div>
    </section>
  );
}

function Disclaimer({ isArabic }) {
  return (
    <section className="disclaimer">
      <strong>{isArabic ? "تنويه مهم:" : "Important disclaimer:"}</strong>{" "}
      {isArabic
        ? "هذا أرشيف رقمي مستقل يهدف إلى توثيق المعلومات العامة المتاحة حول قضية مروان البرغوثي. لا يمثل هذا الموقع مروان البرغوثي أو عائلته أو الحملة الرسمية إلا في حال الحصول على موافقة رسمية لاحقًا."
        : "This is an independent digital archive created to document publicly available information about Marwan Barghouti’s case. It does not represent Marwan Barghouti, his family, or the official campaign unless formally approved later."}
    </section>
  );
}

function Timeline({ isArabic, activeFilter, setActiveFilter, filteredEvents }) {
  return (
    <section id="timeline" className="timeline-section">
      <div className="section-header">
        <p className="section-tag">{isArabic ? "الخط الزمني" : "Timeline"}</p>
        <h2>
          {isArabic
            ? "تسلسل زمني من الولادة حتى اليوم"
            : "A chronological journey from birth to today"}
        </h2>
      </div>

      <div className="filters">
        {filters.map((filter) => (
          <button
            key={filter.id}
            className={activeFilter === filter.id ? "filter-btn active" : "filter-btn"}
            onClick={() => setActiveFilter(filter.id)}
          >
            {isArabic ? filter.arLabel : filter.label}
          </button>
        ))}
      </div>

      <div className="timeline">
        {filteredEvents.map((event, index) => (
          <article className="timeline-item" key={`${event.year}-${index}`}>
            <div className="timeline-marker">
              <span>{event.year}</span>
            </div>

            <div className="timeline-card">
              <p className="event-date">{event.date}</p>
              <h3>{isArabic ? event.arTitle : event.title}</h3>
              <p>{isArabic ? event.arDescription : event.description}</p>

              <div className="sources">
                <span>{isArabic ? "المصادر:" : "Sources:"}</span>
                {event.sources.map((source, sourceIndex) => (
                  <a
                    key={`${source.name}-${sourceIndex}`}
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {source.name}
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function About({ isArabic }) {
  return (
    <section id="about" className="content-section">
      <div className="section-header">
        <p className="section-tag">{isArabic ? "عن مروان" : "About Marwan"}</p>
        <h2>{isArabic ? "من هو مروان البرغوثي؟" : "Who is Marwan Barghouti?"}</h2>
      </div>

      <div className="two-column">
        <div className="text-card">
          <p>{isArabic ? mediaKit.longBio.ar : mediaKit.longBio.en}</p>
        </div>

        <div className="facts-card">
          {mediaKit.keyFacts.map((fact) => (
            <div className="fact-row" key={fact.label}>
              <span>{isArabic ? fact.arLabel : fact.label}</span>
              <strong>{fact.value}</strong>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MediaKit({ isArabic }) {
  return (
    <section id="media-kit" className="content-section alt">
      <div className="section-header">
        <p className="section-tag">Media Kit</p>
        <h2>{isArabic ? "نصوص جاهزة للصحافة والنشر" : "Ready-to-use media text"}</h2>
      </div>

      <div className="media-grid">
        <div className="text-card">
          <h3>{isArabic ? "نبذة قصيرة" : "Short bio"}</h3>
          <p>{isArabic ? mediaKit.shortBio.ar : mediaKit.shortBio.en}</p>
        </div>

        <div className="text-card">
          <h3>{isArabic ? "نبذة طويلة" : "Long bio"}</h3>
          <p>{isArabic ? mediaKit.longBio.ar : mediaKit.longBio.en}</p>
        </div>
      </div>
    </section>
  );
}

function Resources({ isArabic }) {
  return (
    <section id="resources" className="content-section">
      <div className="section-header">
        <p className="section-tag">{isArabic ? "موارد رقمية" : "Digital Resources"}</p>
        <h2>{isArabic ? "مواد يمكن استخدامها في النشر" : "Reusable campaign materials"}</h2>
      </div>

      <div className="cards-grid">
        {resources.map((resource) => (
          <div className="text-card" key={resource.title}>
            <h3>{isArabic ? resource.arTitle : resource.title}</h3>
            <p>{isArabic ? resource.arText : resource.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Sources({ isArabic }) {
  return (
    <section id="sources" className="content-section alt">
      <div className="section-header">
        <p className="section-tag">{isArabic ? "المصادر" : "Sources"}</p>
        <h2>{isArabic ? "مصادر عامة اعتمد عليها الأرشيف" : "Public sources used by this archive"}</h2>
      </div>

      <div className="cards-grid">
        {sourceList.map((source) => (
          <a
            className="source-card"
            key={source.name}
            href={source.url}
            target="_blank"
            rel="noreferrer"
          >
            <h3>{source.name}</h3>
            <p>{isArabic ? source.arDescription : source.description}</p>
            <span>{isArabic ? "فتح المصدر" : "Open source"}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Contact({ isArabic }) {
  return (
    <section id="contact" className="contact-section">
      <div>
        <p className="section-tag">{isArabic ? "ساهم في التوثيق" : "Contribute"}</p>
        <h2>
          {isArabic
            ? "هل لديك مصدر موثوق أو مادة عامة؟"
            : "Do you have a reliable public source?"}
        </h2>
        <p>
          {isArabic
            ? "يمكن تطوير هذا الأرشيف بإضافة مصادر موثوقة، مواد إعلامية، ترجمات، وتصميمات توعوية."
            : "This archive can be improved with reliable sources, media materials, translations, and awareness designs."}
        </p>
      </div>

      <a href="mailto:mohammadabdelkarim01@gmail.com" className="primary-btn dark">
        {isArabic ? "تواصل معنا" : "Contact us"}
      </a>
    </section>
  );
}

function Footer({ isArabic }) {
  return (
    <footer className="footer">
      <p>
        {isArabic
          ? "Free Marwan Digital Archive — أرشيف مستقل قائم على المصادر العامة."
          : "Free Marwan Digital Archive — An independent archive based on public sources."}
      </p>
    </footer>
  );
}

export default App;