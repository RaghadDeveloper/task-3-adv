import styles from "./History.module.css";
import SectionHeader from "../SectionHeader/SectionHeader";
import { historyHeader } from "../../data/headers";
import YearHistory from "../YearHistory/YearHistory";
import { history } from "../../data/history";
import TimeLine from "../TimeLine/TimeLine";

const History = () => {
  return (
    <section className={styles.history}>
      <SectionHeader headerInfo={historyHeader} />

      <div className={styles.diagram}>
        <TimeLine />
        <div className={styles.historyContainer}>
          {history?.map((data, index) => (
            <YearHistory key={index} history={data} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default History;
