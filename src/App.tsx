import "./App.css";
import CallerView from "./views/caller-view";
import CardConstructor from "./views/card-constructor";
import Home from "./views/home";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import PlayerView from "./views/player-view";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Suspense, useEffect } from "react";
import Loader from "./components/loader";
import { useAppDispatch } from "./slice/hooks";
import * as modal from "./slice/modal-slice";

export const SMALL_DESKTOP_MIN_WIDTH = 1024;

function App() {
  const location = useLocation();
  const dispatch = useAppDispatch();

  // modals belong to their own page, so they get closed when leaving it
  useEffect(() => {
    dispatch(modal.close());
  }, [dispatch, location.pathname]);

  return (
    <Suspense fallback={<Loader />}>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait">
          <Routes key={location.pathname} location={location}>
            <Route index path="/" element={<Home />} />
            <Route path="/caller" element={<CallerView />} />
            <Route path="/constructor" element={<CardConstructor />} />
            <Route path="/player" element={<PlayerView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </MotionConfig>
    </Suspense>
  );
}

export default App;
