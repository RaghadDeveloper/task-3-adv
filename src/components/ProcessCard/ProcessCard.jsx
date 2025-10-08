import styles from "./ProcessCard.module.css";

const ProcessCard = ({ card }) => {
  const { num, title, description } = card;

  return (
    <div className={styles.processCard}>
      <div className={styles.num}>
        <span>{num + 1 < 9 ? `0${num + 1}` : num + 1}</span>
        <div className={styles.line}>
          <div className={styles.circle} />
          <div className={styles.orangeLine} />
          <div className={styles.blackLine} />
        </div>
      </div>
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default ProcessCard;
