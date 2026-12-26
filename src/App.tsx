import "./App.css";
import Home from "./views/home";
import { Navigate, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { lazy, Suspense, useEffect } from "react";
import Loader from "./components/loader";
import { useAppDispatch } from "./slice/hooks";
import * as caller from "./slice/caller-slice";
import * as modal from "./slice/modal-slice";
import { preloadViews, views } from "./views";

export const SMALL_DESKTOP_MIN_WIDTH = 1024;

const CallerView = lazy(views.caller);
const CardConstructor = lazy(views.constructor);
const PlayerView = lazy(views.player);
const PrintView = lazy(views.print);
const TvView = lazy(views.tv);

const CALLING_PAGES: string[] = ["/caller", "/tv"];

function App() {
  const location = useLocation();
  const dispatch = useAppDispatch();

  // modals belong to their own page, so they get closed when leaving it
  useEffect(() => {
    dispatch(modal.close());
    CALLING_PAGES.includes(location.pathname) || dispatch(caller.setIsAutoMode(false));
  }, [dispatch, location.pathname]);

  // the first page is on the screen, now there's time to get everything else ready
  useEffect(preloadViews, []);

  return (
    <Suspense fallback={<Loader />}>
      <MotionConfig reducedMotion="user">
        {/* the first page takes the place of the title already on the screen, without moving */}
        <AnimatePresence initial={false} mode="wait">
          <Routes key={location.pathname} location={location}>
            <Route index path="/" element={<Home />} />
            <Route path="/caller" element={<CallerView />} />
            <Route path="/constructor" element={<CardConstructor />} />
            <Route path="/player" element={<PlayerView />} />
            <Route path="/print" element={<PrintView />} />
            <Route path="/tv" element={<TvView />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
      </MotionConfig>
    </Suspense>
  );
}

export default App;
