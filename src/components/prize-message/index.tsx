import { useState } from "react";
import PrizeMessageComponent from "./prize-message";
import { useAppSelector } from "../../slice/hooks";
import * as player from "../../slice/player-slice";
import { BestPrize, getBestPrize } from "../../assets/prizes";

function PrizeMessage() {
  const cardsCodes: string[] = useAppSelector(player.selectCardsCodes);
  const cardsStructure: player.PlayerNumber[][][] = useAppSelector(player.selectCardsStructure);

  const bestPrize: BestPrize | undefined = getBestPrize(cardsStructure);
  const code: string | undefined = bestPrize && cardsCodes[bestPrize.card];

  // the code is shown only to who asks for it, and it goes away by itself at the next prize
  const [shownCode, setShownCode] = useState<string>("");
  const currentCode: string = `${bestPrize?.prize}_${code}`;

  const handleClick = (): void => {
    setShownCode(shownCode === currentCode ? "" : currentCode);
  };

  return (
    <PrizeMessageComponent
      bestPrize={bestPrize}
      code={code}
      isCodeShown={shownCode === currentCode}
      isSingleCard={cardsStructure.length === 1}
      onClick={handleClick}
    />
  );
}

export default PrizeMessage;
