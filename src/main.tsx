import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import AiHome from "./pages/AiHome";
import PlainsightCase from "./pages/PlainsightCase";
import EngineeringAgentCase from "./pages/EngineeringAgentCase";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          {/* AI-tailored landing, linked only from the AI Engineer résumé. */}
          <Route path="/ai" element={<AiHome />} />
          <Route path="/ai/plainsight" element={<PlainsightCase />} />
          <Route path="/ai/engineering-agent" element={<EngineeringAgentCase />} />
          {/* Future pages (about, experience, projects, dashboards, skills, contact) mount here as they ship. */}
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
