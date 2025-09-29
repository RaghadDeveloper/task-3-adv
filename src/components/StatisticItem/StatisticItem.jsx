import styles from "./StatisticItem.module.css";

const StatisticItem = ({ value, text }) => {
  return (
    <div className={styles.statisticItem}>
      <span>{value}</span>
      <p>{text}</p>
    </div>
  );
};

export default StatisticItem;
