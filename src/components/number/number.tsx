import { useTranslation } from "react-i18next";
import { PlayerNumber } from "../../slice/player-slice";
import classes from "./number.module.scss";

interface NumberProps extends PlayerNumber {
  isReadOnly?: boolean;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onDoubleClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function Number({ checked, isReadOnly, onClick, onDoubleClick, value }: NumberProps) {
  const { t } = useTranslation();

  const className: string = `${classes.box} ${checked && classes.checkedBox}`;

  return isReadOnly ? (
    <div className={className}>
      <span>
        {value}
        {checked && <span className="visuallyHidden"> {t("callerView.called")}</span>}
      </span>
    </div>
  ) : (
    <button
      aria-pressed={checked}
      className={className}
      onClick={onClick}
      onDoubleClick={onDoubleClick}
    >
      <span>{value}</span>
    </button>
  );
}

export default Number;
