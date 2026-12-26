import Button from "../button";
import { useTranslation } from "react-i18next";
import classes from "./close-button.module.scss";

interface CloseButtonProps {
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  size?: "small" | "large";
}

function CloseButton({
  className,
  onClick,
  size,
}: CloseButtonProps): JSX.Element {
  const { t } = useTranslation();

  return (
    <Button
      ariaLabel={t("commons.close")}
      className={`${classes.closeButton} ${size && classes[size + "Button"]} ${
        className && className
      }`}
      label="×"
      onClick={onClick}
    />
  );
}

export default CloseButton;
