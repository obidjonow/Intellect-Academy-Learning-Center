import React, { useState } from "react";
import { FaPhoneAlt, FaTelegramPlane, FaInstagram, FaGlobe, FaMapMarkerAlt, FaHeadset } from "react-icons/fa";
import { useLang } from "../../i18n/useLang";
import Reveal from "../shared/Reveal";
import logo from "../../assets/logo.png";
import "../shared/shared.css";
import "./Contact.css";

const COURSE_KEYS = ["en", "kid", "ru", "ar", "it", "mat", "ment", "pre"];
const BRANCH_KEYS = [["br.xon", "br.xon.a"], ["br.qoy", "br.qoy.a"]];

// +998 (90) 123-45-67 ko‘rinishiga keltiradi
const formatPhone = (value) => {
  const n = value.replace(/\D/g, "");
  const cut = n.startsWith("998") ? n.slice(3) : n;
  let r = "+998 ";
  if (cut.length > 0) r += "(" + cut.slice(0, 2);
  if (cut.length > 2) r += ") " + cut.slice(2, 5);
  if (cut.length > 5) r += "-" + cut.slice(5, 7);
  if (cut.length > 7) r += "-" + cut.slice(7, 9);
  return r;
};

const Contact = () => {
  const { t } = useLang();
  const [f, setF] = useState({ name: "", phone: "+998 ", course: "", branch: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: k === "phone" ? formatPhone(e.target.value) : e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (f.name.trim().length < 2) return setErr("ct.e1");
    if (f.phone.replace(/\D/g, "").length < 12) return setErr("ct.e2");
    if (!f.course || !f.branch) return setErr("ct.e3");
    setErr("");
    const msg = t("ct.msg")
      .replace("{name}", f.name)
      .replace("{phone}", f.phone)
      .replace("{course}", t(`c.${f.course}.t`))
      .replace("{branch}", t(f.branch));
    window.open(`https://t.me/intellectLc_admin?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  const CONTACTS = [
    { icon: <FaPhoneAlt />, title: t("ct.phone"), lines: ["+998 33 307 00 77", "+998 33 432 55 55"], href: "tel:+998333070077" },
    { icon: <FaTelegramPlane />, title: "Telegram", lines: ["@intellectLc_admin"], href: "https://t.me/intellectLc_admin" },
    { icon: <FaInstagram />, title: "Instagram", lines: ["intellectacademy.lc"], href: "https://www.instagram.com/intellectacademy.lc/" },
    { icon: <FaGlobe />, title: t("ct.web"), lines: ["intellectacademy.uz"], href: "https://intellectacademy.uz" },
    { icon: <FaMapMarkerAlt />, title: t("ct.addr"), lines: BRANCH_KEYS.map(([n, a]) => `${t(n)}: ${t(a)}`), href: "#branches" },
  ];

  return (
    <section className="sx" id="contact">
      <div className="container">
        <Reveal className="sx-head">
          <div className="sx-badge">{t("ct.badge")}</div>
          <h2>{t("ct.h1")} <span>{t("ct.h2")}</span></h2>
          <p>{t("ct.p")}</p>
        </Reveal>

        <div className="ct-grid">
          <div className="ct-list">
            {CONTACTS.map((c, i) => (
              <Reveal key={c.href} delay={i * 0.07} y={20}>
                <a className="ct-card" href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                  <span className="ct-ic">{c.icon}</span>
                  <div><b>{c.title}</b>{c.lines.map((l) => <p key={l}>{l}</p>)}</div>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.4} y={20}>
              <div className="ct-card ct-support">
                <span className="ct-ic"><FaHeadset /></span>
                <div><b>{t("ct.support")}</b><p>+998 33 432 55 55</p></div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <form className="ct-form" onSubmit={submit} noValidate>
              <img src={logo} alt="Intellect Academy" />
              <h3>{t("ct.form")}</h3>
              <label>{t("ct.name")}<input value={f.name} onChange={set("name")} placeholder={t("ct.namePh")} autoComplete="name" /></label>
              <label>{t("ct.phoneL")}<input value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" /></label>
              <label>{t("ct.course")}
                <select value={f.course} onChange={set("course")}>
                  <option value="">{t("ct.select")}</option>
                  {COURSE_KEYS.map((k) => <option key={k} value={k}>{t(`c.${k}.t`)}</option>)}
                </select>
              </label>
              <label>{t("ct.branch")}
                <select value={f.branch} onChange={set("branch")}>
                  <option value="">{t("ct.select")}</option>
                  {BRANCH_KEYS.map(([n]) => <option key={n} value={n}>{t(n)}</option>)}
                </select>
              </label>
              {err && <div className="ct-err">{t(err)}</div>}
              <button className="sx-btn" type="submit">{t("ct.send")}</button>
              <small>{t("ct.note")}</small>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
