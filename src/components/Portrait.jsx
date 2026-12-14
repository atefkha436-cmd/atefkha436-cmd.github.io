import { CONFIG as C } from "../config.js";

const Portrait = ({ cls, src = C.assets.portrait }) =>
  src ? (
    <img className={cls} src={src} alt={C.name} />
  ) : (
    <div className={cls + " ph"} role="img" aria-label="Portrait placeholder">
      AK
    </div>
  );

export default Portrait;
