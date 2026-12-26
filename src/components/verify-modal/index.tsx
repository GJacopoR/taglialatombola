import { useEffect, useState } from "react";
import VerifyModalComponent from "./verify-modal";
import { useAppDispatch, useAppSelector } from "../../slice/hooks";
import * as caller from "../../slice/caller-slice";
import * as modal from "../../slice/modal-slice";
import { PlayerNumber } from "../../slice/player-slice";
import { CODE_DIGITS, formatCode, getCardFromCode, isCodeComplete } from "../../assets/card-codes";
import { getBestPrize, Prize } from "../../assets/prizes";

function VerifyModal() {
  const dispatch = useAppDispatch();

  const [code, setCode] = useState<string>("");

  const assignedPrizes: Prize[] = useAppSelector(caller.selectAssignedPrizes);
  const history: caller.TombolaNumber[] = useAppSelector(caller.selectHistory);
  const isModalOpen: boolean = useAppSelector(modal.selectOpenModal) === "verify";

  useEffect(() => {
    isModalOpen && setCode("");
  }, [isModalOpen]);

  // the card is checked against the called numbers, whatever the player has marked
  const card: PlayerNumber[][] | undefined = getCardFromCode(code)?.map((row) =>
    row.map((number) => ({
      ...number,
      checked: history.some((tombolaNumber) => tombolaNumber.number === number.value),
    }))
  );

  const prize: Prize | undefined = card && getBestPrize([card])?.prize;

  const handleAssign = (): void => {
    prize && dispatch(caller.switchPrize(prize));
    dispatch(modal.close());
  };

  const handleClose = (): void => {
    dispatch(modal.close());
  };

  const handleCodeChange = (newCode: string): void => {
    const digits: string = newCode.replace(/\D/g, "");

    // after a complete code the next digit starts another one, without having to delete anything
    setCode(formatCode(digits.length > CODE_DIGITS ? digits.substring(CODE_DIGITS) : digits));
  };

  return (
    <VerifyModalComponent
      card={card}
      code={code}
      isCodeWrong={isCodeComplete(code) && !card}
      isModalOpen={isModalOpen}
      isPrizeAssigned={!!prize && assignedPrizes.includes(prize)}
      onAssign={handleAssign}
      onClose={handleClose}
      onCodeChange={handleCodeChange}
      prize={prize}
    />
  );
}

export default VerifyModal;
