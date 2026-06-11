"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { AnimatePresence } from "framer-motion";

import BookingModal from "../modals/BookingModal";
import GalleryModal from "../modals/GalleryModal";
import ReviewModal from "../modals/ReviewModal";

type ModalType = "booking" | "gallery" | "review" | null;

interface ModalContextProps {
  activeModal: ModalType;
  openModal: (type: ModalType) => void;
  closeModal: () => void;
}

const ModalContext = createContext<ModalContextProps | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const openModal = (type: ModalType) => setActiveModal(type);
  const closeModal = () => setActiveModal(null);

  return (
    <ModalContext.Provider value={{ activeModal, openModal, closeModal }}>
      {children}
      <AnimatePresence>
        {activeModal === "booking" && <BookingModal key="booking" onClose={closeModal} />}
        {activeModal === "gallery" && <GalleryModal key="gallery" onClose={closeModal} />}
        {activeModal === "review" && <ReviewModal key="review" onClose={closeModal} />}
      </AnimatePresence>
    </ModalContext.Provider>
  );
}

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used within ModalProvider");
  return context;
};
