import React, { useState, useEffect } from "react";
import { FiMenu, FiX, FiPhone, FiGlobe } from "react-icons/fi";
import logo from "../../assets/logo.png";
import { useLang } from "../../i18n/useLang";
import "./Navbar.css";

// Menyu ☰ ga yig‘iladigan ekran kengligi. Ruscha matn uzunroq, shuning uchun u erta yig‘iladi.
const COMPACT_BELOW = { uz: 1180, en: 1180, ru: 1340 };

const MENU_ITEMS = [
  { key: "nav.home", link: "#hero" },
  { key: "nav.about", link: "#about" },
  { key: "nav.courses", link: "#courses" },
  { key: "nav.teachers", link: "#teachers" },
  { key: "nav.results", link: "#results" },
  { key: "nav.contact", link: "#contact" },
];

// Til tanlash (uz / ru / en)
const LangSelect = () => {
  const { lang, setLang, t } = useLang();
  return (
    <label className="lang-select">
      <FiGlobe aria-hidden="true" />
      <select value={lang} onChange={(e) => setLang(e.target.value)} aria-label={t("nav.lang")}>
        <option value="uz">UZ · O‘zbekcha</option>
        <option value="ru">RU · Русский</option>
        <option value="en">EN · English</option>
      </select>
    </label>
  );
};

const Navbar = () => {
  const { t, lang } = useLang();
  const limit = COMPACT_BELOW[lang] ?? 1180;
  const [compact, setCompact] = useState(() => window.innerWidth <= limit);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Ekran kengligi va tilga qarab ixcham rejimni yoqadi/o‘chiradi
  useEffect(() => {
    const check = () => {
      const isCompact = window.innerWidth <= limit;
      setCompact(isCompact);
      if (!isCompact) setOpen(false);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [limit]);

  // Qaysi bo‘limda turganingizni menyuda ajratib ko‘rsatadi (scroll-spy)
  useEffect(() => {
    const onScroll = () => {
      let current = MENU_ITEMS[0].link;
      MENU_ITEMS.forEach((item) => {
        const el = document.querySelector(item.link);
        // bo‘lim tepasi ekranning yuqori qismiga yetgan bo‘lsa, u joriy hisoblanadi
        if (el && el.getBoundingClientRect().top <= 220) current = item.link;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Menyu ochilganda orqa fon skroll bo'lmasligi uchun
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  const goContact = () => {
    setOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className={`navbar ${compact ? "compact" : ""} ${scrolled ? "scrolled" : ""} ${open ? "menu-is-open" : ""}`}>
      <div className="container nav-container">
        {/* LOGO AREA */}
        <a href="#hero" className="logo" onClick={() => setOpen(false)}>
          <img src={logo} alt="Intellect Academy" />
          <div className="logo-text">
            <h3>Intellect Academy</h3>
            <p>{t("nav.sub")}</p>
          </div>
        </a>

        {/* NAVIGATION LINKS */}
        <nav className={`nav-menu ${open ? "active" : ""}`}>
          <div className="nav-links-wrapper">
            {MENU_ITEMS.map((item, index) => (
              <a
                key={item.link}
                href={item.link}
                className={`nav-link ${active === item.link ? "is-active" : ""}`}
                style={{ "--i": index }}
                onClick={() => setOpen(false)}
              >
                {t(item.key)}
              </a>
            ))}
          </div>

          {/* MOBILE EXTRA ACTIONS */}
          <div className="mobile-extra">
            <LangSelect />
            <a href="tel:+998334325555" className="phone-link">
              <FiPhone /> +998 33 432 55 55
            </a>
            <button className="primary-btn nav-cta-mobile" type="button" onClick={goContact}>
              {t("nav.enroll")}
            </button>
          </div>
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="nav-actions">
          <LangSelect />
          <a href="tel:+998334325555" className="phone-link">
            <FiPhone aria-hidden="true" />
            <span>+998 33 432 55 55</span>
          </a>
          <button className="primary-btn nav-cta" type="button" onClick={goContact}>
            {t("nav.enrollShort")}
          </button>
        </div>

        {/* BURGER TRIGGER BUTTON */}
        <button className="burger-btn" onClick={() => setOpen(!open)} aria-label={t("nav.menu")} aria-expanded={open}>
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;