import classes from "./loader.module.scss";
import Panariello from "src/assets/images/panariello-240.webp";

function Loader() {
  return <img src={Panariello} alt="" className={classes.panariello} />;
}

export default Loader;
