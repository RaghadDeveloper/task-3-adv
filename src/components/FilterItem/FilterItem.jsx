import styles from "./FilterItem.module.css";

const FilterItem = ({ item, setFilter, active }) => {
  return (
    <p
      className={`${styles.filterItem} ${active === item ? styles.active : ""}`}
      onClick={() => setFilter(item)}
    >
      {item}
    </p>
  );
};

export default FilterItem;
