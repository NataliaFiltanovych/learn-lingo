import { useFavorites } from "../../context/useFavorites";
import { useAuth } from "../../context/useAuth";
import { TeacherCard } from "../../components/TeacherCard/TeacherCard";
import styles from "./FavoritesPage.module.css";

export default function FavoritesPage() {
  const { favorites, loadingFavorites } = useFavorites();
  const { isAuthenticated, loading: authLoading } = useAuth();

  if (authLoading || loadingFavorites) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.status}>Loading favorites...</p>
        </div>
      </section>
    );
  }

  if (!isAuthenticated) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <h1 className={styles.title}>Favorites</h1>
          <p className={styles.empty}>
            Please log in to view and manage your favorite teachers.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h1 className={styles.title}>Favorites</h1>

        {favorites.length === 0 ? (
          <p className={styles.empty}>
            You have no favorite teachers yet. Click the heart icon on any
            teacher card to save it here.
          </p>
        ) : (
          <ul className={styles.list}>
            {favorites.map((teacher) => (
              <li key={teacher.id} className={styles.item}>
                <TeacherCard teacher={teacher} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
