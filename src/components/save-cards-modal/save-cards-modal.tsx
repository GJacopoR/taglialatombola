import { useTranslation } from "react-i18next";
import { useModalAccessibility } from "../../assets/useModalAccessibility";
import Button from "../button";
import CloseButton from "../close-button";
import classes from "./save-cards-modal.module.scss";
import { AnimatePresence, motion } from "framer-motion";

interface SaveCardsModalProps {
  isModalOpen: boolean;
  onClose: () => void;
  onSave: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function SaveCardsModal({ isModalOpen, onClose, onSave }: SaveCardsModalProps) {
  const { t } = useTranslation();
  const modalRef = useModalAccessibility(isModalOpen, onClose);

  return (
    <AnimatePresence>
      {isModalOpen && (
        <aside className={classes.modalContainer}>
          <motion.div
            className={classes.overlay}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          ></motion.div>

          <motion.section
            aria-labelledby="saveModalTitle"
            aria-modal="true"
            className={classes.modal}
            initial={{ translateY: 300, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            exit={{ translateY: 200, opacity: 0 }}
            ref={modalRef}
            role="dialog"
            tabIndex={-1}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <CloseButton
              className={classes.closeButton}
              size="small"
              onClick={onClose}
            />

            <header className={classes.header}>
              <h4 className={classes.title} id="saveModalTitle">
                {t("playerView.saveModal.saveMessage")}
              </h4>
              <p className={classes.subTitle}>
                {t("playerView.saveModal.saveSubmessage")}
              </p>
            </header>

            <div>
              <Button
                label={t("playerView.saveModal.saveButton")}
                onClick={onSave}
              />
              <Button label={t("commons.noBackButton")} onClick={onClose} />
            </div>
          </motion.section>
        </aside>
      )}
    </AnimatePresence>
  );
}

export default SaveCardsModal;
