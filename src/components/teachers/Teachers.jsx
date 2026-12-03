import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaGraduationCap, FaStar } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import { TEACHERS, FILTERS } from "../../data/teachers";
import { useLang } from "../../i18n/useLang";
import Reveal from "../shared/Reveal";
import "../shared/shared.css";
import "./Teachers.css";

// src/assets/teachers/ ichidagi hamma rasmlarni avtomatik yuklaydi
const photos = import.meta.glob("../../assets/teachers/*.jpg", { eager: true, import: "default" });
const photoOf = (slug) => photos[`../../assets/teachers/${slug}.jpg`];

// Dastlab 4 tadan 2 qator (8 ta) ko‘rinadi, qolganlari tugma bosilganda chiqadi
const INITIAL_COUNT = 8;

const Teachers = () => {
  const { t } = useLang();
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(false);

  const director = TEACHERS.find((x) => x.director);
  const team = useMemo(
    () => TEACHERS.filter((x) => !x.director && (filter === "all" || x.s === filter)),
    [filter]
  );
  const visible = expanded ? team : team.slice(0, INITIAL_COUNT);
  const edu = (x) => (x.raw ? x.edu : t(x.edu));

  return (
    <section className="sx soft tch" id="teachers">
      <div className="tch-bg" aria-hidden="true"><i /><i /></div>
      <div className="container">
        <Reveal className="sx-head">
          <div className="sx-badge">{t("tch.badge")}</div>
          <h2>{t("tch.h1")} <span>{t("tch.h2")}</span></h2>
          <p>{t("tch.p")}</p>
        </Reveal>

        {/* DIREKTOR — katta karta */}
        {director && (
          <Reveal className="tch-director">
            <div className="tch-dir-photo">
              <img src={photoOf(director.photo)} alt={director.name} />
              <span className="tch-dir-badge"><FaStar /> {t("tch.director")}</span>
            </div>
            <div className="tch-dir-info">
              <span className="tch-tag">{t(`f.${director.s}`)}</span>
              <h3>{director.name}</h3>
              <div className="tch-dir-chips">
                <span><FaGraduationCap /> {t("edu.ielts")}</span>
              </div>
              <p>Intellect Academy</p>
            </div>
          </Reveal>
        )}

        <Reveal className="tch-filters" delay={0.1}>
          {FILTERS.map((code) => (
            <button key={code} type="button" className={`tch-chip ${filter === code ? "on" : ""}`} onClick={() => { setFilter(code); setExpanded(false); }}>
              {t(`f.${code}`)}
            </button>
          ))}
        </Reveal>

        <motion.div className="tch-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((x) => (
              <motion.article
                key={x.photo}
                layout
                className="tch-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -10 }}
              >
                <div className="tch-top" />
                <div className="tch-avatar"><img src={photoOf(x.photo)} alt={x.name} loading="lazy" /></div>
                <div className="tch-body">
                  <h3>{x.name}</h3>
                  <span className="tch-tag">{t(`f.${x.s}`)}</span>
                  <p><FaGraduationCap /> <span>{edu(x)}</span></p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {team.length > INITIAL_COUNT && (
          <div className="tch-more">
            <button type="button" className={`sx-btn ${expanded ? "" : "accent"}`} onClick={() => setExpanded((v) => !v)}>
              {expanded ? t("tch.less") : t("tch.all")}
              <FiChevronDown className={`tch-more-ic ${expanded ? "up" : ""}`} />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Teachers;