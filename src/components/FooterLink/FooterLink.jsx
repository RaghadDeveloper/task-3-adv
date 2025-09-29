import styles from "./FooterLink.module.css";

const FooterLink = ({ linkInfo }) => {
  const { Icon, link, linkType } = linkInfo;

  const getHref = () => {
    if (linkType === "phone") {
      return ` tel:${link}`;
    } else if (linkType === "location") {
      return `https://www.google.com/maps?q=${link}`;
    } else if (linkType === "email") {
      return ` mailto:${link}`;
    } else {
      return link;
    }
  };

  return (
    <div className={styles.footerLink}>
      <Icon className={styles.icon} />
      <a href={getHref()}>{link}</a>
    </div>
  );
};

export default FooterLink;
