import styles from "./YearCard.module.css";

const YearCard = ({ year }) => {
  return (
    <div className={styles.year}>
      <div className={styles.horizontal}>
        <span className={styles.circle} />
        <div className={styles.horizontalOrange} />
        <div className={styles.horizontalBlack} />
        <span className={styles.circle} />
      </div>
      <div className={styles.yearCard}>
        <img src="/assets/images/year.png" alt="" />
        <h6>{year}</h6>
      </div>
    </div>
  );
};

export default YearCard;
