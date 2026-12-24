import { useEffect } from "react";
import Hero from "../components/Hero";
import WhatIDo from "../components/WhatIDo";
import Work from "../components/Work";
import DataFoundation from "../components/DataFoundation";
import Skills from "../components/Skills";
import Experience from "../components/Experience";
import Testimonials from "../components/Testimonials";
import Faq from "../components/Faq";
import Contact from "../components/Contact";
import {
  aiHero,
  aiWhatIDo,
  aiWork,
  aiSkills,
  aiExperienceHead,
  aiFaq,
} from "../data/ai";

/* AI-tailored landing (/ai). Same design system and components as the root
   site, fed AI-first content. Linked only from the AI Engineer résumé; marked
   noindex so it does not compete with the main site in search. */
export default function AiHome() {
  useEffect(() => {
    document.title = "Sravan Jaggala · AI Engineer";
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex, nofollow";
    document.head.appendChild(robots);
    return () => {
      document.head.removeChild(robots);
      document.title = "Sravan Jaggala · Data & Analytics Engineer";
    };
  }, []);

  return (
    <div className="home">
      <Hero content={aiHero} />
      <WhatIDo data={aiWhatIDo} />
      <Work data={aiWork} />
      <DataFoundation />
      <Skills data={aiSkills} />
      <Experience content={aiExperienceHead} />
      <Testimonials />
      <Faq data={aiFaq} />
      <Contact />
    </div>
  );
}
