import SlideShell from '../SlideShell';
import ProjectSchematics from '../ProjectSchematics';
import { profile } from '../../data/deckData';

export function SkillsSlide({ copy }) {
  return (
    <SlideShell id="slide-02" pageNum="02">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left 4 Cols: Soft Skills & Hard Skills */}
        <div className="lg:col-span-4 space-y-6">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] mb-3">
              {copy.softTitle}
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--ink-muted)]">
              {copy.softList.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[var(--royal)] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)] mb-3">
              {copy.hardTitle}
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--ink-muted)]">
              {copy.hardList.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[var(--royal)] font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Middle 4 Cols: Technical Tools */}
        <div className="lg:col-span-4 space-y-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)]">
              {copy.toolsTitle}
            </h2>
            <div className="w-12 h-1 bg-[var(--royal)] rounded-full mt-1.5" />
          </div>

          <div className="space-y-4">
            {copy.toolGroups.map((group) => (
              <div key={group.label}>
                <h3 className="text-xs font-bold text-[var(--ink)] mb-2">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tool) => (
                    <div
                      key={tool.name}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white border border-[var(--border)] shadow-2xs"
                    >
                      <span
                        className="w-5 h-5 rounded flex items-center justify-center font-mono-tech text-[10px] font-bold text-white shrink-0"
                        style={{ backgroundColor: tool.color }}
                      >
                        {tool.badge}
                      </span>
                      <span className="text-xs font-semibold text-[var(--ink)]">
                        {tool.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right 4 Cols: Portrait Frame */}
        <div className="lg:col-span-4 flex justify-center">
          <div className="w-full max-w-[280px] aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[var(--royal)]/20 bg-white shadow-md relative">
            <img
              src="/avatar.jpg"
              alt={profile.name}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-3 inset-x-3 px-3 py-1.5 rounded-lg bg-white/95 border border-[var(--border)] text-center">
              <div className="font-display text-xs font-extrabold text-[var(--ink)]">
                {profile.name}
              </div>
              <div className="font-mono-tech text-[10px] text-[var(--royal)]">
                {profile.role}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

export function PublicationsSlide({ copy }) {
  return (
    <SlideShell id="slide-03" pageNum="03">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 6 Cols: Competitions & Institutional Reports */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)]">
              {copy.leftTitle}
            </h2>
            <div className="w-12 h-1 bg-[var(--royal)] rounded-full mt-1.5" />
          </div>

          <div className="space-y-4">
            {copy.itemsLeft.map((item) => (
              <div
                key={item.org}
                className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-2xs space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-sm sm:text-base font-extrabold text-[var(--ink)]">
                      {item.org}
                    </h3>
                    <p className="text-xs font-semibold text-[var(--royal)] mt-0.5">
                      {item.role}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-[var(--royal-soft)] text-[var(--royal)] font-mono-tech text-[10px] font-semibold shrink-0">
                    {item.tag}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-muted)] leading-relaxed">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          {/* Journal / Re-Search Card */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--slide-surface)] p-4">
            <div className="font-display text-xs font-extrabold text-[var(--royal)]">
              {copy.journalTitle}
            </div>
            <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
              {copy.journalDesc}
            </p>
          </div>
        </div>

        {/* Right 6 Cols: Scientific Publications */}
        <div className="lg:col-span-6 space-y-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[var(--royal)]">
              {copy.rightTitle}
            </h2>
            <div className="w-12 h-1 bg-[var(--royal)] rounded-full mt-1.5" />
          </div>

          <div className="rounded-xl border border-[#e6d59e] bg-[#fdf8e6] px-4 py-2.5 text-xs font-bold text-[#7c5c10]">
            {copy.paperHeader}
          </div>

          <div className="rounded-xl border border-[var(--border)] bg-white p-5 space-y-4 shadow-2xs">
            <h3 className="font-display text-sm sm:text-base font-extrabold text-[var(--ink)] leading-snug">
              {copy.paperTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[var(--ink-muted)] leading-relaxed">
              <div>
                <div className="font-bold text-[var(--ink)] mb-1">{copy.paperCol1Title}</div>
                <p>{copy.paperCol1Text}</p>
              </div>
              <div>
                <div className="font-bold text-[var(--ink)] mb-1">{copy.paperCol2Title}</div>
                <p>{copy.paperCol2Text}</p>
              </div>
            </div>

            <div className="h-32 rounded-lg border border-[var(--border)] bg-[var(--slide-bg)] overflow-hidden">
              <ProjectSchematics id="neuroflex" />
            </div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}
