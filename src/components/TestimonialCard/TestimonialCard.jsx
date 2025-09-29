import styles from "./TestimonialCard.module.css";

const TestimonialCard = ({ card }) => {
  const { img, name, stars, comment } = card;

  return (
    <div className={styles.testimonialCard}>
      <img src={img} alt="user Img" className={styles.userImg} />

      <h3 className={styles.userName}>{name}</h3>

      <div className={styles.stars}>
        {Array.from({ length: stars }).map((_, index) => (
          <img
            key={index}
            src="/assets/images/testimonials/star.png"
            alt="star"
          />
        ))}
      </div>

      <p className={styles.userComment}>{comment}</p>
    </div>
  );
};

export default TestimonialCard;
