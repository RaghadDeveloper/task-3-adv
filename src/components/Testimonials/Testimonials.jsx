import styles from "./Testimonials.module.css";
import TestimonialCard from "../TestimonialCard/TestimonialCard";
import { testimonialsCards } from "../../data/testimonialsCards";
import { useEffect, useState } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";
import { testimonialsHeader } from "../../data/headers";
import SliderButton from "../SliderButton/SliderButton";

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);
  const totalCards = testimonialsCards.length;

  const handleNext = () => {
    if (currentIndex < totalCards - cardsToShow)
      setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex((prevIndex) => prevIndex - 1);
  };

  useEffect(() => {
    const updateCardsToShow = () => {
      let newCardsToShow = 1;
      if (window.innerWidth < 992) {
        newCardsToShow = 1;
      } else if (window.innerWidth < 1124) {
        newCardsToShow = 2;
      } else {
        newCardsToShow = 3;
      }

      setCardsToShow((prevCardsToShow) => {
        if (prevCardsToShow !== newCardsToShow) {
          const maxStartIndex = totalCards - newCardsToShow;
          setCurrentIndex((prevIndex) =>
            Math.min(prevIndex, maxStartIndex >= 0 ? maxStartIndex : 0)
          );
        }
        return newCardsToShow;
      });
    };

    updateCardsToShow();

    window.addEventListener("resize", updateCardsToShow);

    return () => {
      window.removeEventListener("resize", updateCardsToShow);
    };
  }, [totalCards]);

  if (totalCards <= cardsToShow) {
    return (
      <section className={styles.testimonials}>
        <SectionHeader headerInfo={testimonialsHeader} />
        <div className={styles.testimonialCards}>
          {testimonialsCards.map((card, index) => (
            <TestimonialCard key={index} card={card} />
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className={styles.testimonials}>
      <SectionHeader headerInfo={testimonialsHeader} />
      <div className={styles.carousel}>
        <SliderButton
          direction="prev"
          onClick={handlePrev}
          disabled={currentIndex === 0}
        />

        <div className={styles.testimonialCards}>
          {testimonialsCards
            .slice(currentIndex, currentIndex + cardsToShow)
            .map((card, index) => (
              <TestimonialCard key={index} card={card} />
            ))}
        </div>

        <SliderButton
          direction="next"
          onClick={handleNext}
          disabled={currentIndex === totalCards - cardsToShow}
        />
      </div>
      <div className={styles.mobileControls}>
        <SliderButton
          direction="prev"
          onClick={handlePrev}
          mobile
          disabled={currentIndex === 0}
        />
        <SliderButton
          direction="next"
          onClick={handleNext}
          mobile
          disabled={currentIndex === totalCards - cardsToShow}
        />
      </div>
    </section>
  );
};

export default Testimonials;
