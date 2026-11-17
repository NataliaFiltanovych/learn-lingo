import React, { useEffect, useState } from "react";
import { fetchTeachers } from "../../services/teachersApi";
import { TeacherCard } from "../../components/TeacherCard/TeacherCard";
import { type Teacher } from "../../types/teacher";
import styles from "./TeachersPage.module.css";

const CARDS_PER_PAGE = 4;

export const TeachersPage: React.FC = () => {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [visibleCount, setVisibleCount] = useState<number>(CARDS_PER_PAGE);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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

  const displayedTeachers = teachers.slice(0, visibleCount);

  return (
    <div className={`${styles.teachersPage} container`}>
      <div className={styles.teachersList}>
        {displayedTeachers.map((teacher) => (
          <TeacherCard key={teacher.id} teacher={teacher} />
        ))}
      </div>

      {visibleCount < teachers.length && (
        <button className={styles.loadMoreBtn} onClick={handleLoadMore}>
          Load more
        </button>
      )}
    </div>
  );
};

export default TeachersPage;
