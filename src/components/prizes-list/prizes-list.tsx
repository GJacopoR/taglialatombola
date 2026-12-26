import { useTranslation } from "react-i18next";
import classes from "./prizes-list.module.scss";
import { Prize, PRIZES } from "../../assets/prizes";

interface PrizesListProps {
  assignedPrizes: Prize[];
  onPrizeClick: (prize: Prize) => void;
}

function PrizesList({ assignedPrizes, onPrizeClick }: PrizesListProps) {
  const { t } = useTranslation();

  return (
    <div aria-label={t("callerView.assignedPrizes")} className={classes.prizesList} role="group">
      {PRIZES.map((prize) => {
        const isAssigned: boolean = assignedPrizes.includes(prize);

        return (
          <button
            aria-pressed={isAssigned}
            className={`${classes.prize} ${isAssigned && classes.assignedPrize}`}
            key={prize}
            onClick={() => onPrizeClick(prize)}
          >
            {t(`commons.prizes.${prize}`)}
          </button>
        );
      })}
    </div>
  );
}

export default PrizesList;
