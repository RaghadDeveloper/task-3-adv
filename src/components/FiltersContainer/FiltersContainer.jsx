import FilterItem from "../FilterItem/FilterItem";
import styles from "./FiltersContainer.module.css";

const FiltersContainer = ({ items, setFilter, active }) => {
  return (
    <div className={styles.filtersContainer}>
      <div>
        {items.map((item) => (
          <FilterItem
            key={item}
            item={item}
            setFilter={setFilter}
            active={active}
          />
        ))}
      </div>
    </div>
  );
};

export default FiltersContainer;
