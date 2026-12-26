import { useTranslation } from "react-i18next";
import classes from "./prize-message.module.scss";
import { BestPrize } from "../../assets/prizes";

interface PrizeMessageProps {
  bestPrize?: BestPrize;
  code?: string;
  isCodeShown: boolean;
  isSingleCard: boolean;
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function PrizeMessage({ bestPrize, code, isCodeShown, isSingleCard, onClick }: PrizeMessageProps) {
  const { t } = useTranslation();

  const message: string = bestPrize
    ? t(isSingleCard ? "playerView.prizeMessage" : "playerView.cardPrizeMessage", {
        CARD: bestPrize.card + 1,
        PRIZE: t(`commons.prizes.${bestPrize.prize}`),
      })
    : "";

  return (
    <div className={classes.prizeMessageContainer} role="status">
      {bestPrize && !code && <p className={classes.prizeMessage}>{message}</p>}

      {bestPrize && code && (
        <button className={classes.prizeMessage} onClick={onClick}>
          {isCodeShown ? t("playerView.codeMessage", { CODE: code }) : message}
          {!isCodeShown && (
            <span className={classes.codeHint}>
              <span aria-hidden="true">#</span>
              <span className="visuallyHidden">{t("playerView.codeButton")}</span>
            </span>
          )}
        </button>
      )}
    </div>
  );
}

export default PrizeMessage;
