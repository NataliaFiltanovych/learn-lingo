import React from "react";
import { type TeacherFiltersState } from "../../types/teacher";
import styles from "./TeachersFilters.module.css";

interface TeachersFiltersProps {
  filters: TeacherFiltersState;
  languages: string[];
  levels: string[];
  prices: number[];
  onChange: (nextFilters: TeacherFiltersState) => void;
  onReset?: () => void;
}

export const TeachersFilters: React.FC<TeachersFiltersProps> = ({
  filters,
  languages,
  levels,
  prices,
  onChange,
  onReset,
}) => {
  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, language: e.target.value });
  };

  const handleLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onChange({ ...filters, level: e.target.value });
  };

  const handlePriceChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    onChange({ ...filters, maxPrice: value === "" ? "" : Number(value) });
  };

  return (
    <div className={styles.filtersBar}>
      <label className={styles.filterGroup}>
        <span className={styles.label}>Languages</span>
        <select
          className={styles.select}
          value={filters.language}
          onChange={handleLanguageChange}
        >
          <option value="">All languages</option>
          {languages.map((lang) => (
            <option key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.filterGroup}>
        <span className={styles.label}>Level of knowledge</span>
        <select
          className={styles.select}
          value={filters.level}
          onChange={handleLevelChange}
        >
          <option value="">All levels</option>
          {levels.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>
      </label>

      <label className={styles.filterGroup}>
        <span className={styles.label}>Price</span>
        <select
          className={styles.select}
          value={filters.maxPrice}
          onChange={handlePriceChange}
        >
          <option value="">All prices</option>
          {prices.map((price) => (
            <option key={price} value={price}>
              {price}$
            </option>
          ))}
        </select>
      </label>

      {onReset &&
        (filters.language || filters.level || filters.maxPrice !== "") && (
          <button type="button" className={styles.resetBtn} onClick={onReset}>
            Reset
          </button>
        )}
    </div>
  );
};
