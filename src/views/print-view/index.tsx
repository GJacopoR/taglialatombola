import PrintViewComponent from "./print-view";
import { useState } from "react";
import { CodedCards, createCards } from "../../assets/card-codes";
import { CARDS_PER_STRIP } from "../../assets/card-generator";

const SHEETS_NUMBERS: number[] = [1, 2, 3, 4, 5, 6, 8, 10];

// six cards are a whole strip, with all the ninety numbers; three are larger and easier to read
const CARDS_PER_SHEET: number[] = [CARDS_PER_STRIP, CARDS_PER_STRIP / 2];

const MAX_CARDS: number = Math.max(...SHEETS_NUMBERS) * CARDS_PER_STRIP;

const createStrips = (): CodedCards => {
  const strips: CodedCards[] = Array.from({ length: MAX_CARDS / CARDS_PER_STRIP }, () =>
    createCards(CARDS_PER_STRIP)
  );

  return {
    cards: strips.flatMap((strip) => strip.cards),
    codes: strips.flatMap((strip) => strip.codes),
  };
};

function PrintView() {
  // the cards are all created at once, so that changing the options doesn't change the numbers
  const [{ cards, codes }, setCards] = useState<CodedCards>(createStrips);
  const [cardsPerSheet, setCardsPerSheet] = useState<number>(CARDS_PER_SHEET[0]);
  const [sheetsNumber, setSheetsNumber] = useState<number>(SHEETS_NUMBERS[0]);

  const sheets: CodedCards[] = Array.from({ length: sheetsNumber }, (_, i) => ({
    cards: cards.slice(i * cardsPerSheet, (i + 1) * cardsPerSheet),
    codes: codes.slice(i * cardsPerSheet, (i + 1) * cardsPerSheet),
  }));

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
