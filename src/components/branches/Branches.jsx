import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPhoneAlt, FaMapMarkerAlt, FaDirections } from "react-icons/fa";
import { FiX, FiExternalLink } from "react-icons/fi";
import { useLang } from "../../i18n/useLang";
import { BRANCHES, embedUrl, openUrl, routeUrl } from "../../data/branches";
import "./Branches.css";
import massiv from "../../assets/photo_2026-03-23_16-54-02.jpg";
import honabot from "../../assets/photo_2026-03-23_16-54-03.jpg";
import xonBuilding from "../../assets/buildings/xonobod-branch.jpg";
import qoyBuilding from "../../assets/buildings/qoyliq-branch.jpg";

const GALLERY = {
  xon: [massiv, xonBuilding],
  qoy: [honabot, qoyBuilding,],
};

const Branches = () => {
  const { t } = useLang();
  const [active, setActive] = useState(null);

  const [imageIndexes, setImageIndexes] = useState({
    xon: 0,
    qoy: 0,
  });

  const changeImage = (id, direction) => {
    setImageIndexes((prev) => ({
      ...prev,
      [id]: (prev[id] + direction + GALLERY[id].length) % GALLERY[id].length,
    }));
  };

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  return (
    <section className="branches-map-section" id="branches">
      <h2 className="branches-map-title">
        {t("br.h1")} <span>{t("br.h2")}</span>
      </h2>

      {/* Filial kartalari */}
      <div className="container branch-cards">
        {BRANCHES.map((b) => (
          <article className="branch-card" key={b.id}>
            <div className="branch-card-image">
              <img
                src={GALLERY[b.id][imageIndexes[b.id]]}
                alt={t(b.name)}
                loading="lazy"
              />

              <div className="branch-image-controls">
                <button onClick={() => changeImage(b.id, -1)}>
                  ‹
                </button>

                <div className="branch-image-dots">
                  {GALLERY[b.id].map((_, index) => (
                    <span
                      key={index}
                      className={imageIndexes[b.id] === index ? "active" : ""}
                    />
                  ))}
                </div>

                <button onClick={() => changeImage(b.id, 1)}>
                  ›
                </button>
              </div>
            </div>
            <div className="branch-card-body">
              <h3>{t(b.name)}</h3>
              <p><FaMapMarkerAlt /> {t(b.addr)}</p>
              <p><FaPhoneAlt /> +998 33 432 55 55</p>
              <div className="branch-card-actions">
                <button type="button" onClick={() => setActive(b)}>{t("br.map")}</button>
                <a href="tel:+998333070077" className="alt">{t("br.call")}</a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Xarita oynasi */}
      <AnimatePresence>
        {active && (
          <motion.div className="map-modal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setActive(null)}>
            <motion.div
              className="map-modal-box"
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-label={t(active.name)}
            >
              <div className="map-modal-head">
                <div>
                  <h3>{t(active.name)}</h3>
                  <p><FaMapMarkerAlt /> {t(active.addr)}</p>
                </div>
                <button type="button" className="map-modal-close" onClick={() => setActive(null)} aria-label={t("br.close")}><FiX /></button>
              </div>

              <iframe
                className="map-modal-frame"
                title={t(active.name)}
                src={embedUrl(active)}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />

              <div className="map-modal-actions">
                <a href={routeUrl(active)} target="_blank" rel="noopener noreferrer"><FaDirections /> {t("br.route")}</a>
                <a href={openUrl(active)} target="_blank" rel="noopener noreferrer" className="alt"><FiExternalLink /> {t("br.open")}</a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Branches;