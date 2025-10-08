import { useEffect, useState } from "react";
import { achievementsCards } from "../../data/achievementsCards";
import { achievementsHeader } from "../../data/headers";
import CommonCard from "../CommonCard/CommonCard";
import SectionHeader from "../SectionHeader/SectionHeader";
import styles from "./Achievements.module.css";
import SliderButton from "../SliderButton/SliderButton";

const Achievements = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(1);
  const totalCards = achievementsCards.length;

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

  return (
    <section className={styles.achievements}>
      <SectionHeader headerInfo={achievementsHeader} />

      <div className={styles.cards}>
        {achievementsCards
          .slice(currentIndex, currentIndex + cardsToShow)
          .map((card, index) => (
            <CommonCard key={index} card={card} />
          ))}
      </div>
      <div className={styles.footer}>
        <p>{totalCards - currentIndex - cardsToShow} More Awards</p>
        <div>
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
      </div>
    </section>
  );
};

export default Achievements;
