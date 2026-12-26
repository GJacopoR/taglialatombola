import PrizeMessageComponent from "./prize-message";
import { useAppSelector } from "../../slice/hooks";
import * as player from "../../slice/player-slice";
import { BestPrize, getBestPrize } from "../../assets/prizes";

function PrizeMessage() {
  const cardsStructure: player.PlayerNumber[][][] = useAppSelector(player.selectCardsStructure);

  const bestPrize: BestPrize | undefined = getBestPrize(cardsStructure);

  return <PrizeMessageComponent bestPrize={bestPrize} isSingleCard={cardsStructure.length === 1} />;
}

export default PrizeMessage;
