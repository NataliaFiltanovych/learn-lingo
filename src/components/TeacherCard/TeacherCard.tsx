import React from "react";
import { type Teacher } from "../../types/teacher";
import styles from "./TeacherCard.module.css";

interface TeacherCardProps {
  teacher: Teacher;
}

export const TeacherCard: React.FC<TeacherCardProps> = ({ teacher }) => {
  return (
    <div className={styles.teacherCard}>
      <div className={styles.teacherAvatarWrapper}>
        <img
          src={teacher.avatar_url}
          alt={`${teacher.name} ${teacher.surname}`}
          className={styles.teacherAvatar}
        />
        <span className={styles.onlineIndicator}></span>
      </div>

      <div className={styles.teacherInfo}>
        <div className={styles.teacherHeader}>
          <span className={styles.languagesLabel}>Languages</span>
          <h3 className={styles.teacherName}>
            {teacher.name} {teacher.surname}
          </h3>
        </div>

        <ul className={styles.teacherDetails}>
          <li>
            <strong>Speaks:</strong> {teacher.languages.join(", ")}
          </li>
          <li>
            <strong>Lesson Info:</strong> {teacher.lesson_info}
          </li>
          <li>
            <strong>Conditions:</strong> {teacher.conditions.join(", ")}
          </li>
          <li>
            <strong>Experience:</strong> {teacher.experience}
          </li>
        </ul>
      </div>

      <div className={styles.teacherSidebar}>
        <div className={styles.teacherStats}>
          <span>📖 Lessons done: {teacher.lessons_done}</span>
          <span>⭐ Rating: {teacher.rating}</span>
          <span>
            💰 Price / 1 hour:{" "}
            <span className={styles.price}>{teacher.price_per_hour}$</span>
          </span>
        </div>
        <button className={styles.bookLessonBtn}>Book trial lesson</button>
      </div>
    </div>
  );
};
