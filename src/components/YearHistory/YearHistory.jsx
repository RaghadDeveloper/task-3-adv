import styles from "./YearHistory.module.css";
import YearCard from "../YearCard/YearCard";
import DiagramDesign from "../TimeLine/TimeLine";

const YearHistory = ({ history }) => {
  const { year, title, description } = history;

  return (
    <div className={styles.yearHistory}>
      <YearCard year={year} />
      <div className={styles.body}>
        <h5>{title}</h5>
        <p>{description}</p>
      </div>
    </div>
  );
};

export default YearHistory;
