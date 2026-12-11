import { get, ref, remove, set } from "firebase/database";
import { db } from "./firebase";
import type { Teacher } from "../types/teacher";

const userFavoritesRef = (userId: string) =>
  ref(db, `users/${userId}/favorites`);
const favoriteTeacherRef = (userId: string, teacherId: string) =>
  ref(db, `users/${userId}/favorites/${teacherId}`);

export const fetchUserFavorites = async (
  userId: string
): Promise<Teacher[]> => {
  const snapshot = await get(userFavoritesRef(userId));
  if (!snapshot.exists()) {
    return [];
  }

  const data = snapshot.val() as Record<string, Teacher>;
  return Object.entries(data).map(([key, value]) => ({
    ...value,
    id: value.id ?? key,
  }));
};

export const addFavoriteToFirebase = async (
  userId: string,
  teacher: Teacher
): Promise<void> => {
  await set(favoriteTeacherRef(userId, teacher.id), teacher);
};

export const removeFavoriteFromFirebase = async (
  userId: string,
  teacherId: string
): Promise<void> => {
  await remove(favoriteTeacherRef(userId, teacherId));
};
