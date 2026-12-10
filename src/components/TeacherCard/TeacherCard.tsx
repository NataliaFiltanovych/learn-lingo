import React, { useState } from "react";
import { type Teacher } from "../../types/teacher";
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

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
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
    </article>
  );
};
