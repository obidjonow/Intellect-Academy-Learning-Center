import React from "react";
import "./Reviews.css";
import { FaStar } from "react-icons/fa";
import { useLang } from "../../i18n/useLang";

// Ismlar o‘zgarmaydi, sharhlar matni i18n/translations.js da ("rv.1" ... "rv.6")
const reviewsData = [
  { name: "Gulnora M.", rating: 5 },
  { name: "Rustam Q.", rating: 5 },
  { name: "Malika S.", rating: 5 },
  { name: "Azizbek T.", rating: 5 },
  { name: "Nilufar J.", rating: 5 },
  { name: "Sardor A.", rating: 5 },
];

const Reviews = () => {
  const { t } = useLang();
  return (
    <section className="reviews" id="reviews">
      <div className="container">
        <h2 className="reviews-title fade-up">
          {t("rv.h1")} <span>{t("rv.h2")}</span>
        </h2>

        <div className="reviews-grid">
          {reviewsData.map((review, index) => (
            <div key={review.name} className="review-card fade-up" style={{ animationDelay: `${0.2 * index}s` }}>
              <div className="review-rating">
                {[...Array(review.rating)].map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="review-comment">{t(`rv.${index + 1}`)}</p>
              <h4 className="review-name">{review.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
