import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { MillionGlowIcon, MillionGlowIconId } from '../MillionGlowIcons';
import { useMillionGlowStore } from '../../context/MillionGlowStore';
import {
  CONFIRMED_TECH_SHEETS,
  REAL_PHOTOS,
} from '../../data/storeCatalog';
import {
  RhombusBulletIcon,
  RhombusDosageLegend,
  RhombusInfographicPanel,
  RhombusInlineSep,
  RhombusSectionDivider,
} from './Brand60Elements';
import { useBrandTheme, ViewportTier } from './useBrandTheme';

interface WebsiteProViewProps {
  viewport?: ViewportTier;
}

interface ProErrors {
  name?: string;
  email?: string;
  company?: string;
  project?: string;
  areaSqm?: string;
  timeline?: string;
}

export const WebsiteProView: React.FC<WebsiteProViewProps> = ({
  viewport = 'desktop',
}) => {
  const { prefilledInquiry, setPrefilledInquiry, submitInquiry, openProductPage } =
    useMillionGlowStore();

  const bt = useBrandTheme();
  const isMobile = viewport === 'mobile';
  const isTablet = viewport === 'tablet';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [project, setProject] = useState('');
  const [areaSqm, setAreaSqm] = useState('');
  const [timeline, setTimeline] = useState('');
  const [materialNote, setMaterialNote] = useState('');
  const [errors, setErrors] = useState<ProErrors>({});
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledInquiry) {
      setMaterialNote(prefilledInquiry.materialNote);
      if (prefilledInquiry.projectHint && !project) {
        setProject(prefilledInquiry.projectHint);
      }
    }
  }, [prefilledInquiry]);

  const validate = (): ProErrors => {
    const next: ProErrors = {};
    if (name.trim().length < 2) next.name = 'Please enter a contact name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (company.trim().length < 2) {
      next.company = 'Please enter your studio or company name.';
    }
    if (project.trim().length < 3) {
      next.project = 'Briefly describe the project or surface.';
    }
    if (areaSqm.trim().length < 1) {
      next.areaSqm = 'Please enter an estimated area (e.g. 45 m²).';
    }
    if (timeline.trim().length < 2) {
      next.timeline = 'Please enter your target timeline (e.g. Q3 2026).';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const record = submitInquiry({
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      project: project.trim(),
      areaSqm: areaSqm.trim(),
      timeline: timeline.trim(),
      materialNote: materialNote.trim() || 'General project inquiry',
      source: prefilledInquiry?.source ?? 'Professionals Page',
    });
    setSubmittedId(record.id);
    setPrefilledInquiry(null);
  };

  const errorColor = bt.isNight ? '#FCA5A5' : '#991B1B';
  const inputStyle = (hasErr?: boolean): React.CSSProperties => ({
    borderColor: hasErr ? errorColor : bt.borderStrong,
    backgroundColor: bt.bg,
    color: bt.text,
  });

  return (
    <div>
      {/* Band 1: Header + Real Sample Boards (Obsidian #050505) */}
      <section
        className="transition-colors"
        style={{ backgroundColor: bt.bandObsidian }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
      <div
        className={`grid gap-8 items-center ${
          isMobile || isTablet ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
        }`}
      >
        <div className={viewport === 'desktop' ? 'lg:col-span-6 space-y-4' : 'space-y-4'}>
          <p
            className="font-brand-tag text-[10.5px] tracking-[0.16em] flex flex-wrap items-center gap-2"
            style={{ color: bt.subtle }}
          >
            <span>Architects</span>
            <RhombusInlineSep color={bt.isNight ? bt.accent : bt.subtle} size="xs" />
            <span>Interior Designers</span>
            <RhombusInlineSep color={bt.isNight ? bt.accent : bt.subtle} size="xs" />
            <span>Developers</span>
            <RhombusInlineSep color={bt.isNight ? bt.accent : bt.subtle} size="xs" />
            <span>Facade Contractors</span>
          </p>
          <h1 className="text-2xl sm:text-3xl lg:text-[34px] font-semibold tracking-tight leading-[1.14] text-balance">
            An architectural surface engineered for both daylight and darkness
          </h1>
          <p
            className="text-sm sm:text-[15px] leading-[1.65]"
            style={{ color: bt.muted }}
          >
            We provide architecture studios and developers with real mineral
            sample boards, confirmed baseline specifications, and project-level
            consultation. Photoluminescence operates as a zero-electricity
            decorative architectural effect.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href="#project-inquiry"
              className="px-5 py-2.5 min-h-[44px] inline-flex items-center rounded-lg text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap"
              style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
            >
              Request Project Quote
            </a>
            <button
              type="button"
              onClick={() => openProductPage('naidiskomplekt-mosaiikviimistlus')}
              className="px-5 py-2.5 min-h-[44px] rounded-lg text-sm font-medium border cursor-pointer whitespace-nowrap"
              style={{
                borderColor: bt.borderStrong,
                color: bt.text,
                backgroundColor: bt.surface,
              }}
            >
              Order Sample Kit
            </button>
          </div>
        </div>

        <div
          className={`${
            viewport === 'desktop' ? 'lg:col-span-6' : ''
          } grid grid-cols-1 sm:grid-cols-2 gap-4`}
        >
          <figure
            className="rounded-2xl overflow-hidden border"
            style={{ borderColor: bt.border, backgroundColor: bt.surface }}
          >
            <img
              src={REAL_PHOTOS.paletteFolderDay}
              alt="Real photo: Million Glow M9 mineral sample palette in daylight"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption
              className="p-3.5 font-mono-spec text-[11px]"
              style={{ color: bt.subtle }}
            >
              Real Sample Folder in Daylight · M9 1.00–1.60 mm
            </figcaption>
          </figure>
          <figure
            className="rounded-2xl overflow-hidden border"
            style={{ borderColor: bt.border, backgroundColor: bt.surface }}
          >
            <img
              src={REAL_PHOTOS.fourBoardsNight}
              alt="Real photo: four luminous sample boards in darkness"
              referrerPolicy="no-referrer"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption
              className="p-3.5 font-mono-spec text-[11px]"
              style={{ color: bt.subtle }}
            >
              Real Sample Boards in Darkness · PSB · PYG · PBL
            </figcaption>
          </figure>
        </div>
        </div>
        </div>
      </section>

      {/* Band 2: Confirmed Technical Sheets (Midnight #101820) */}
      <section
        className="border-t transition-colors"
        style={{
          borderColor: bt.border,
          backgroundColor: bt.bandMidnight,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-18 space-y-6">
        <div>
          <p className="font-brand-tag text-[10.5px] tracking-[0.16em]" style={{ color: bt.subtle }}>
            Confirmed Material Information · 0 W Power
          </p>
          <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight">
            Baseline Technical Sheets &amp; Applications
          </h2>
          <p className="mt-1.5 text-sm max-w-2xl" style={{ color: bt.muted }}>
            We publish only verified material characteristics. Systems in
            development are clearly labeled, and photoluminescence is always
            specified as a decorative architectural effect.
          </p>
        </div>

        <div
          className={`grid gap-5 ${
            isMobile
              ? 'grid-cols-1'
              : isTablet
              ? 'grid-cols-2'
              : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {CONFIRMED_TECH_SHEETS.map((sheet, idx) => {
            const sheetIcons: MillionGlowIconId[] = [
              'mineral-grain',
              'architecture',
              'glow-technology',
            ];
            const sheetIcon = sheetIcons[idx % sheetIcons.length];
            return (
            <article
              key={sheet.id}
              className="rounded-2xl border p-5 flex flex-col justify-between gap-4"
              style={{ backgroundColor: bt.surfaceOnMidnight, borderColor: bt.border }}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MillionGlowIcon
                      name={sheetIcon}
                      size={24}
                      strokeWidth={1.3}
                      color={bt.text}
                      accentColor={bt.accent}
                    />
                    <span className="font-mono-spec truncate" style={{ color: bt.subtle }}>
                      {sheet.code} · {sheet.grain}
                    </span>
                  </div>
                  <span
                    className="font-brand-tag text-[10px] tracking-[0.14em] shrink-0"
                    style={{
                      color:
                        sheet.status === 'In Development'
                          ? bt.isNight
                            ? '#FDE047'
                            : '#78350F'
                          : bt.accent,
                    }}
                  >
                    {sheet.status}
                  </span>
                </div>

                <h3 className="text-base font-semibold leading-snug">
                  {sheet.title}
                </h3>

                <p className="text-xs leading-relaxed" style={{ color: bt.muted }}>
                  <strong style={{ color: bt.text }}>Applications:</strong>{' '}
                  {sheet.uses}
                </p>

                <ul
                  className="space-y-1.5 text-xs leading-relaxed"
                  style={{ color: bt.muted }}
                >
                  {sheet.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <RhombusBulletIcon color={bt.isNight ? bt.accent : bt.text} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p
                className="pt-3 border-t text-xs leading-relaxed"
                style={{ borderColor: bt.border, color: bt.subtle }}
              >
                {sheet.lightingNote}
              </p>
            </article>
            );
          })}
        </div>

        <RhombusSectionDivider
          lineColor={bt.border}
          accentColor={bt.isNight ? bt.accent : bt.text}
          className="pt-4"
        />

        <RhombusInfographicPanel
          isNight={bt.isNight}
          surfaceBg={bt.surfaceOnMidnight}
          borderColor={bt.border}
          textColor={bt.text}
          mutedColor={bt.muted}
          accentColor={bt.accent}
          glowHours={10}
          onSelectFractionQuote={(summary) => {
            setMaterialNote(summary);
            const el = document.getElementById('project-inquiry');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <RhombusDosageLegend
          isNight={bt.isNight}
          surfaceBg={bt.isNight ? '#090B0E' : bt.surfaceAlt}
          cardBg={bt.isNight ? '#10141A' : bt.surface}
          borderColor={bt.border}
          textColor={bt.text}
          mutedColor={bt.muted}
          accentColor={bt.isNight ? bt.accent : bt.text}
          helperHint="Select a dosage and color code for your project and add it straight to your inquiry"
          actionLabel="Add to Project Inquiry"
          onAction={(preset) => {
            setMaterialNote(
              `${preset.title} (${preset.sub} · ${preset.percentLabel})`
            );
            const el = document.getElementById('project-inquiry');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
        </div>
      </section>

      {/* Band 3: Project Inquiry Form (Obsidian #050505 backdrop + Midnight #101820 panel) */}
      <section
        id="project-inquiry"
        className="border-t transition-colors"
        style={{
          borderColor: bt.border,
          backgroundColor: bt.bandObsidian,
        }}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 sm:py-18">
        <div
          className="rounded-2xl border p-6 sm:p-8"
          style={{ backgroundColor: bt.surface, borderColor: bt.border }}
        >
        <div className="max-w-2xl mb-6">
          <p className="font-brand-tag text-[10.5px] tracking-[0.16em]" style={{ color: bt.subtle }}>
            Project Consultation &amp; Custom Sample Boards
          </p>
          <h2 className="mt-1.5 text-xl sm:text-2xl font-semibold tracking-tight">
            Request a Project Quote
          </h2>
          <p className="mt-1.5 text-sm" style={{ color: bt.muted }}>
            Share a brief overview of your project. If you navigated here from
            the Lab or a product page, your selected material or glow tone is
            already prefilled below.
          </p>
        </div>

        {submittedId ? (
          <div
            role="status"
            className="rounded-xl border p-5 flex items-start gap-3"
            style={{
              borderColor: bt.isNight ? '#86EFAC' : '#14532D',
              backgroundColor: bt.isNight ? 'rgba(20, 83, 45, 0.35)' : '#F0FDF4',
            }}
          >
            <CheckCircle2
              className="w-6 h-6 shrink-0 mt-0.5"
              style={{ color: bt.isNight ? '#86EFAC' : '#14532D' }}
              aria-hidden="true"
            />
            <div className="space-y-2">
              <h3 className="text-base font-semibold">
                Project Inquiry {submittedId} Submitted
              </h3>
              <p className="text-sm" style={{ color: bt.muted }}>
                We will follow up at{' '}
                <strong style={{ color: bt.text }}>{email}</strong> to arrange
                the right sample boards and project pricing.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedId(null);
                  setProject('');
                  setAreaSqm('');
                  setTimeline('');
                }}
                className="inline-flex items-center min-h-[44px] text-xs font-semibold underline cursor-pointer"
                style={{ color: bt.text }}
              >
                Send another inquiry
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {materialNote && (
              <div
                className="rounded-xl border p-3.5 text-xs"
                style={{
                  borderColor: bt.accent,
                  backgroundColor: bt.surfaceAlt,
                  color: bt.text,
                }}
              >
                <span className="font-semibold">Selected Material / Tone: </span>
                <span>{materialNote}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="pro-name"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Name *
                </label>
                <input
                  id="pro-name"
                  type="text"
                  aria-invalid={Boolean(errors.name)}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.name))}
                  placeholder="Jordan Reid"
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pro-email"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Email *
                </label>
                <input
                  id="pro-email"
                  type="email"
                  aria-invalid={Boolean(errors.email)}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.email))}
                  placeholder="jordan@studio-arch.com"
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pro-company"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Studio / Company *
                </label>
                <input
                  id="pro-company"
                  type="text"
                  aria-invalid={Boolean(errors.company)}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.company))}
                  placeholder="Nordic Architecture Studio"
                />
                {errors.company && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.company}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pro-project"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Project Type *
                </label>
                <input
                  id="pro-project"
                  type="text"
                  aria-invalid={Boolean(errors.project)}
                  value={project}
                  onChange={(e) => setProject(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.project))}
                  placeholder="e.g. Villa facade / Spa courtyard / Garden pathway"
                />
                {errors.project && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.project}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pro-area"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Estimated Surface Area *
                </label>
                <input
                  id="pro-area"
                  type="text"
                  aria-invalid={Boolean(errors.areaSqm)}
                  value={areaSqm}
                  onChange={(e) => setAreaSqm(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.areaSqm))}
                  placeholder="e.g. 120 m²"
                />
                {errors.areaSqm && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.areaSqm}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="pro-timeline"
                  className="block text-xs font-semibold mb-1.5"
                >
                  Target Timeline *
                </label>
                <input
                  id="pro-timeline"
                  type="text"
                  aria-invalid={Boolean(errors.timeline)}
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full min-h-[44px] rounded-lg border px-3.5 py-2.5 text-sm"
                  style={inputStyle(Boolean(errors.timeline))}
                  placeholder="e.g. Autumn 2026"
                />
                {errors.timeline && (
                  <p role="alert" className="mt-1 text-xs font-medium" style={{ color: errorColor }}>
                    {errors.timeline}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="pro-material"
                className="block text-xs font-semibold mb-1.5"
              >
                Material &amp; Glow Tone Preferences (optional)
              </label>
              <textarea
                id="pro-material"
                rows={3}
                value={materialNote}
                onChange={(e) => setMaterialNote(e.target.value)}
                className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
                style={inputStyle(false)}
                placeholder="e.g. M9 Czarny 0, Lagoon (PSB), would like a custom sample board"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-3 min-h-[44px] rounded-lg text-sm font-semibold cursor-pointer transition-opacity hover:opacity-90"
              style={{ backgroundColor: bt.ctaBg, color: bt.ctaText }}
            >
              Submit Project Inquiry
            </button>
          </form>
        )}
        </div>
        </div>
      </section>
    </div>
  );
};
