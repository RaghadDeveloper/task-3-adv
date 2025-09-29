import styles from "./Faq.module.css";
import { faqHeader } from "../../data/headers";
import FaqCard from "../FaqCard/FaqCard";
import { faqCards } from "../../data/faqCards";
import { useState } from "react";
import SectionHeader from "../SectionHeader/SectionHeader";

const Faq = () => {
  const [open, setOpen] = useState(null);
  const mid = Math.ceil(faqCards.length / 2);
  const firstHalf = faqCards.slice(0, mid);
  const secondHalf = faqCards.slice(mid);

  return (
    <section className={styles.faq}>
      <SectionHeader headerInfo={faqHeader} />

      <div className={styles.faqRow}>
        <div className={styles.faqCol}>
          {firstHalf?.map((card) => (
            <FaqCard key={card.id} card={card} open={open} setOpen={setOpen} />
          ))}
        </div>

        <div className={styles.faqCol}>
          {secondHalf.map((card) => (
            <FaqCard key={card.id} card={card} open={open} setOpen={setOpen} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Faq;
