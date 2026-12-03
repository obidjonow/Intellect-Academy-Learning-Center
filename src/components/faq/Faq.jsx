import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { useLang } from "../../i18n/useLang";
import Reveal from "../shared/Reveal";
import "../shared/shared.css";
import "./Faq.css";

const Faq = () => {
  const { t } = useLang();
  const [open, setOpen] = useState(0);

  return (
    <section className="sx soft" id="faq">
      <div className="container">
        <Reveal className="sx-head">
          <div className="sx-badge">{t("faq.badge")}</div>
          <h2>{t("faq.h1")} <span>{t("faq.h2")}</span></h2>
          <p>{t("faq.p")}</p>
        </Reveal>

        <div className="faq-steps">
          {[1, 2, 3, 4].map((n) => (
            <Reveal key={n} delay={n * 0.08} className="faq-step">
              <span className="faq-num">{n}</span>
              <h3>{t(`st.${n}t`)}</h3>
              <p>{t(`st.${n}d`)}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="faq-price">
          <div><h3>{t("faq.price")}</h3><span>{t("faq.priceSub")}</span></div>
          <a href="#contact" className="sx-btn accent">{t("nav.enroll")}</a>
        </Reveal>

        <Reveal className="sx-head faq-head">
          <h2>{t("faq.h3")} <span>{t("faq.h4")}</span></h2>
        </Reveal>

        <div className="faq-list">
          {[1, 2, 3, 4].map((n, i) => (
            <Reveal key={n} delay={i * 0.06} y={20} className={`faq-item ${open === i ? "open" : ""}`}>
              <button type="button" className="faq-q" onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
                <span>{t(`qa.${n}q`)}</span>
                {open === i ? <FiMinus /> : <FiPlus />}
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div className="faq-a" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p>{t(`qa.${n}a`)}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
