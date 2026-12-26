import { PlayerNumber } from "../../slice/player-slice";
import classes from "./number.module.scss";

interface NumberProps extends PlayerNumber {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onDoubleClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function Number({ checked, onClick, onDoubleClick, value }: NumberProps) {
  return (
    <div className={classes.boxContainer}>
      <button
        aria-pressed={checked}
        className={`${classes.label} ${checked && classes.checkedLabel}`}
        onClick={onClick}
        onDoubleClick={onDoubleClick}
      >
        {value}
      </button>

      <span
        aria-hidden="true"
        className={`${classes.fakeLabel} ${
          checked && classes.checkedFakeLabel
        }`}
      >
        {value}
      </span>
    </div>
  );
}

export default Number;
