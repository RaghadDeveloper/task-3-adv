import styles from "./SectionHeader.module.css";

const SectionHeader = ({ headerInfo }) => {
  const { subTitle, title, description } = headerInfo;

  return (
    <div className={styles.headerContainer}>
      <h4 className={styles.subTitle}>{subTitle}</h4>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </div>
  );
};

export default SectionHeader;
