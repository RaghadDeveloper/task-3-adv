import { HiOutlineMenuAlt3 } from "react-icons/hi";
import styles from "./NavBar.module.css";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const links = [
    "Home",
    "About Us",
    "Academics",
    "Admissions",
    "Student Life",
    "Contact",
  ];

  return (
    <nav className={styles.navBar}>
      <div className={styles.logo}>
        <img src="/assets/images/logo.png" alt="logo" />
        <h1>Little Learners</h1>
      </div>

      <div className={isOpen ? styles.mobileMenu : styles.menu}>
        <ul>
          {links.map((link) => (
            <li className={link === "Home" ? styles.active : ""} key={link}>
              <a href="#">{link}</a>
            </li>
          ))}
        </ul>
      </div>

      <span className={styles.menuIcon} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <IoMdClose /> : <HiOutlineMenuAlt3 />}
      </span>
    </nav>
  );
};

export default NavBar;
