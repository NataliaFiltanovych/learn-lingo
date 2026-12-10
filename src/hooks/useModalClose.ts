import React, { useEffect } from "react";

interface UseModalCloseOptions {
  isOpen: boolean;
  onClose: () => void;
}

export const useModalClose = ({ isOpen, onClose }: UseModalCloseOptions) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return { handleBackdropClick };
};
