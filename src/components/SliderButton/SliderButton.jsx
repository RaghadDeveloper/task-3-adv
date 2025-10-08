import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
import styles from "./SliderButton.module.css";

const SliderButton = ({ direction, onClick, mobile, disabled }) => {
  return (
    <button
      className={`${styles.sliderButton} ${mobile && styles.mobile} ${
        disabled && styles.disabled
      }`}
      onClick={onClick}
      disabled={disabled}
    >
      {direction === "next" ? <FaArrowRight /> : <FaArrowLeft />}
    </button>
  );
};

export default SliderButton;
