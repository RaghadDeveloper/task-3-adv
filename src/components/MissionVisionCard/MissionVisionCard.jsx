import styles from "./MissionVisionCard.module.css";

const MissionVisionCard = ({ card }) => {
  const { title, image, description } = card;

  return (
    <div className={styles.missionVisionCard}>
      <div>
        <h4 className={styles.title}>{title}</h4>
        <img src={image} alt="icon" />
      </div>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

export default MissionVisionCard;
