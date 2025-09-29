import { statistics } from "../../data/hero";
import StatisticItem from "../StatisticItem/StatisticItem";
import styles from "./Hero.module.css";

const Hero = () => {
  return (
    <section className={styles.hero}>
      <img src="/assets/images/hero/hero.png" alt="" />

      <div className={styles.main}>
        <h2>Welcome to Little Learners Academy</h2>
        <p className={styles.title}>
          Where Young Minds Blossom and
          <span> Dreams Take Flight.</span>
        </p>
        <p className={styles.text}>
          Our kinder garden school provides a nurturing and stimulating
          environment, fostering a love for learning that lasts a lifetime. Join
          us as we embark on an exciting educational journey together!
        </p>

        <div className={styles.statistics}>
          {statistics?.map((item, index) => (
            <StatisticItem key={index} value={item.value} text={item.text} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
