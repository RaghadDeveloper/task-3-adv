import styles from "./Features.module.css";
import { featuresHeader } from "../../data/headers";
import SectionHeader from "../SectionHeader/SectionHeader";
import { featuresCards } from "../../data/featuresCards";
import CommonCard from "../CommonCard/CommonCard";

const Features = () => {
  return (
    <section className={styles.features}>
      <SectionHeader headerInfo={featuresHeader} />

      <div className={styles.cardsGroup}>
        {featuresCards.map((card, index) => (
          <CommonCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Features;
