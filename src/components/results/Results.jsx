import React from "react";
import { motion } from "framer-motion";
import { useLang } from "../../i18n/useLang";
import Reveal from "../shared/Reveal";
import { BadgeArt, CodeArt, TimelineArt, WallArt, TrophyArt } from "./Art";
import "../shared/shared.css";
import "./Results.css";

const STATS = [
  { v: "7.0", k: "res.s1" },
  { v: "9.0", k: "res.s2" },
  { v: "8.0", k: "res.s3" },
  { v: "B2", k: "res.s4" },
];

const SKILLS = [
  { k: "sk.l", v: 8.0 },
  { k: "sk.r", v: 7.0 },
  { k: "sk.w", v: 6.0 },
  { k: "sk.s", v: 6.5 },
];

const R = 70;

// IELTS: doira ko‘rsatkichi va ko‘nikmalar bo‘yicha chiziqlar
const IeltsCard = ({ t }) => (
  <Reveal className="res-card res-ielts">
    <div className="res-gauge">
      <svg viewBox="0 0 180 180" role="img" aria-label="IELTS 7.0">
        <circle cx="90" cy="90" r={R} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="14" />
        <motion.circle
          cx="90" cy="90" r={R} fill="none" stroke="#ffb35c" strokeWidth="14" strokeLinecap="round"
          transform="rotate(-90 90 90)"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 7 / 9 }} viewport={{ once: true }}
          transition={{ duration: 1.6, ease: "easeOut" }}
        />
        <text x="90" y="98" textAnchor="middle" fontSize="40" fontWeight="800" fill="#fff">7.0</text>
        <text x="90" y="122" textAnchor="middle" fontSize="13" fill="#c9cdf0">{t("res.overall")}</text>
      </svg>
    </div>
    <div className="res-ielts-info">
      <span className="res-pill">IELTS</span>
      <h3>{t("res.ielts.t")}</h3>
      <p>{t("res.ielts.d")}</p>
      <div className="res-bars">
        {SKILLS.map((s, i) => (
          <div key={s.k} className="res-bar">
            <div className="res-bar-top"><span>{t(s.k)}</span><b>{s.v.toFixed(1)}</b></div>
            <div className="res-bar-track">
              <motion.i
                initial={{ width: 0 }} whileInView={{ width: `${(s.v / 9) * 100}%` }} viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.12, ease: "easeOut" }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  </Reveal>
);

const ArtCard = ({ art, title, desc, delay }) => (
  <Reveal className="res-card" delay={delay}>
    <div className="res-art">{art}</div>
    <div className="res-info">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  </Reveal>
);

const Results = () => {
  const { t } = useLang();
  const goContact = () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="sx res" id="results">
      <div className="container">
        <Reveal className="sx-head">
          <div className="sx-badge">{t("res.badge")}</div>
          <h2>{t("res.h1")} <span>{t("res.h2")}</span></h2>
          <p>{t("res.p")}</p>
        </Reveal>

        <div className="res-stats">
          {STATS.map((s, i) => (
            <Reveal key={s.k} delay={i * 0.08} className="res-stat">
              <b>{s.v}</b>
              <span>{t(s.k)}</span>
            </Reveal>
          ))}
        </div>

        <div className="res-grid">
          <IeltsCard t={t} />
          <ArtCard art={<BadgeArt />} title={t("res.ar.t")} desc={t("res.ar.d")} delay={0.1} />
          <ArtCard art={<CodeArt />} title={t("res.hoc.t")} desc={t("res.hoc.d")} />
          <ArtCard art={<TimelineArt dev={t("res.dev")} />} title={t("res.it.t")} desc={t("res.it.d")} delay={0.1} />
          <ArtCard art={<WallArt />} title={t("res.wall.t")} desc={t("res.wall.d")} delay={0.2} />
        </div>

        <Reveal className="res-cta">
          <div className="res-cta-art"><TrophyArt /></div>
          <div className="res-cta-text">
            <h3>{t("res.cta.t")}</h3>
            <p>{t("res.cta.d")}</p>
            <button type="button" className="sx-btn accent" onClick={goContact}>{t("nav.enroll")} →</button>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Results;
