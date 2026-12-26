import SaveCardsModalComponent from "./save-cards-modal";
import { useAppSelector } from "../../slice/hooks";
import * as modal from "../../slice/modal-slice";
import { useAppDispatch } from "../../slice/hooks";
import { saveCards } from "../../assets/game-storage";

function SaveCardsModal() {
  const dispatch = useAppDispatch();

  const isModalOpen = useAppSelector(modal.selectOpenModal) === "save";

  const structure = useAppSelector((state) => state.player.cardsStructure);

  const handleClose = (): void => {
    dispatch(modal.close());
  };

  const handleSave = (): void => {
    saveCards(structure);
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
