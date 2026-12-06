import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap, FaStar, FaTelegramPlane } from "react-icons/fa";
import { FiChevronDown, FiChevronLeft, FiChevronRight, FiArrowUpRight, FiX } from "react-icons/fi";
import { TEACHERS, FILTERS } from "../../data/teachers";
import { useLang } from "../../i18n/useLang";
import Reveal from "../shared/Reveal";
import "../shared/shared.css";
import "./Teachers.css";

// src/assets/teachers/ ichidagi hamma rasmlarni avtomatik yuklaydi
const photos = import.meta.glob("../../assets/teachers/*.jpg", { eager: true, import: "default" });
const photoOf = (slug) => photos[`../../assets/teachers/${slug}.jpg`];

// Yo‘nalish belgisi faqat tablarda; kartalar bitta brend rangida (ko‘k + to‘q sariq)
const SUBJECT = {
  en: { icon: "💬", c1: "#3b3f99", c2: "#5a6be0" },
  ar: { icon: "🕌", c1: "#3b3f99", c2: "#5a6be0" },
  it: { icon: "💻", c1: "#3b3f99", c2: "#5a6be0" },
  ment: { icon: "🧠", c1: "#3b3f99", c2: "#5a6be0" },
  mat: { icon: "📐", c1: "#3b3f99", c2: "#5a6be0" },
  ru: { icon: "📖", c1: "#3b3f99", c2: "#5a6be0" },
  kid: { icon: "🧸", c1: "#3b3f99", c2: "#5a6be0" },
};
const colorVars = (code) => ({ "--c1": SUBJECT[code].c1, "--c2": SUBJECT[code].c2 });

// Dastlab 4 tadan 2 qator (8 ta) ko‘rinadi, qolganlari tugma bosilganda chiqadi
const INITIAL_COUNT = 8;

const Teachers = () => {
  const { t } = useLang();
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [openIdx, setOpenIdx] = useState(null); // profil oynasi (team ichidagi indeks)

  const director = TEACHERS.find((x) => x.director);
  const everyone = TEACHERS; // direktor ham oddiy ustoz sifatida ro‘yxatda (Hammasi + Ingliz tili)
  const team = useMemo(() => everyone.filter((x) => filter === "all" || x.s === filter), [everyone, filter]);
  const visible = expanded ? team : team.slice(0, INITIAL_COUNT);
  const countOf = (code) => (code === "all" ? everyone.length : everyone.filter((x) => x.s === code).length);
  const edu = (x) => (x.raw ? x.edu : t(x.edu));
  const current = openIdx !== null ? team[openIdx] : null;

  const step = (d) => setOpenIdx((i) => (i === null ? i : (i + d + team.length) % team.length));
  const goContact = () => {
    setOpenIdx(null);
    setTimeout(() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }), 150);
  };

  // Esc / strelkalar / orqa fon skrolini to‘xtatish
  useEffect(() => {
    if (openIdx === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpenIdx(null);
      if (e.key === "ArrowRight") setOpenIdx((i) => (i + 1) % team.length);
      if (e.key === "ArrowLeft") setOpenIdx((i) => (i - 1 + team.length) % team.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openIdx, team.length]);

  return (
    <section className="tch2" id="teachers">
      <div className="tch2-mesh" aria-hidden="true"><i /><i /><i /></div>

      <div className="container">
        <Reveal className="tch2-head">
          <div className="sx-badge">{t("tch.badge")}</div>
          <h2>{t("tch.h1")} <span>{t("tch.h2")}</span></h2>
          <p>{t("tch.p")}</p>
          <div className="tch2-facts">
            <span><b>25+</b> {t("hero.s3")}</span>
            <span><b>7</b> {t("hero.s2")}</span>
            <span><b>IELTS 8+</b> {t("tch.director")}</span>
          </div>
        </Reveal>

        {/* DIREKTOR */}
        {director && (
          <Reveal className="tch2-director">
            <div className="tch2-dir-art">
              <div className="tch2-dir-ring">
                <img src={photoOf(director.photo)} alt={director.name} />
              </div>
              <span className="tch2-dir-badge"><FaStar /> {t("tch.director")}</span>
            </div>
            <div className="tch2-dir-info">
              <span className="tch2-pill">{t(`f.${director.s}`)}</span>
              <h3>{director.name}</h3>
              <p className="tch2-dir-edu"><FaGraduationCap /> {t("edu.ielts")}</p>
              <a href="#contact" className="tch2-dir-cta">{t("nav.enroll")} <FiArrowUpRight /></a>
            </div>
          </Reveal>
        )}

        {/* YO‘NALISHLAR */}
        <Reveal className="tch2-tabs" delay={0.1}>
          {FILTERS.map((code) => (
            <button
              key={code}
              type="button"
              className={`tch2-tab ${filter === code ? "on" : ""}`}
              onClick={() => { setFilter(code); setExpanded(false); }}
            >
              {code !== "all" && <i>{SUBJECT[code].icon}</i>}
              {t(`f.${code}`)}
              <em>{countOf(code)}</em>
            </button>
          ))}
        </Reveal>

        {/* USTOZLAR */}
        <div className="tch2-grid">
          <AnimatePresence mode="popLayout">
            {visible.map((x, i) => (
              <motion.button
                type="button"
                key={x.photo}
                layout
                className="tch2-card"
                style={colorVars(x.s)}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35, delay: Math.min(i, 7) * 0.04 }}
                whileHover={{ y: -8 }}
                onClick={() => setOpenIdx(team.indexOf(x))}
                aria-label={x.name}
              >
                <span className="tch2-cover">{x.director && <b className="tch2-dirtag"><FaStar /> {t("tch.director")}</b>}</span>
                <span className="tch2-avatar"><img src={photoOf(x.photo)} alt="" loading="lazy" /></span>
                <span className="tch2-name">{x.name}</span>
                <span className="tch2-pill">{t(`f.${x.s}`)}</span>
                <span className="tch2-edu"><FaGraduationCap /> <span>{edu(x)}</span></span>
                <span className="tch2-more">{t("tch.more")} <FiArrowUpRight /></span>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        {team.length > INITIAL_COUNT && (
          <div className="tch2-showall">
            <button type="button" className={`sx-btn ${expanded ? "" : "accent"}`} onClick={() => setExpanded((v) => !v)}>
              {expanded ? t("tch.less") : t("tch.all")}
              <FiChevronDown className={`tch2-chev ${expanded ? "up" : ""}`} />
            </button>
          </div>
        )}
      </div>

      {/* PROFIL OYNASI */}
      <AnimatePresence>
        {current && (
          <motion.div className="tch2-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpenIdx(null)}>
            <motion.div
              key={current.photo}
              className="tch2-sheet"
              style={colorVars(current.s)}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={current.name}
            >
              <div className="tch2-sheet-art">
                <div className="tch2-sheet-photo"><img src={photoOf(current.photo)} alt={current.name} /></div>
              </div>
              <div className="tch2-sheet-body">
                <button type="button" className="tch2-x" onClick={() => setOpenIdx(null)} aria-label={t("br.close")}><FiX /></button>
                <span className="tch2-pill">{t(`f.${current.s}`)}</span>
                <h3>{current.name}</h3>

                <dl>
                  <div><dt>{t("tch.prog")}</dt><dd>{t(`f.${current.s}`)}</dd></div>
                  <div><dt>{t("tch.edu")}</dt><dd>{edu(current)}</dd></div>
                </dl>

                <div className="tch2-sheet-actions">
                  <button type="button" className="sx-btn" onClick={goContact}>{t("nav.enroll")} →</button>
                  <a className="tch2-tg" href="https://t.me/intellectLc_admin" target="_blank" rel="noopener noreferrer"><FaTelegramPlane /> {t("ft.fab")}</a>
                </div>

                <div className="tch2-nav">
                  <button type="button" onClick={() => step(-1)} aria-label={t("tch.prev")}><FiChevronLeft /></button>
                  <span>{openIdx + 1} / {team.length}</span>
                  <button type="button" onClick={() => step(1)} aria-label={t("tch.next")}><FiChevronRight /></button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Teachers;