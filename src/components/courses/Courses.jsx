import React from "react";
import { useLang } from "../../i18n/useLang";
import "./Courses.css";
import courseImage from "../../assets/boy.png";

// Matnlar src/i18n/translations.js dagi "c.<kod>.t" (sarlavha) va "c.<kod>.d" (tavsif) kalitlarida
const COURSE_KEYS = ["ar", "it", "en", "kid", "ru", "ment", "mat", "pre"];

const Courses = () => {
  const { t } = useLang();

  return (
    <section className="courses" id="courses">
      <div className="container courses-container fade-up">
        <h2 className="courses-title">
          {t("courses.h1")} <span>{t("courses.h2")}</span>
        </h2>

        <div className="courses-wrapper">
          {/* LEFT IMAGE */}
          <div className="courses-image">
            <img src={courseImage} alt={t("courses.h2")} />
          </div>

          {/* RIGHT LIST */}
          <ul className="courses-list">
            {COURSE_KEYS.map((key, index) => (
              <li className="course-item" key={key}>
                <div className="course-number">{index + 1}</div>
                <div className="course-text">
                  <h3>{t(`c.${key}.t`)}</h3>
                  <p>{t(`c.${key}.d`)}</p>
                </div>
                <div className="course-arrow">→</div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Courses;