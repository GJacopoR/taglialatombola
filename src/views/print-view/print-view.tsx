import { useTranslation } from "react-i18next";
import panariello from "../../assets/images/panariello-560.webp";
import PageTransition from "../../assets/page-transition";
import BackButton from "../../components/back-button";
import Button from "../../components/button";
import type { CodedCards } from "../../assets/card-codes";
import classes from "./print-view.module.scss";

interface PrintViewProps {
  cardsPerSheet: number;
  cardsPerSheetOptions: number[];
  onCardsPerSheetChange: (cardsPerSheet: number) => void;
  onChangeClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onPrintClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onSheetsNumberChange: (sheetsNumber: number) => void;
  sheets: CodedCards[];
  sheetsNumber: number;
  sheetsNumberOptions: number[];
}

function PrintView({
  cardsPerSheet,
  cardsPerSheetOptions,
  onCardsPerSheetChange,
  onChangeClick,
  onPrintClick,
  onSheetsNumberChange,
  sheets,
  sheetsNumber,
  sheetsNumberOptions,
}: PrintViewProps): JSX.Element {
  const { t } = useTranslation();

  return (
    <PageTransition isDirectionBack={true}>
      <main className={classes.printContainer}>
        <section className={classes.controls}>
          <BackButton />

          <div className={classes.options}>
            <label>
              {t("printView.sheets")}
              <select
                onChange={(e) => onSheetsNumberChange(Number(e.target.value))}
                value={sheetsNumber}
              >
                {sheetsNumberOptions.map((option) => (
                  <option key={option + "_sheets"}>{option}</option>
                ))}
              </select>
            </label>

            <label>
              {t("printView.cardsPerSheet")}
              <select
                onChange={(e) => onCardsPerSheetChange(Number(e.target.value))}
                value={cardsPerSheet}
              >
                {cardsPerSheetOptions.map((option) => (
                  <option key={option + "_cards"}>{option}</option>
                ))}
              </select>
            </label>
          </div>

          <div className={classes.buttons}>
            <Button label={t("printView.printButton")} onClick={onPrintClick} />
            <Button label={t("printView.changeButton")} onClick={onChangeClick} />
          </div>

          <p className={classes.help}>{t("printView.submessage")}</p>
        </section>

        {sheets.map(({ cards, codes }, i) => (
          <article
            className={`${classes.sheet} ${
              cardsPerSheet < cardsPerSheetOptions[0] && classes.largeCardsSheet
            }`}
            key={i + "_sheet"}
          >
            <div className={classes.sheetBody}>
              <header className={classes.header}>
                <img alt="" src={panariello} />
                <h2>Taglialatombola</h2>
                <span>{t("printView.sheet", { SHEET: i + 1 })}</span>
              </header>

              {cards.map((card, j) => (
                <section className={classes.card} key={j + "_printed_card"}>
                  <div className={classes.numbers}>
                    {card.map((row, k) => (
                      <div className={classes.cardRow} key={k + "_printed_row"}>
                        {row.map(({ column, value }) => (
                          <span className={classes.box} key={column + "_printed_box"}>
                            {value || ""}
                          </span>
                        ))}
                      </div>
                    ))}
                  </div>

                  <span className={classes.code}>{codes[j]}</span>
                </section>
              ))}
            </div>
          </article>
        ))}
      </main>
    </PageTransition>
  );
}

export default PrintView;
