import NumberComponent from "./number";
import { useAppDispatch } from "../../slice/hooks";
import * as player from "../../slice/player-slice";

function Number({ checked, column, value }: player.PlayerNumber) {
  const dispatch = useAppDispatch();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // there's no double click with the keyboard (detail is 0), so there the same key checks and unchecks
    dispatch(
      checked && e.detail === 0
        ? player.setNumberStateUnchecked(value)
        : player.setNumberStateChecked(value)
    );
  };

  const handleDoubleClick = () => {
    dispatch(player.setNumberStateUnchecked(value));
  };

  return (
    <NumberComponent
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      checked={checked}
      column={column}
      value={value}
    />
  );
}

export default Number;
