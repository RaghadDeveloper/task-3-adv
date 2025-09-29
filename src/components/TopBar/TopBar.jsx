import styles from "./TopBar.module.css";

const TopBar = () => {
  return (
    <div className={styles.topBar}>
      <img
        src="/assets/images/topbar/topBarLeftLg.png"
        alt="design"
        className={styles.topbarLeftLgImg}
      />
      <img
        src="/assets/images/topbar/topBarCircleLeftLg.png"
        alt="design"
        className={styles.topbarCircleLeftLgImg}
      />

      <img
        src="/assets/images/topbar/topBarLeftMd.png"
        alt="design"
        className={styles.topbarLeftMdImg}
      />
      <img
        src="/assets/images/topbar/topBarCircleLeftMd.png"
        alt="design"
        className={styles.topbarCircleLeftMdImg}
      />

      <img
        src="/assets/images/topbar/topBarLeftSm.png"
        alt="design"
        className={styles.topbarLeftSmImg}
      />
      <img
        src="/assets/images/topbar/topBarCircleLeftSm.png"
        alt="design"
        className={styles.topbarCircleLeftSmImg}
      />

      <div>
        <p>Admission is Open, Grab your seat now</p>
        <img
          src="/assets/images/topbar/arrowRight.png"
          alt="arrow"
          className={styles.arrowRight}
        />
      </div>

      <img
        src="/assets/images/topbar/topBarCircleRightSm.png"
        alt="design"
        className={styles.topbarCircleRightSmImg}
      />
      <img
        src="/assets/images/topbar/topBarRightSm.png"
        alt="design"
        className={styles.topbarRightSmImg}
      />

      <img
        src="/assets/images/topbar/topBarCircleRightMd.png"
        alt="design"
        className={styles.topbarCircleRightMdImg}
      />
      <img
        src="/assets/images/topbar/topBarRightMd.png"
        alt="design"
        className={styles.topbarRightMdImg}
      />

      <img
        src="/assets/images/topbar/topBarCircleRightLg.png"
        alt="design"
        className={styles.topbarCircleRightLgImg}
      />
      <img
        src="/assets/images/topbar/topBarRightLg.png"
        alt="design"
        className={styles.topbarRightLgImg}
      />
    </div>
  );
};

export default TopBar;
