import { PlayerNumber } from "../../slice/player-slice";
import classes from "./number.module.scss";

interface NumberProps extends PlayerNumber {
  onClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onDoubleClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function Number({ checked, onClick, onDoubleClick, value }: NumberProps) {
  return (
    <button
      aria-pressed={checked}
      className={`${classes.box} ${checked && classes.checkedBox}`}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      <span>{value}</span>
    </button>
  );
}

export default Number;
