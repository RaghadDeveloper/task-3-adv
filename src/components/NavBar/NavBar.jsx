import { HiOutlineMenuAlt3 } from "react-icons/hi";
import styles from "./NavBar.module.css";
import { useState } from "react";
import { IoMdClose } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { navLinks } from "../../data/navbar";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className={styles.navBar}>
      <div className={styles.logo}>
        <img src="/assets/images/logo.png" alt="logo" />
        <h1>Little Learners</h1>
      </div>

      <div className={isOpen ? styles.mobileMenu : styles.menu}>
        <ul>
          {navLinks?.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) =>
                  isActive ? styles.active : undefined
                }
              >
                {link.name}
              </NavLink>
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
