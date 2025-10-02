import styles from "./Benefits.module.css";
import CommonCard from "../CommonCard/CommonCard";
import { benefitsHeader } from "../../data/headers";
import { benefitsCards } from "../../data/benefitsCards";
import SectionHeader from "../SectionHeader/SectionHeader";

const Benefits = () => {
  return (
    <section className={styles.benefits}>
      <SectionHeader headerInfo={benefitsHeader} />

      <div className={styles.cardsGroup}>
        {benefitsCards.map((card, index) => (
          <CommonCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Benefits;
