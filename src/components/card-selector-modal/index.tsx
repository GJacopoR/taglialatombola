import { useMemo } from "react";
import CardSelectorModalComponent from "./card-selector-modal";
import { useAppSelector } from "../../slice/hooks";
import * as modal from "../../slice/modal-slice";
import * as player from "../../slice/player-slice";
import { useAppDispatch } from "../../slice/hooks";
import type { CodedCards } from "../../assets/card-codes";
import { loadCards } from "../../assets/game-storage";
import { NavigateFunction, useNavigate } from "react-router-dom";

function CardSelectorModal() {
  const dispatch = useAppDispatch();
  const navigate: NavigateFunction = useNavigate();

  const bodySelectionContent: modal.BodySelectionContent = useAppSelector(
    modal.selectBodySelectionContent
  );

  const isModalOpen: boolean = useAppSelector(modal.selectOpenModal) === "cards";

  const savedCards: CodedCards | undefined = useMemo(
    () => (isModalOpen ? loadCards() : undefined),
    [isModalOpen]
  );

  const handleBack = (): void => {
    dispatch(modal.setBodySelectionContent("options"));
  };

  const handleClose = (): void => {
    dispatch(modal.close());
  };

  const handleChooseNumbers = (): void => {
    navigate("/constructor");
  };

  const handleLoad = (): void => {
    if (!savedCards) return;

    dispatch(player.setSavedNumbers(savedCards));
    navigate("/player");
  };

  const handleNewCardsClick = (): void => {
    dispatch(modal.setBodySelectionContent("new"));
  };

  const handleNewCardsNumberClick = (cardsNumber: number): void => {
    dispatch(player.setRandomNumbers(cardsNumber));
    navigate("/player");
  };

  return (
    <CardSelectorModalComponent
      areCardsSaved={!!savedCards}
      bodySelectionContent={bodySelectionContent}
      isModalOpen={isModalOpen}
      onBack={handleBack}
      onChooseNumbers={handleChooseNumbers}
      onClose={handleClose}
      onLoad={handleLoad}
      onNewCardsClick={handleNewCardsClick}
      onNewCardsNumberClick={handleNewCardsNumberClick}
    />
  );
}

export default CardSelectorModal;
