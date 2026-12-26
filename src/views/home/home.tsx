import classes from "./home.module.scss";
import CardSelectorModal from "../../components/card-selector-modal";
import Button from "src/components/button";
import PageTransition from "../../assets/page-transition";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import LanguageSelector from "src/components/language-selector";
import Header from "src/components/header";

interface HomeComponentProps {
  isCallerGameOngoing: boolean;
  isPlayerGameOngoing: boolean;
  onCallerStart: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onEndCallerGame: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onEndPlayerGame: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onGameReturn: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onModalOpen: (e: React.MouseEvent<HTMLButtonElement>) => void;
  onPrintStart: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

function Home({
  isCallerGameOngoing,
  isPlayerGameOngoing,
  onCallerStart,
  onEndCallerGame,
  onEndPlayerGame,
  onGameReturn,
  onModalOpen,
  onPrintStart,
}: HomeComponentProps): JSX.Element {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <main>
        <header>
          <Header />
        </header>

        <div className={classes.bodyContainer}>
          <section className={classes.startGameSection}>
            <section className={classes.buttons}>
              <Button
                className={classes.button}
                disabled={isCallerGameOngoing || isPlayerGameOngoing}
                label={t("home.callerButton")}
                onClick={onCallerStart}
              />

              <Button
                className={classes.button}
                disabled={isCallerGameOngoing || isPlayerGameOngoing}
                label={t("home.playerButton")}
                onClick={onModalOpen}
              />

              <Button
                className={classes.button}
                label={t("home.printButton")}
                onClick={onPrintStart}
              />
            </section>

            <LanguageSelector />
          </section>

          <AnimatePresence>
            {(isCallerGameOngoing || isPlayerGameOngoing) &&
              !window.location.pathname.includes("player") && (
                <motion.section
                  className={classes.ongoingGameSection}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <header>
                    <svg aria-hidden="true" fill="#ff0000" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
                      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        <path
                          d="M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16zm0-2A6 6 0 1 1 8 2a6 6 0 0 1 0 12zM7 9h2V4H7v5zm0 3h2v-2H7v2z"
                          fillRule="evenodd"
                        ></path>
                      </g>
                    </svg>

                    <h4 className={classes.alertTitle}>
                      {t("home.ongoingGameMessage", {
                        PLAYER_TYPE: t(
                          isCallerGameOngoing ? "commons.caller" : "commons.player"
                        ).toLowerCase(),
                      })}
                    </h4>

                    {!isCallerGameOngoing && (
                      <p className={classes.alertSubTitle}>{t("home.ongoingGameSubmessage")}</p>
                    )}
                  </header>

                  <Button
                    className={classes.button}
                    label={t("home.endGameButton")}
                    onClick={isCallerGameOngoing ? onEndCallerGame : onEndPlayerGame}
                  />
                  <Button
                    className={classes.button}
                    label={t("home.returnGameButton")}
                    onClick={onGameReturn}
                  />
                </motion.section>
              )}
          </AnimatePresence>
        </div>

        <CardSelectorModal />
      </main>
    </PageTransition>
  );
}

export default Home;
