import { subjectsHeader } from "../../data/headers";
import { subjectsCard } from "../../data/subjectsCard";
import SectionHeader from "../SectionHeader/SectionHeader";
import SubjectCard from "../SubjectCard/SubjectCard";
import styles from "./Subjects.module.css";

const Subjects = () => {
  return (
    <section className={styles.subjects}>
      <SectionHeader headerInfo={subjectsHeader} />

      <div className={styles.cardsGroup}>
        {subjectsCard.map((card, index) => (
          <SubjectCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default Subjects;
