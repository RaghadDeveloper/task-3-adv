import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import styles from "./SliderButton.module.css";

const SliderButton = ({ direction, onClick, mobile }) => {
  return (
    <button
      className={mobile ? styles.mobile : styles.sliderButton}
      onClick={onClick}
    >
      {direction === "next" ? <FaArrowRight /> : <FaArrowLeft />}
    </button>
  );
};

export default SliderButton;
