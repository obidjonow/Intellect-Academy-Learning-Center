import React, { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n/useLang";
import "./About.css";

import {
  FaGraduationCap,
  FaLanguage,
  FaChalkboardTeacher,
  FaSchool,
} from "react-icons/fa";

import student from "../../assets/clarified_image.png";

/* ================= NEW DATA ================= */
const items = [
  { icon: <FaGraduationCap />, value: 200, suffix: "+", k: "about.i1" },
  { icon: <FaLanguage />, value: 7, suffix: "", k: "about.i2" },
  { icon: <FaChalkboardTeacher />, value: 25, suffix: "+", k: "about.i3" },
  { icon: <FaSchool />, value: 2, suffix: "", k: "about.i4" },
];

/* ================= COUNTER ================= */
const Counter = ({ target, suffix, start }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let current = 0;
    const step = Math.ceil(target / 70);

    const timer = setInterval(() => {
      current += step;

      if (current >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(current);
      }
    }, 20);

    return () => clearInterval(timer);
  }, [start, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const About = () => {
  const { t } = useLang();
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setShow(true);
      },
      { threshold: 0.25 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="about" className={`about ${show ? "show" : ""}`}>

      {/* BACKGROUND */}
      <div className="about-bg">
        <div className="blob b1" />
        <div className="blob b2" />
      </div>

      <div className="about-container">

        {/* LEFT CONTENT (NEW STYLE COPY) */}
        <div className="about-left">

          <div className="badge">{t("about.badge")}</div>

          <h2>
            {t("about.h2a")} <span>{t("about.h2b")}</span>
          </h2>

          <p>{t("about.p")}</p>

          {/* GRID */}
          <div className="grid">
            {items.map((item, i) => (
              <div
                key={i}
                className={`card ${show ? "show" : ""}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="icon">{item.icon}</div>

                <div>
                  <h4>
                    <Counter
                      target={item.value}
                      suffix={item.suffix}
                      start={show}
                    />
                  </h4>

                  <p>{t(item.k + "t")}</p>
                  <span className="desc">{t(item.k + "d")}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT VISUAL (DIFFERENT STORY) */}
        <div className={`right ${show ? "show" : ""}`}>

          <div className="imageBox">

            <img src={student} alt="Intellect Academy" />

            <div className="tag t1">{t("about.t1")}</div>
            <div className="tag t2">{t("about.t2")}</div>
            <div className="tag t3">{t("about.t3")}</div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default About;