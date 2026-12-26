import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import BackButton from "../../components/back-button";
import Button from "../../components/button";
import CallerCard from "../../components/caller-card";
import Panariello from "../../components/panariello";
import PrizesList from "../../components/prizes-list";
import SliderButton from "../../components/slider-button";
import { TombolaNumber } from "../../slice/caller-slice";
import classes from "./tv-view.module.scss";

interface TvViewProps {
  areNumbersOver: boolean;
  callerCards: number[][];
  controlsRef: React.RefObject<HTMLElement>;
  isAutoMode: boolean;
  isFullScreenAvailable: boolean;
  isIdle: boolean;
  lastMeaning?: string;
  lastTombolaNumber?: TombolaNumber;
  onAutoSwitchClick: () => void;
  onBackClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onCallClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onFullScreenClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onRepeatClick: (e: React.MouseEvent<HTMLButtonElement>) => void;
  previousNumbers: TombolaNumber[];
}

function TvView({
  areNumbersOver,
  callerCards,
  controlsRef,
  isAutoMode,
  isFullScreenAvailable,
  isIdle,
  lastMeaning,
  lastTombolaNumber,
  onAutoSwitchClick,
  onBackClick,
  onCallClick,
  onFullScreenClick,
  onRepeatClick,
  previousNumbers,
}: TvViewProps): JSX.Element {
  const { t } = useTranslation();

  return (
    <main className={`${classes.tvContainer} ${isIdle && classes.idle}`}>
      <section className={classes.numberSection}>
        <div className={classes.panarielloContainer}>
          {/* a new key at every number makes the animation start again */}
          <motion.article
            animate={{ scale: 1 }}
            aria-label={t("callerView.lastNumber")}
            className={classes.lastNumber}
            initial={{ scale: 0.6 }}
            key={lastTombolaNumber?.number}
            transition={{ bounce: 0.5, duration: 0.6, type: "spring" }}
          >
            {lastTombolaNumber?.number}
          </motion.article>

          <Panariello className={classes.panariello} />
        </div>

        <p className={classes.meaning}>
          {lastTombolaNumber && lastMeaning && (
            <>
              <span lang="nap">{lastTombolaNumber.smorfia_meaning}</span>
              <span>{lastMeaning}</span>
            </>
          )}
        </p>

        <ol aria-label={t("callerView.previousNumbers")} className={classes.previousNumbers}>
          {previousNumbers.map(({ number }) => (
            <li key={number}>{number}</li>
          ))}
        </ol>
      </section>

      <section className={classes.boardSection}>
        <div className={classes.board}>
          {callerCards.map((callerCard, i) => (
            <CallerCard callerCard={callerCard} key={"tv_card_" + i} />
          ))}
        </div>

        <PrizesList />
      </section>

      <nav className={classes.controls} ref={controlsRef}>
        <BackButton onClick={onBackClick} />
        <Button
          className={classes.button}
          disabled={areNumbersOver}
          label={t("callerView.callButton")}
          onClick={onCallClick}
        />
        <Button
          className={classes.button}
          disabled={!lastTombolaNumber}
          label={t("callerView.repeatButton")}
          onClick={onRepeatClick}
        />
        <SliderButton
          checkboxId={"tvAutoModeSwitch"}
          isChecked={isAutoMode}
          label={t("callerView.autoMode")}
          onSwitchClick={onAutoSwitchClick}
        />
        {isFullScreenAvailable && (
          <Button
            className={classes.button}
            label={t("callerView.fullScreen")}
            onClick={onFullScreenClick}
          />
        )}
      </nav>
    </main>
  );
}

export default TvView;
