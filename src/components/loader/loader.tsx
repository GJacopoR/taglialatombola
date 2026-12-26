import classes from "./loader.module.scss";
import Panariello from "src/assets/images/panariello.webp";

function Loader() {
  return <img src={Panariello} alt="" className={classes.panariello} />;
}

export default Loader;
