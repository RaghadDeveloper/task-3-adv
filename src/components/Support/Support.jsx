import styles from "./Support.module.css";
import { supportHeader } from "../../data/headers";
import SectionHeader from "../SectionHeader/SectionHeader";
import { supportCards } from "../../data/supportCards";
import CommonCard from "../CommonCard/CommonCard";

const Support = () => {
  return (
    <section className={styles.support}>
      <SectionHeader headerInfo={supportHeader} />

      <div className={styles.cardsGroup}>
        {supportCards.map((card, index) => (
          <CommonCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Support;
