import { useRef } from "react";
import NumberComponent from "./number";
import { useAppDispatch } from "../../slice/hooks";
import * as player from "../../slice/player-slice";

// milliseconds between two taps to consider them a double one
const DOUBLE_TAP_DELAY = 350;

interface NumberProps extends player.PlayerNumber {
  isReadOnly?: boolean;
}

function Number({ checked, column, isReadOnly, value }: NumberProps) {
  const dispatch = useAppDispatch();
  const lastTap = useRef<number>(-DOUBLE_TAP_DELAY);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // iPhone doesn't always send the double click, so it's recognized from the time between the taps
    const isDoubleTap: boolean = e.timeStamp - lastTap.current < DOUBLE_TAP_DELAY;
    lastTap.current = e.timeStamp;

    // there's no double click with the keyboard (detail is 0), so there the same key checks and unchecks
    dispatch(
      checked && (isDoubleTap || e.detail === 0)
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
      isReadOnly={isReadOnly}
      value={value}
    />
  );
}

export default Number;
