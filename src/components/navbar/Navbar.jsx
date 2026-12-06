import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiPhone, FiGlobe, FiChevronDown, FiCheck } from "react-icons/fi";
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

// Til tanlash: kompyuterda chiroyli ochiladigan menyu, telefon menyusida 3 ta tugma
const LANGS = [
  { code: "uz", short: "UZ", name: "O‘zbekcha" },
  { code: "ru", short: "RU", name: "Русский" },
  { code: "en", short: "EN", name: "English" },
];

const LangSelect = ({ variant = "dropdown" }) => {
  const { lang, setLang, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = LANGS.find((l) => l.code === lang) || LANGS[0];

  // Tashqariga bosilsa yoki Esc bosilsa yopiladi
  useEffect(() => {
    if (!open) return;
    const onDown = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (variant === "segmented") {
    return (
      <div className="lang-seg" role="group" aria-label={t("nav.lang")}>
        {LANGS.map((l) => (
          <button key={l.code} type="button" className={l.code === lang ? "on" : ""} onClick={() => setLang(l.code)}>
            <b>{l.short}</b>
            <span>{l.name}</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="lang-dd" ref={ref}>
      <button
        type="button"
        className={`lang-btn ${open ? "open" : ""}`}
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={t("nav.lang")}
      >
        <FiGlobe aria-hidden="true" />
        <b>{current.short}</b>
        <span>{current.name}</span>
        <FiChevronDown className="lang-chev" aria-hidden="true" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="lang-menu"
            role="listbox"
            initial={{ opacity: 0, y: -8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.96 }}
            transition={{ duration: 0.18 }}
          >
            {LANGS.map((l) => (
              <li key={l.code} role="option" aria-selected={l.code === lang}>
                <button
                  type="button"
                  className={l.code === lang ? "on" : ""}
                  onClick={() => {
                    setLang(l.code);
                    setOpen(false);
                  }}
                >
                  <i>{l.short}</i>
                  <span>{l.name}</span>
                  {l.code === lang && <FiCheck aria-hidden="true" />}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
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
            <LangSelect variant="segmented" />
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