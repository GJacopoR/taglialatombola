import classes from "./panariello.module.scss";
import largePanariello from "../../assets/images/panariello-560.webp";
import panariello from "../../assets/images/panariello-240.webp";

interface PanarielloProps {
  className?: string;
  imageRef: React.RefObject<HTMLImageElement>;
}

function Panariello({ className, imageRef }: PanarielloProps) {
  return (
    <img
      alt=""
      className={`${classes.panariello} ${className && className}`}
      ref={imageRef}
      sizes="(min-width: 1024px) 20vh, 80px"
      src={panariello}
      srcSet={`${panariello} 240w, ${largePanariello} 560w`}
    />
  );
}

export default Panariello;
