import SaveCardsModalComponent from "./save-cards-modal";
import { useAppSelector } from "../../slice/hooks";
import * as modal from "../../slice/modal-slice";
import * as player from "../../slice/player-slice";
import { useAppDispatch } from "../../slice/hooks";
import { saveCards } from "../../assets/game-storage";

function SaveCardsModal() {
  const dispatch = useAppDispatch();

  const isModalOpen = useAppSelector(modal.selectOpenModal) === "save";

  const cards = useAppSelector(player.selectCardsStructure);
  const codes = useAppSelector(player.selectCardsCodes);

  const handleClose = (): void => {
    dispatch(modal.close());
  };

  const handleSave = (): void => {
    saveCards({ cards, codes });
    dispatch(modal.close());
  };

  return (
    <SaveCardsModalComponent
      isModalOpen={isModalOpen}
      onClose={handleClose}
      onSave={handleSave}
    />
  );
}

export default SaveCardsModal;
