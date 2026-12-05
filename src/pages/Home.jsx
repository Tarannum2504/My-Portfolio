import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LED } from "../components/LED/LED";
import { Hero } from "../components/Hero/Hero";
import { About } from "../components/About/About";
import { RecentHighlights } from "../components/RecentHighlights";
import { GitHubActivity } from "../components/GitHubActivity";
import { Stack } from "../components/TechStack/TechStack";
import { ExperienceSection } from "../components/PreviewCards/ExperienceSection";
import { EducationSection } from "../components/EducationSection";
import { Footer } from "../components/Footer/Footer";

export const Home = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const timer = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 80);
    return () => clearTimeout(timer);
  }, [hash]);

  return (
    <div className="bg-[#080808] min-h-screen text-[#F5F5F5]">
      <LED />
      <Hero />

      {/* About */}
      <section className="border-t border-[#262626]/50 py-10" id="about">
        <div className="site-container">
          <About />
        </div>
      </section>

      {/* Recent Highlights */}
      <section className="border-t border-[#262626]/50 py-10" id="highlights">
        <div className="site-container">
          <RecentHighlights />
        </div>
      </section>

      {/* GitHub Activity */}
      <section className="border-t border-[#262626]/50 py-10" id="github">
        <div className="site-container">
          <GitHubActivity />
        </div>
      </section>

      {/* Tech Stack */}
      <section className="border-t border-[#262626]/50 py-10" id="stack">
        <div className="site-container">
          <Stack />
        </div>
      </section>

      {/* Experience */}
      <section className="border-t border-[#262626]/50 py-10" id="experience">
        <div className="site-container">
          <ExperienceSection />
        </div>
      </section>

      {/* Education */}
      <section className="border-t border-[#262626]/50 py-10" id="education">
        <div className="site-container">
          <EducationSection />
        </div>
      </section>

      <Footer />
    </div>
  );
};
