import styles from "./Activities.module.css";
import SectionHeader from "../SectionHeader/SectionHeader";
import { activitiesHeader } from "../../data/headers";
import { activitiesCards } from "../../data/activitiesCards";
import CommonCard from "../CommonCard/CommonCard";

const Activities = () => {
  return (
    <section className={styles.activities}>
      <SectionHeader headerInfo={activitiesHeader} />

      <div className={styles.cardsGroup}>
        {activitiesCards?.map((card, index) => (
          <CommonCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Activities;
