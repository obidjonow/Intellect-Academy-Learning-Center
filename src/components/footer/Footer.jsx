import React from "react";
import { FaTelegramPlane, FaInstagram, FaPhoneAlt } from "react-icons/fa";
import { useLang } from "../../i18n/useLang";
import logo from "../../assets/logo.png";
import "./Footer.css";

const LINKS = [
  ["nav.home", "#hero"], ["nav.about", "#about"], ["nav.courses", "#courses"], ["nav.teachers", "#teachers"],
  ["nav.results", "#results"], ["ft.branches", "#branches"], ["ft.reviews", "#reviews"], ["nav.contact", "#contact"],
];

const Footer = () => {
  const { t } = useLang();
  return (
    <>
      <footer className="ft">
        <div className="container ft-grid">
          <div>
            <div className="ft-brand">
              <img src={logo} alt="Intellect Academy" />
              <div><h3>Intellect Academy</h3><p>{t("nav.sub")} · Toshkent</p></div>
            </div>
            <p className="ft-desc">{t("ft.tag")} {t("hero.desc")}</p>
            <div className="ft-soc">
              <a href="https://t.me/intellectLc_admin" target="_blank" rel="noopener noreferrer" aria-label="Telegram"><FaTelegramPlane /></a>
              <a href="https://www.instagram.com/intellectacademy.lc/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
              <a href="tel:+998333070077" aria-label={t("ct.phone")}><FaPhoneAlt /></a>
            </div>
          </div>
          <div><h4>{t("ft.pages")}</h4>{LINKS.map(([k, h]) => <a key={h} href={h}>{t(k)}</a>)}</div>
          <div>
            <h4>{t("ft.contacts")}</h4>
            <a href="tel:+998333070077">+998 33 307 00 77</a>
            <a href="tel:+998334325555">+998 33 432 55 55</a>
            <a href="https://t.me/intellectLc_admin" target="_blank" rel="noopener noreferrer">@intellectLc_admin</a>
            <a href="https://intellectacademy.uz" target="_blank" rel="noopener noreferrer">intellectacademy.uz</a>
          </div>
        </div>
        <div className="container ft-copy">{t("ft.copy")}</div>
      </footer>
      <a className="ft-fab" href="https://t.me/intellectLc_admin" target="_blank" rel="noopener noreferrer" aria-label={t("ft.fab")}><FaTelegramPlane /></a>
    </>
  );
};

export default Footer;
