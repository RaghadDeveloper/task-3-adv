import { FaArrowUp } from "react-icons/fa6";
import styles from "./ScrollToTop.module.css";
import { useEffect, useState } from "react";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const toggleVisibility = () => {
      const scrollPosition = window.scrollY;

      if (scrollPosition > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button className={styles.scrollToTop} onClick={scrollToTop}>
      <FaArrowUp />
    </button>
  );
};

export default ScrollToTop;
