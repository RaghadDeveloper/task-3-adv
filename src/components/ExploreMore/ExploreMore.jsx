import styles from "./ExploreMore.module.css";
import { ExploreHeader } from "../../data/headers";
import PageCard from "../PageCard/PageCard";
import { PagesCards } from "../../data/PagesCards";
import SectionHeader from "../SectionHeader/SectionHeader";

const ExploreMore = () => {
  return (
    <section className={styles.exploreMore}>
      <SectionHeader headerInfo={ExploreHeader} />

      <div className={styles.pageCards}>
        {PagesCards.map((card, index) => (
          <PageCard key={index} card={card} />
        ))}
      </div>
    </section>
  );
};

export default ExploreMore;
