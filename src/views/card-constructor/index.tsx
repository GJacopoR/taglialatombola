import CardConstructorComponent from "./card-constructor";
import { useEffect, useState } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../slice/hooks";
import * as caller from "../../slice/caller-slice";
import * as player from "../../slice/player-slice";
import {
  CARDS_PER_STRIP,
  getCardStructure,
  getNumbersOfColumn,
  isCardValid,
  NUMBERS_PER_ROW,
} from "../../assets/card-generator";

const emptyCard: player.PlayerNumber[][] = getCardStructure([]);

const isCardEmpty = (card: player.PlayerNumber[][]): boolean =>
  card.flat().every((number) => !number.value);

function CardConstructor() {
  const dispatch = useAppDispatch();
  const navigate: NavigateFunction = useNavigate();

  const [cards, setCards] = useState<player.PlayerNumber[][][]>([]);
  const [currentCard, setCurrentCard] = useState<player.PlayerNumber[][]>(emptyCard);

  const isCallerGameOngoing: boolean = useAppSelector(caller.selectIsCallerGameOngoing);
  const isPlayerGameOngoing: boolean = useAppSelector(player.selectIsPlayerGameOngoing);

  // an ongoing game has to be ended from the home page before creating new cards
  useEffect(() => {
    (isCallerGameOngoing || isPlayerGameOngoing) && navigate("/", { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isCurrentCardValid: boolean = isCardValid(currentCard);

  const getAvailableNumbers = (row: number, column: number): number[] => {
    const { value } = currentCard[row][column - 1];
    const isRowFull: boolean =
      currentCard[row].filter((number) => number.value).length === NUMBERS_PER_ROW;

    if (isRowFull && !value) return [];

    return getNumbersOfColumn(column).filter(
      (number) =>
        number === value || !currentCard.some((cardRow) => cardRow[column - 1].value === number)
    );
  };

  const handleNumberChange = (row: number, column: number, value: number): void => {
    setCurrentCard(
      currentCard.map((cardRow, i) =>
        cardRow.map((number) =>
          i === row && number.column === column ? { ...number, value } : number
        )
      )
    );
  };

  const handleAdd = (): void => {
    setCards([...cards, currentCard]);
    setCurrentCard(emptyCard);
  };

  const handlePlay = (): void => {
    const chosenCards = isCurrentCardValid ? [...cards, currentCard] : cards;

    // these numbers come from the player, so there is no code that can create them again
    dispatch(player.setSavedNumbers({ cards: chosenCards, codes: chosenCards.map(() => "") }));
    navigate("/player", { replace: true });
  };

  return (
    <CardConstructorComponent
      canAdd={isCurrentCardValid && cards.length < CARDS_PER_STRIP - 1}
      canPlay={isCurrentCardValid || (cards.length > 0 && isCardEmpty(currentCard))}
      card={currentCard}
      cardNumber={cards.length + 1}
      getAvailableNumbers={getAvailableNumbers}
      onAddClick={handleAdd}
      onNumberChange={handleNumberChange}
      onPlayClick={handlePlay}
    />
  );
}

export default CardConstructor;
