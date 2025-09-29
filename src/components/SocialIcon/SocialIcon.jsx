import styles from "./SocialIcon.module.css";

const SocialIcon = ({ socialLink }) => {
  const { link, Icon } = socialLink;

  return (
    <a href={link} className={styles.socialIcon}>
      {Icon && <Icon />}
    </a>
  );
};

export default SocialIcon;
