import { footerLinks, socialLinks } from "../../data/footerLinks";
import { footerPages } from "../../data/footerPages";
import FooterLink from "../FooterLink/FooterLink";
import FooterPagesLinks from "../FooterPagesLinks/FooterPagesLinks";
import styles from "./Footer.module.css";
import SocialIcon from "../SocialIcon/SocialIcon";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      {/* first section */}
      <div>
        <div className={styles.about}>
          <div className={styles.logo}>
            <img src="/assets/images/logo.png" alt="logo" />
            <h2>Little Learners</h2>
          </div>

          <p className={styles.desc}>
            We believe in the power of play to foster creativity,
            problem-solving skills, and imagination.
          </p>

          <div>
            {footerLinks.map((link, index) => (
              <FooterLink key={index} linkInfo={link} />
            ))}
          </div>
        </div>

        <div className={styles.pagesLinks}>
          {footerPages.map((page, index) => (
            <FooterPagesLinks key={index} pageInfo={page} />
          ))}
        </div>
      </div>

      {/* second section */}
      <div>
        <div className={styles.policy}>
          <p>Terms of Service</p>
          <p>Privacy Policy</p>
          <p>Cookie Policy</p>
        </div>
        <div className={styles.social}>
          {socialLinks.map((socialLink, index) => (
            <SocialIcon key={index} socialLink={socialLink} />
          ))}
        </div>
      </div>

      {/* third section */}
      <p>
        Copyright &copy; [{new Date().getFullYear()}] Little Learners Academy.
        All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
