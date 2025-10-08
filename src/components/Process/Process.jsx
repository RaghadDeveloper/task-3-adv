import { processHeader } from "../../data/headers";
import { processCards } from "../../data/processCards";
import ProcessCard from "../ProcessCard/ProcessCard";
import SectionHeader from "../SectionHeader/SectionHeader";
import styles from "./Process.module.css";

const Process = () => {
  return (
    <section className={styles.process}>
      <SectionHeader headerInfo={processHeader} />

      <div className={styles.cardsGroup}>
        {processCards?.map((card, index) => (
          <ProcessCard key={index} card={{ ...card, num: index }} />
        ))}
      </div>
    </section>
  );
};

export default Process;
