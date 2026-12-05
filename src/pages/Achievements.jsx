import React, { useState } from "react";
import { Eye, Award, Trophy, Medal, Code2, Download } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { achievements } from "../data/portfolio";
import { CertificateModal } from "../components/CertificateModal/CertificateModal";
import { PageLayout } from "../components/PageLayout";

const typeIcons = {
  Academic: Medal,
  Competition: Trophy,
  Scholarship: Award,
  Hackathon: Code2,
};

const GROUPS = [
  "Competitions & Awards",
  "Hackathons & Innovation",
  "Technical Events & Participation",
];

const CATEGORIES = [
  "All",
  "Hackathons & Innovation",
  "Competitions & Awards",
  "Technical Events & Participation",
];

export const Achievements = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered =
    activeCategory === "All"
      ? achievements
      : achievements.filter((a) => a.group === activeCategory);

  const handleOpenPdf = (a) => {
    if (a.pdf) {
      window.open(a.pdf, "_blank");
    }
  };

  const pillClass = (cat) =>
    `px-4 py-2 rounded-full text-[13px] font-mono tracking-wider uppercase border transition-all cursor-pointer ${
      activeCategory === cat
        ? "border-[#D4AF37] text-[#D4AF37] bg-[#D4AF37]/10"
        : "border-[#222] text-[#666] hover:border-[#444] hover:text-[#999]"
    }`;

  const renderCard = (a, i) => {
    const Icon = typeIcons[a.type] || Award;
    const isFeaturedWinner = a.id === "engineers-day-group-quiz" && a.featured;
    return (
      <Reveal
        key={a.id}
        delay={i * 0.06}
        className={isFeaturedWinner ? "sm:col-span-2 lg:col-span-3" : ""}
      >
        <div
          className={`group border ${
            isFeaturedWinner
              ? "border-[#D4AF37]"
              : "border-[#262626] hover:border-[#D4AF37]/30"
          } rounded-2xl overflow-hidden bg-[#111111]/30 gold-glow transition-all duration-300 flex flex-col h-full`}
        >
          {/* Preview Area — fixed height for consistent rendering */}
          <div className="h-[240px] sm:h-[260px] bg-[#0a0a0a] flex items-center justify-center relative overflow-hidden border-b border-[#262626]/40">
            {a.thumbnail || a.image ? (
              <img
                src={a.thumbnail || a.image}
                alt={a.title}
                loading="lazy"
                className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <Icon size={48} className="text-[#333] group-hover:text-[#D4AF37]/30 transition-colors" strokeWidth={1} />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            {a.result === "Winner" && (
              <div className="absolute top-3 right-3">
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40">
                  WINNER
                </span>
              </div>
            )}
            {a.result === "Participation" && (
              <div className="absolute top-3 right-3">
                <span className="font-mono text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#111111]/80 text-[#A1A1A1] border border-[#262626]">
                  Participation
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-6 flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-[12px] uppercase tracking-widest text-[#D4AF37] bg-[#D4AF37]/5 border border-[#D4AF37]/20 px-2.5 py-0.5 rounded-full">
                  {a.type}
                </span>
                <span className="font-mono text-[13px] text-[#666]">{a.year}</span>
              </div>
              <h3 className="font-display text-lg text-[#F5F5F5] font-semibold mb-1 group-hover:text-[#D4AF37] transition-colors">
                {a.title}
              </h3>
              <p className="font-body text-[15px] text-[#A1A1A1] mb-4">{a.org}</p>
              {a.description && (
                <p className="font-body text-[14px] leading-relaxed text-[#888] mb-4">{a.description}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-[#222]/30 pt-4">
              {a.pdf ? (
                <button
                  onClick={() => handleOpenPdf(a)}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full border border-[#262626] font-mono text-[12px] uppercase tracking-widest text-[#F5F5F5] hover:text-[#D4AF37] hover:border-[#D4AF37]/45 transition-all duration-300 cursor-pointer"
                >
                  <Eye size={13} strokeWidth={1.5} /> View Credential
                </button>
              ) : a.image ? (
                <button
                  onClick={() => setSelected(a)}
                  className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full border border-[#262626] font-mono text-[12px] uppercase tracking-widest text-[#F5F5F5] hover:text-[#D4AF37] hover:border-[#D4AF37]/45 transition-all duration-300 cursor-pointer"
                >
                  <Eye size={13} strokeWidth={1.5} /> View Certificate
                </button>
              ) : (
                <span className="font-mono text-[12px] uppercase tracking-widest text-[#555] select-none py-2 px-1">
                  No credential
                </span>
              )}
              {a.image && !a.pdf && (
                <a
                  href={a.image}
                  download
                  className="inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full border border-[#262626] font-mono text-[12px] uppercase tracking-widest text-[#F5F5F5] hover:text-[#D4AF37] hover:border-[#D4AF37]/45 transition-all duration-300"
                >
                  <Download size={13} strokeWidth={1.5} /> Download
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    );
  };

  return (
    <PageLayout>
      {/* Heading */}
      <Reveal>
        <div className="mb-6">
          <div className="font-mono text-[19px] tracking-[0.35em] uppercase text-[#D4AF37] mb-6">
            ACHIEVEMENTS
          </div>
          <p className="font-body text-[18px] text-[#A1A1A1] max-w-xl">
            Awards, scholarships, competitions, and academic recognition.
          </p>
        </div>
      </Reveal>

      {/* Category Filters */}
      <Reveal delay={0.05}>
        <div className="flex flex-wrap gap-3 mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              className={pillClass(cat)}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </Reveal>

      {filtered.length === 0 ? (
        <Reveal>
          <div className="text-center py-20 border border-[#262626] rounded-3xl bg-[#111111]/30">
            <p className="font-mono text-[#A1A1A1] text-lg">No achievements found in this category.</p>
          </div>
        </Reveal>
      ) : activeCategory === "All" ? (
        <div className="space-y-12">
          {GROUPS.map((groupName) => {
            const items = filtered.filter((a) => a.group === groupName);
            if (items.length === 0) return null;
            return (
              <section key={groupName}>
                <Reveal>
                  <div className="font-mono text-[19px] tracking-[0.35em] uppercase text-[#D4AF37] mb-6">
                    {groupName}
                  </div>
                </Reveal>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {items.map((a, i) => renderCard(a, i))}
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((a, i) => renderCard(a, i))}
        </div>
      )}

      {selected && (
        <CertificateModal
          achievement={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </PageLayout>
  );
};
