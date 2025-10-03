import styles from "./SubjectCard.module.css";

const SubjectCard = ({ card }) => {
  const { image, name, description } = card;

  return (
    <div className={styles.subjectCard}>
      <div className={styles.head}>
        <div className={styles.rectangle}></div>
        <img src={image} alt="" />
      </div>
      <div className={styles.body}>
        <h4>{name}</h4>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default SubjectCard;
