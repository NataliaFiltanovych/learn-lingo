import React, { useEffect, useState } from "react";
import type { Teacher } from "../types/teacher";
import {
  addFavoriteToFirebase,
  fetchUserFavorites,
  removeFavoriteFromFirebase,
} from "../services/favoritesApi";
import { Modal } from "../components/Modal/Modal";
import { FavoritesContext } from "./useFavorites";
import { useAuth } from "./useAuth";

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { userId } = useAuth();

  const [rawFavorites, setRawFavorites] = useState<Teacher[]>([]);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [authNoticeOpen, setAuthNoticeOpen] = useState(false);

  const favorites = userId ? rawFavorites : [];
  const loadingFavorites = Boolean(userId) && loadedUserId !== userId;

  useEffect(() => {
    if (!userId) {
      return;
    }

    let isActive = true;

    const loadFavorites = async () => {
      try {
        const items = await fetchUserFavorites(userId);
        if (isActive) {
          setRawFavorites(items);
          setLoadedUserId(userId);
        }
      } catch (error) {
        console.error("Error loading user favorites:", error);
        if (isActive) {
          setRawFavorites([]);
          setLoadedUserId(userId);
        }
      }
    };

    void loadFavorites();

    return () => {
      isActive = false;
    };
  }, [userId]);

  const isFavorite = (teacherId: string): boolean => {
    if (!userId) return false;
    return rawFavorites.some((item) => item.id === teacherId);
  };

  const toggleFavorite = async (teacher: Teacher): Promise<boolean> => {
    if (!userId) {
      setAuthNoticeOpen(true);
      return false;
    }

    if (!teacher.id) {
      console.error("Cannot toggle favorite: teacher.id is missing");
      return false;
    }

    const alreadyFavorite = rawFavorites.some((item) => item.id === teacher.id);
    const previousFavorites = rawFavorites;

    setRawFavorites((prev) =>
      alreadyFavorite
        ? prev.filter((item) => item.id !== teacher.id)
        : [...prev, teacher]
    );
    setLoadedUserId(userId);

    try {
      if (alreadyFavorite) {
        await removeFavoriteFromFirebase(userId, teacher.id);
      } else {
        await addFavoriteToFirebase(userId, teacher);
      }
      return true;
    } catch (error) {
      console.error("Error updating favorites in Firebase:", error);
      setRawFavorites(previousFavorites);
      return false;
    }
  };

  const closeAuthNotice = () => setAuthNoticeOpen(false);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loadingFavorites,
        isFavorite,
        toggleFavorite,
        authNoticeOpen,
        closeAuthNotice,
      }}
    >
      {children}

      <Modal
        isOpen={authNoticeOpen}
        onClose={closeAuthNotice}
        title="Authorization required"
        subtitle="This feature is available only for authorized users. Please log in or register to save teachers to favorites."
      >
        <button type="button" onClick={closeAuthNotice}>
          Got it
        </button>
      </Modal>
    </FavoritesContext.Provider>
  );
};
