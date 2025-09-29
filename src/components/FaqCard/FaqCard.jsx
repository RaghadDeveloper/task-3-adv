import styles from "./FaqCard.module.css";

const FaqCard = ({ card, open, setOpen }) => {
  const { id, question, answer } = card;

  const handleOpen = () => {
    if (id !== open) setOpen(id);
    else setOpen(null);
  };

  return (
    <div className={open === id ? styles.open : styles.faqCard}>
      <div className={styles.question} onClick={handleOpen}>
        <h3>{question}</h3>
        <span>{open === id ? "-" : "+"}</span>
      </div>
      <p className={styles.answer}>{answer}</p>
    </div>
  );
};

export default FaqCard;
