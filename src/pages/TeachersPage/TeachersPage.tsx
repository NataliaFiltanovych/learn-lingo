import React, { useEffect, useMemo, useState } from "react";
import { fetchTeachers } from "../../services/teachersApi";
import { TeacherCard } from "../../components/TeacherCard/TeacherCard";
import { type Teacher, type TeacherFiltersState } from "../../types/teacher";
import styles from "./TeachersPage.module.css";
import { TeachersFilters } from "../../components/TeachersFilters/TeachersFilters";
import { Modal } from "../../components/Modal/Modal";
import { BookingForm } from "../../components/BookingForm/BookingForm";

const CARDS_PER_PAGE = 4;

export const TeachersPage: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(CARDS_PER_PAGE);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);

  const [filters, setFilters] = useState<TeacherFiltersState>({
    language: "",
    level: "",
    maxPrice: "",
  });

  const availableLanguages = useMemo(() => {
    const set = new Set<string>();
    teachers.forEach((t) => t.languages?.forEach((lang) => set.add(lang)));
    return Array.from(set).sort();
  }, [teachers]);

  const availableLevels = useMemo(() => {
    const set = new Set<string>();
    teachers.forEach((t) => t.levels?.forEach((lvl) => set.add(lvl)));
    return Array.from(set);
  }, [teachers]);

  const availablePrices = useMemo(() => {
    const set = new Set<number>();
    teachers.forEach((t) => {
      if (typeof t.price_per_hour === "number") set.add(t.price_per_hour);
    });
    return Array.from(set).sort((a, b) => a - b);
  }, [teachers]);

  const filteredTeachers = useMemo(() => {
    return teachers.filter((teacher) => {
      const matchesLanguage =
        !filters.language || teacher.languages?.includes(filters.language);
      const matchesLevel =
        !filters.level || teacher.levels?.includes(filters.level);
      const matchesPrice =
        filters.maxPrice === "" || teacher.price_per_hour <= filters.maxPrice;

      return matchesLanguage && matchesLevel && matchesPrice;
    });
  }, [teachers, filters]);

  const handleFilterChange = (nextFilters: TeacherFiltersState) => {
    setFilters(nextFilters);
    setVisibleCount(CARDS_PER_PAGE);
  };

  const handleResetFilters = () => {
    setFilters({ language: "", level: "", maxPrice: "" });
    setVisibleCount(CARDS_PER_PAGE);
  };

  const displayedTeachers = filteredTeachers.slice(0, visibleCount);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const data = await fetchTeachers();
        setTeachers(data);
      } catch {
        setError("Failed to load teachers. Try again later.");
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + CARDS_PER_PAGE);
  };

  if (loading) return <div className={styles.loader}>Loading...</div>;
  if (error) return <div className={styles.errorMessage}>{error}</div>;

  return (
    <div className={`${styles.teachersPage} container`}>
      <TeachersFilters
        filters={filters}
        languages={availableLanguages}
        levels={availableLevels}
        prices={availablePrices}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
      />

      {displayedTeachers.length === 0 ? (
        <p className={styles.emptyMessage}>
          No teachers match the selected filters.
        </p>
      ) : (
        <div className={styles.teachersList}>
          {displayedTeachers.map((teacher) => (
            <TeacherCard
              key={teacher.id}
              teacher={teacher}
              onBookLesson={setSelectedTeacher}
            />
          ))}
        </div>
      )}

      {visibleCount < filteredTeachers.length && (
        <button className={styles.loadMoreBtn} onClick={handleLoadMore}>
          Load more
        </button>
      )}

      <Modal
        isOpen={Boolean(selectedTeacher)}
        onClose={() => setSelectedTeacher(null)}
        title="Book trial lesson"
        subtitle="Our experienced tutor will assess your current language level, discuss your learning goals, and tailor the lesson to your needs."
      >
        {selectedTeacher && (
          <BookingForm
            teacher={selectedTeacher}
            onSuccessClose={() => setSelectedTeacher(null)}
          />
        )}
      </Modal>
    </div>
  );
};

export default TeachersPage;
