import { achievementsCards } from "../../data/achievementsCards";
import { achievementsHeader } from "../../data/headers";
import CommonCard from "../CommonCard/CommonCard";
import SectionHeader from "../SectionHeader/SectionHeader";
import styles from "./Achievements.module.css";

const Achievements = () => {
  return (
    <section className={styles.achievements}>
      <SectionHeader headerInfo={achievementsHeader} />

      <div className={styles.cards}>
        {achievementsCards.map((card, index) => (
          <CommonCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Achievements;
