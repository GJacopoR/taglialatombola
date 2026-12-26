import React from "react";
import ReactDOM from "react-dom/client";
import "@fontsource/rubik-maps/latin-400.css";
import "@fontsource/sansita/latin-400.css";
import "@fontsource/sansita/latin-800.css";
import "./index.css";
import "./i18n";
import App from "./App";
import { store } from "./store";
import { Provider } from "react-redux";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <Provider store={store}>
    <React.StrictMode>
      <Router basename={import.meta.env.BASE_URL}>
        <Routes>
          <Route path="/*" element={<App />} />
        </Routes>
      </Router>
    </React.StrictMode>
  </Provider>
);
