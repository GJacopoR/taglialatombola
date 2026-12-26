import Button from "../button";
import Card from "../card";
import { AnimatePresence, motion } from "framer-motion";
import classes from "./verify-modal.module.scss";
import CloseButton from "../close-button";
import { useTranslation } from "react-i18next";
import { Prize } from "../../assets/prizes";
import { useModalAccessibility } from "../../assets/useModalAccessibility";
import { PlayerNumber } from "../../slice/player-slice";

interface VerifyModalProps {
  card?: PlayerNumber[][];
  code: string;
  isCodeWrong: boolean;
  isModalOpen: boolean;
  isPrizeAssigned: boolean;
  onAssign: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onClose: () => void;
  onCodeChange: (code: string) => void;
  prize?: Prize;
}

function VerifyModal({
  card,
  code,
  isCodeWrong,
  isModalOpen,
  isPrizeAssigned,
  onAssign,
  onClose,
  onCodeChange,
  prize,
}: VerifyModalProps) {
  const { t } = useTranslation();
  const modalRef = useModalAccessibility(isModalOpen, onClose);

  const prizeName: string = prize ? t(`commons.prizes.${prize}`) : "";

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
            aria-labelledby="verifyModalTitle"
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
            <CloseButton className={classes.closeButton} size="small" onClick={onClose} />

            <h4 className={classes.title} id="verifyModalTitle">
              {t("callerView.verifyModal.message")}
            </h4>

            {/* the numeric keyboard is enough, and the answer comes with the last digit */}
            <input
              aria-label={t("callerView.verifyModal.message")}
              autoComplete="off"
              className={classes.code}
              inputMode="numeric"
              onChange={(e) => onCodeChange(e.target.value)}
              placeholder="00000-00"
              type="text"
              value={code}
            />

            <div className={classes.result} role="status">
              {!card && (
                <p className={classes.subTitle}>
                  {t(
                    isCodeWrong
                      ? "callerView.verifyModal.wrongMessage"
                      : "callerView.verifyModal.submessage"
                  )}
                </p>
              )}

              {card && (
                <>
                  <p className={classes.prize}>
                    {prize
                      ? t("callerView.verifyModal.prizeMessage", { PRIZE: prizeName })
                      : t("callerView.verifyModal.noPrizeMessage")}
                  </p>
                  <Card cardStructure={card} isReadOnly />
                </>
              )}
            </div>

            {prize && !isPrizeAssigned && (
              <Button
                label={t("callerView.verifyModal.assignButton", { PRIZE: prizeName })}
                onClick={onAssign}
              />
            )}
            {prize && isPrizeAssigned && (
              <p className={classes.subTitle}>
                {t("callerView.verifyModal.assignedMessage", { PRIZE: prizeName })}
              </p>
            )}
          </motion.section>
        </aside>
      )}
    </AnimatePresence>
  );
}

export default VerifyModal;
