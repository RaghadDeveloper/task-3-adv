import styles from "./MissionVisions.module.css";
import { missionVisionsHeader } from "../../data/headers";
import SectionHeader from "../SectionHeader/SectionHeader";
import MissionVisionCard from "../missionVisionCard/missionVisionCard";
import { missionVisionsCards } from "../../data/missionVisionCards";

const MissionVisions = () => {
  return (
    <section className={styles.missionVisions}>
      <SectionHeader headerInfo={missionVisionsHeader} />

      <div className={styles.cards}>
        {missionVisionsCards.map((card, index) => (
          <MissionVisionCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default MissionVisions;
