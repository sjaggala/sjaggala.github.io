import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AiHome from "./pages/AiHome";
import PlainsightCase from "./pages/PlainsightCase";
import { initAnalytics } from "./analytics";
import "./styles/global.css";

initAnalytics();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          {/* AI-tailored landing, linked only from the AI Engineer résumé. */}
          <Route path="/ai" element={<AiHome />} />
          {/* One case study, two addresses: each returns to the page it was opened from,
              so visitors to the main site are never sent to the unlisted /ai page. */}
          <Route path="/plainsight" element={<PlainsightCase backTo="/#work" backLabel="Back to work" />} />
          <Route path="/ai/plainsight" element={<PlainsightCase backTo="/ai#work" backLabel="Back to AI work" />} />
          {/* Future pages (about, experience, projects, dashboards, skills, contact) mount here as they ship. */}
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
