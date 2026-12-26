import { useTranslation } from "react-i18next";
import BackButton from "../../components/back-button";
import Button from "../../components/button";
import PageTransition from "../../assets/page-transition";
import { PlayerNumber } from "../../slice/player-slice";
import classes from "./card-constructor.module.scss";

interface CardConstructorProps {
  canAdd: boolean;
  canPlay: boolean;
  card: PlayerNumber[][];
  cardNumber: number;
  getAvailableNumbers: (row: number, column: number) => number[];
  onAddClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onNumberChange: (row: number, column: number, value: number) => void;
  onPlayClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function CardConstructor({
  canAdd,
  canPlay,
  card,
  cardNumber,
  getAvailableNumbers,
  onAddClick,
  onNumberChange,
  onPlayClick,
}: CardConstructorProps): JSX.Element {
  const { t } = useTranslation();

  return (
    <PageTransition isDirectionBack={true}>
      <main className={classes.constructorContainer}>
        <BackButton />

        <header className={classes.header}>
          <h2>{t("constructorView.message", { CARD: cardNumber })}</h2>
          <p>{t("constructorView.submessage")}</p>
        </header>

        <section className={classes.card}>
          {card.map((row, i) => (
            <div className={classes.cardRow} key={i + "_constructor_row"}>
              {row.map(({ column, value }) => {
                const availableNumbers: number[] = getAvailableNumbers(i, column);

                return (
                  <select
                    aria-label={t("constructorView.boxLabel", { COLUMN: column, ROW: i + 1 })}
                    className={classes.box}
                    disabled={!availableNumbers.length}
                    key={column + "_constructor_box"}
                    onChange={(e) => onNumberChange(i, column, Number(e.target.value))}
                    value={value}
                  >
                    <option value={0}></option>
                    {availableNumbers.map((number) => (
                      <option key={number + "_option"} value={number}>
                        {number}
                      </option>
                    ))}
                  </select>
                );
              })}
            </div>
          ))}
        </section>

        <div>
          <Button
            disabled={!canAdd}
            label={t("constructorView.addButton")}
            onClick={onAddClick}
          />
          <Button
            disabled={!canPlay}
            label={t("constructorView.playButton")}
            onClick={onPlayClick}
          />
        </div>
      </main>
    </PageTransition>
  );
}

export default CardConstructor;
