import { createContext, useContext } from "react";
import type { Teacher } from "../types/teacher";

export interface FavoritesContextValue {
  favorites: Teacher[];
  loadingFavorites: boolean;
  isFavorite: (teacherId: string) => boolean;
  toggleFavorite: (teacher: Teacher) => Promise<boolean>;
  authNoticeOpen: boolean;
  closeAuthNotice: () => void;
}

export const FavoritesContext = createContext<
  FavoritesContextValue | undefined
>(undefined);

export const useFavorites = (): FavoritesContextValue => {
  const ctx = useContext(FavoritesContext);
  if (!ctx) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }
  return ctx;
};
