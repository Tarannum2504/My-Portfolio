import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { recentHighlights } from "../data/portfolio";

export const RecentHighlights = () => {
  return (
    <>
      <Reveal>
        <div className="mb-6">
          <div className="font-mono text-[19px] tracking-[0.35em] uppercase text-[#D4AF37]">
            RECENT HIGHLIGHTS
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recentHighlights.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.06}>
            <Link
              to={item.to}
              className="group block border border-[#262626] hover:border-[#D4AF37]/30 rounded-2xl p-6 bg-[#111111]/30 gold-glow lift transition-all duration-300 h-full"
            >
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="font-display text-lg text-[#F5F5F5] font-semibold group-hover:text-[#D4AF37] transition-colors">
                  {item.title}
                </h3>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-[#666] group-hover:text-[#D4AF37] shrink-0 mt-1 transition-colors"
                />
              </div>
              <p className="font-body text-[14px] leading-relaxed text-[#A1A1A1]">
                {item.detail}
              </p>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
};
