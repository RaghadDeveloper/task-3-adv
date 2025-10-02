import styles from "./CommonHero.module.css";

const CommonHero = ({ data }) => {
  const { subTitle, title, description } = data;

  return (
    <div className={styles.commonHero}>
      <img src="/assets/images/hero/heroAbstractDesign.png" alt="" />
      <div>
        <h4 className={styles.subTitle}>{subTitle}</h4>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};

export default CommonHero;
