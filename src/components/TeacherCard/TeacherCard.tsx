import React, { useState } from "react";
import { type Teacher } from "../../types/teacher";
import { useFavorites } from "../../context/useFavorites";
import styles from "./TeacherCard.module.css";

interface TeacherCardProps {
  teacher: Teacher;
  onBookLesson?: (teacher: Teacher) => void;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({
  teacher,
  onBookLesson,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(teacher.id);

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  const handleHeartClick = () => {
    void toggleFavorite(teacher);
  };

  return (
    <article className={styles.teacherCard}>
      <div className={styles.avatarWrapper}>
        <img
          src={teacher.avatar_url}
          alt={`${teacher.name} ${teacher.surname}`}
          className={styles.avatar}
        />
        <span className={styles.onlineDot} />
      </div>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <div>
            <p className={styles.label}>Languages</p>
            <h3 className={styles.name}>
              {teacher.name} {teacher.surname}
            </h3>
          </div>

          <ul className={styles.stats}>
            <li>Lessons online</li>
            <li>Lessons done: {teacher.lessons_done}</li>
            <li>Rating: {teacher.rating}</li>
            <li>
              Price / 1 hour:{" "}
              <span className={styles.price}>{teacher.price_per_hour}$</span>
            </li>
          </ul>
        </div>

        <ul className={styles.metaList}>
          <li>
            <span className={styles.metaLabel}>Speaks:</span>{" "}
            <span className={styles.underlined}>
              {teacher.languages.join(", ")}
            </span>
          </li>
          <li>
            <span className={styles.metaLabel}>Lesson Info:</span>{" "}
            {teacher.lesson_info}
          </li>
          <li>
            <span className={styles.metaLabel}>Conditions:</span>{" "}
            {teacher.conditions.join(" ")}
          </li>
        </ul>

        {!isExpanded && (
          <button
            type="button"
            onClick={handleToggleExpand}
            className={styles.readMoreBtn}
          >
            Read more
          </button>
        )}

        {isExpanded && (
          <div className={styles.expandedBlock}>
            {teacher.experience && (
              <p className={styles.experience}>{teacher.experience}</p>
            )}

            {Array.isArray(teacher.reviews) && teacher.reviews.length > 0 && (
              <ul className={styles.reviewsList}>
                {teacher.reviews.map((review, index) => (
                  <li
                    key={`${review.reviewer_name}-${index}`}
                    className={styles.reviewItem}
                  >
                    <div className={styles.reviewHeader}>
                      <span className={styles.reviewerName}>
                        {review.reviewer_name}
                      </span>
                      <span className={styles.reviewRating}>
                        ★ {review.reviewer_rating}
                      </span>
                    </div>
                    <p className={styles.reviewComment}>{review.comment}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {Array.isArray(teacher.levels) && teacher.levels.length > 0 && (
          <ul className={styles.levelsList}>
            {teacher.levels.map((level) => (
              <li key={level} className={styles.levelBadge}>
                #{level}
              </li>
            ))}
          </ul>
        )}

        {isExpanded && (
          <button
            type="button"
            onClick={() => onBookLesson?.(teacher)}
            className={styles.bookBtn}
          >
            Book trial lesson
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={handleHeartClick}
        aria-label={
          favorite
            ? "Remove teacher from favorites"
            : "Add teacher to favorites"
        }
        aria-pressed={favorite}
        className={`${styles.heartBtn} ${
          favorite ? styles.heartBtnActive : ""
        }`}
      >
        <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
          <path d="M13 22.3l-1.6-1.45C5.7 15.7 2 12.35 2 8.2 2 4.85 4.65 2.2 8 2.2c1.9 0 3.75.9 4.95 2.3C14.15 3.1 16 2.2 17.9 2.2c3.35 0 6 2.65 6 6 0 4.15-3.7 7.5-9.4 12.65L13 22.3z" />
        </svg>
      </button>
    </article>
  );
};
