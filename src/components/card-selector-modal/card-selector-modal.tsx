import BackButton from "../back-button";
import Button from "../button";
import classes from "./card-selector-modal.module.scss";
import { AnimatePresence, motion } from "framer-motion";
import CloseButton from "../close-button";
import { useTranslation } from "react-i18next";
import { TFunction } from "i18next";
import { useModalAccessibility } from "../../assets/useModalAccessibility";
import { CARDS_PER_STRIP } from "../../assets/card-generator";
import { BodySelectionContent } from "../../slice/modal-slice";

interface CardSelectorModalProps {
  areCardsSaved: boolean;
  bodySelectionContent: BodySelectionContent;
  isModalOpen: boolean;
  onBack: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onChooseNumbers: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onClose: () => void;
  onLoad: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onNewCardsClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onNewCardsNumberClick: (cardsNumber: number) => void;
}

function CardSelectorModal({
  areCardsSaved,
  bodySelectionContent,
  isModalOpen,
  onBack,
  onChooseNumbers,
  onClose,
  onLoad,
  onNewCardsClick,
  onNewCardsNumberClick,
}: CardSelectorModalProps): JSX.Element {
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
            aria-labelledby="cardsModalTitle"
            aria-modal="true"
            className={classes.modal}
            initial={{ translateY: 300, opacity: 0 }}
            animate={{ translateY: 0, opacity: 1 }}
            exit={{ translateY: 100, opacity: 0 }}
            ref={modalRef}
            role="dialog"
            tabIndex={-1}
            transition={{ duration: 0.5, type: "spring" }}
          >
            {bodySelectionContent !== "options" && (
              <BackButton
                className={classes.backButton}
                onClick={onBack}
                size="small"
              />
            )}

            <CloseButton
              className={classes.closeButton}
              size="small"
              onClick={onClose}
            />

            {getBodyContent(
              areCardsSaved,
              bodySelectionContent,
              onChooseNumbers,
              onLoad,
              onNewCardsClick,
              onNewCardsNumberClick,
              t
            )}
          </motion.section>
        </aside>
      )}
    </AnimatePresence>
  );
}

export default CardSelectorModal;

function getBodyContent(
  areCardsSaved: boolean,
  bodySelectionContent: BodySelectionContent,
  onChooseNumbers: (e: React.MouseEvent<HTMLButtonElement>) => void,
  onLoad: (e: React.MouseEvent<HTMLButtonElement>) => void,
  onNewCardsClick: (e: React.MouseEvent<HTMLButtonElement>) => void,
  onNewCardsNumberClick: (cardsNumber: number) => void,
  t: TFunction<"translation", undefined>
): JSX.Element {
  switch (bodySelectionContent) {
    case "new":
      return (
        <section className={classes.modalBody}>
          <header className={classes.header} id="cardsModalTitle">
            {t("home.cardSelectorModal.newCardsMessage")}
          </header>

          <div className={classes.cardsNumberSelectorContainer}>
            {Array.from({ length: CARDS_PER_STRIP }, (_, i) => i + 1).map(
              (cardsNumber) => (
                <Button
                  className={classes.cardsNumberButton}
                  key={cardsNumber + "_card_per_player"}
                  label={String(cardsNumber)}
                  onClick={() => onNewCardsNumberClick(cardsNumber)}
                />
              )
            )}
          </div>
        </section>
      );

    default:
      return (
        <section className={classes.modalBody}>
          <header className={classes.header} id="cardsModalTitle">
            {t("home.cardSelectorModal.baseMessage")}
          </header>

          <div className={classes.defaultContent}>
            <Button
              label={t("home.cardSelectorModal.newCardsButton")}
              onClick={onNewCardsClick}
            />
            <Button
              label={t("home.cardSelectorModal.loadCardsButton")}
              disabled={!areCardsSaved}
              onClick={onLoad}
            />
            <Button
              label={t("home.cardSelectorModal.chooseCardsButton")}
              onClick={onChooseNumbers}
            />
          </div>
        </section>
      );
  }
}
