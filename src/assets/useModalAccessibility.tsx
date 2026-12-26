import { RefObject, useEffect, useRef } from "react";

const FOCUSABLE_ELEMENTS = "button:not([disabled]), select, input, a[href]";

// Keeps the keyboard inside the open modal, closes it with Esc and then gives the focus back to where it was
export const useModalAccessibility = (
  isModalOpen: boolean,
  onClose: () => void
): RefObject<HTMLElement> => {
  const modalRef = useRef<HTMLElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isModalOpen) return;

    const previousElement = document.activeElement as HTMLElement | null;
    const firstField = modalRef.current?.querySelector<HTMLElement>("input");
    (firstField || modalRef.current)?.focus();

    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") return onCloseRef.current();
      if (e.key !== "Tab" || !modalRef.current) return;

      const elements = modalRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_ELEMENTS);
      const first = elements[0];
      const last = elements[elements.length - 1];
      const isOutside = !modalRef.current.contains(document.activeElement);

      if (e.shiftKey && (document.activeElement === first || document.activeElement === modalRef.current || isOutside)) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && (document.activeElement === last || isOutside)) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousElement?.focus();
    };
  }, [isModalOpen]);

  return modalRef;
};
