import styles from "./FooterPagesLinks.module.css";

const FooterPagesLinks = ({ pageInfo }) => {
  const { title, links } = pageInfo;

  return (
    <div className={styles.linksGroup}>
      <h4>{title}</h4>
      <ul>
        {links.map((link, index) => (
          <li key={index}>
            <a href="#">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterPagesLinks;
