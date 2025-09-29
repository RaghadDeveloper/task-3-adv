import { HiArrowRight } from "react-icons/hi";
import styles from "./PageCard.module.css";

const PageCard = ({ card }) => {
  const { title, description } = card;

  return (
    <div className={styles.pageCard}>
      <h3>{title}</h3>
      <div className={styles.line}>
        <span className={styles.circle} />
        {Array.from({ length: 6 }).map((_, index) => (
          <div className={styles.dash} key={index}>
            <span />
          </div>
        ))}
        <span className={styles.circle} />
      </div>
      <p>{description}</p>
      <button>
        Learn More <HiArrowRight />
      </button>
    </div>
  );
};

export default PageCard;
