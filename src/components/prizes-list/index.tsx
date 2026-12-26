import PrizesListComponent from "./prizes-list";
import { useAppDispatch, useAppSelector } from "../../slice/hooks";
import * as caller from "../../slice/caller-slice";
import { Prize } from "../../assets/prizes";

function PrizesList() {
  const dispatch = useAppDispatch();

  const assignedPrizes: Prize[] = useAppSelector(caller.selectAssignedPrizes);

  const handlePrizeClick = (prize: Prize): void => {
    dispatch(caller.switchPrize(prize));
  };

  return <PrizesListComponent assignedPrizes={assignedPrizes} onPrizeClick={handlePrizeClick} />;
}

export default PrizesList;
