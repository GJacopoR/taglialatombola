import { useTranslation } from "react-i18next";
import classes from "./prize-message.module.scss";
import { BestPrize } from "../../assets/prizes";

interface PrizeMessageProps {
  bestPrize?: BestPrize;
  isSingleCard: boolean;
}

function PrizeMessage({ bestPrize, isSingleCard }: PrizeMessageProps) {
  const { t } = useTranslation();

  return (
    <div className={classes.prizeMessageContainer} role="status">
      {bestPrize && (
        <p className={classes.prizeMessage}>
          {t(isSingleCard ? "playerView.prizeMessage" : "playerView.cardPrizeMessage", {
            CARD: bestPrize.card + 1,
            PRIZE: t(`commons.prizes.${bestPrize.prize}`),
          })}
        </p>
      )}
    </div>
  );
}

export default PrizeMessage;
