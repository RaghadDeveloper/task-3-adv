import styles from "./Benefits.module.css";
import BenefitCard from "../BenefitCard/BenefitCard";
import { benefitsHeader } from "../../data/headers";
import { benefitsCards } from "../../data/benefitsCards";
import SectionHeader from "../SectionHeader/SectionHeader";

const Benefits = () => {
  return (
    <section className={styles.benefits}>
      <SectionHeader headerInfo={benefitsHeader} />

      <div className={styles.cardsGroup}>
        {benefitsCards.map((card, index) => (
          <BenefitCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Benefits;
