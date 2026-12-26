import PrintViewComponent from "./print-view";
import { useState } from "react";
import { CARDS_PER_STRIP, createCards } from "../../assets/card-generator";
import { PlayerNumber } from "../../slice/player-slice";

const SHEETS_NUMBERS: number[] = [1, 2, 3, 4, 5, 6, 8, 10];

// six cards are a whole strip, with all the ninety numbers; three are larger and easier to read
const CARDS_PER_SHEET: number[] = [CARDS_PER_STRIP, CARDS_PER_STRIP / 2];

const MAX_CARDS: number = Math.max(...SHEETS_NUMBERS) * CARDS_PER_STRIP;

const createStrips = (): PlayerNumber[][][] =>
  Array.from({ length: MAX_CARDS / CARDS_PER_STRIP }, () => createCards(CARDS_PER_STRIP)).flat();

function PrintView() {
  // the cards are all created at once, so that changing the options doesn't change the numbers
  const [cards, setCards] = useState<PlayerNumber[][][]>(createStrips);
  const [cardsPerSheet, setCardsPerSheet] = useState<number>(CARDS_PER_SHEET[0]);
  const [sheetsNumber, setSheetsNumber] = useState<number>(SHEETS_NUMBERS[0]);

  const sheets: PlayerNumber[][][][] = Array.from({ length: sheetsNumber }, (_, i) =>
    cards.slice(i * cardsPerSheet, (i + 1) * cardsPerSheet)
  );

  const handleChange = (): void => {
    setCards(createStrips());
  };

  const handlePrint = (): void => {
    window.print();
  };

  return (
    <PrintViewComponent
      cardsPerSheet={cardsPerSheet}
      cardsPerSheetOptions={CARDS_PER_SHEET}
      onCardsPerSheetChange={setCardsPerSheet}
      onChangeClick={handleChange}
      onPrintClick={handlePrint}
      onSheetsNumberChange={setSheetsNumber}
      sheets={sheets}
      sheetsNumber={sheetsNumber}
      sheetsNumberOptions={SHEETS_NUMBERS}
    />
  );
}

export default PrintView;
