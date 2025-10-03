import styles from "./MemberCard.module.css";

const MemberCard = ({ card }) => {
  const { image, name, qualification, description } = card;

  return (
    <div className={styles.memberCard}>
      <div className={styles.header}>
        <div>
          <img src={image} alt="userImg" />
          <h4>{name}</h4>
        </div>
        <a href="mailto:hello@littlelearners.com">
          <img src="/assets/icons/email.svg" alt="icon" />
        </a>
      </div>

      <div className={styles.body}>
        <h5>Qualification: {qualification}</h5>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default MemberCard;
