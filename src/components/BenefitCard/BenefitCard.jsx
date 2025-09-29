import styles from "./BenefitCard.module.css";

const BenefitCard = ({ card }) => {
  const { icon, title, description } = card;

  return (
    <div className={styles.card}>
      <img src={icon} alt="icon" />
      <div className={styles.content}>
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default BenefitCard;
