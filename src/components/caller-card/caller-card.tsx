import classes from "./caller-card.module.scss";
import * as caller from "../../slice/caller-slice";
import { useTranslation } from "react-i18next";

interface CallerCardProps {
  boxes: number[];
  history: caller.TombolaNumber[];
}

function CallerCard({ boxes, history }: CallerCardProps) {
  const { t } = useTranslation();

  return (
    <section className={classes.card}>
      {boxes.map((box) => {
        const isChecked: boolean = history.some((tombolaNumber) => tombolaNumber.number === box);

        return (
          <div className={classes.boxContainer} key={box + "_box"}>
            <span className={`${classes.boxLabel} ${isChecked && classes.boxLabelChecked}`}>
              <p>
                {box}
                {isChecked && <span className="visuallyHidden"> {t("callerView.called")}</span>}
              </p>
            </span>
          </div>
        );
      })}
    </section>
  );
}

export default CallerCard;
