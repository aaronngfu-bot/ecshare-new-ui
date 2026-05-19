import Link from "next/link";
import {
  alternateLocale,
  type Dictionary,
  type Locale,
  localizedPath,
  type PageKey,
} from "../_content/site";

type SiteChromeProps = Readonly<{
  locale: Locale;
  dictionary: Dictionary;
  activePage: PageKey;
  children: React.ReactNode;
}>;

type LinkTone = "primary" | "secondary";

export function SiteChrome({
  locale,
  dictionary,
  activePage,
  children,
}: SiteChromeProps) {
  const alternate = alternateLocale(locale);
  const currentPath = activePage === "download" ? "/download" : "";

  return (
    <div className="min-h-screen bg-[#f8faf9] text-[#101418]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#101418] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:outline-none focus:ring-2 focus:ring-[#00E5CC] focus:ring-offset-2"
      >
        {dictionary.nav.skipToContent}
      </a>
      <header className="sticky top-0 z-20 border-b border-black/10 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href={localizedPath(locale)}
              aria-label={dictionary.nav.brandHomeLabel}
              className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold tracking-tight text-[#101418] outline-none transition focus-visible:ring-2 focus-visible:ring-[#00E5CC] focus-visible:ring-offset-4"
            >
              <span className="grid h-8 w-8 place-items-center rounded-xl border border-black/10 bg-[#101418] text-xs font-bold text-white">
                EC
              </span>
              <span>EC-Share</span>
            </Link>
            <span className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs text-[#5d6673]">
              EaseCity
            </span>
          </div>

          <nav
            aria-label={dictionary.nav.primaryNavLabel}
            className="flex flex-wrap items-center gap-2 text-sm text-[#5d6673]"
          >
            <HeaderLink href={localizedPath(locale)} active={activePage === "home"}>
              {dictionary.nav.home}
            </HeaderLink>
            <HeaderLink href={`${localizedPath(locale)}#quickstart-preview`}>
              {dictionary.nav.quickstart}
            </HeaderLink>
            <HeaderLink
              href={localizedPath(locale, "/download")}
              active={activePage === "download"}
            >
              {dictionary.nav.download}
            </HeaderLink>
            <HeaderLink
              href="#footer-contact"
              ariaLabel={dictionary.footer.contactPlaceholder}
            >
              {dictionary.nav.contact}
            </HeaderLink>
            <Link
              href={localizedPath(alternate, currentPath)}
              aria-label={`${dictionary.nav.languageLabel}: ${dictionary.alternateLocaleName}`}
              className="inline-flex min-h-11 items-center rounded-full border border-black/10 bg-white px-3 py-2 font-medium text-[#101418] outline-none transition hover:border-[#00E5CC] focus-visible:ring-2 focus-visible:ring-[#00E5CC] focus-visible:ring-offset-4"
            >
              {dictionary.alternateLocaleName}
            </Link>
            <Link
              href={localizedPath(locale, "/download")}
              className="inline-flex min-h-11 items-center rounded-full bg-[#00E5CC] px-4 py-2 font-semibold text-[#07110f] outline-none transition hover:bg-[#00d5be] focus-visible:ring-2 focus-visible:ring-[#00E5CC] focus-visible:ring-offset-4"
            >
              {dictionary.nav.download}
            </Link>
          </nav>
        </div>
      </header>

      {children}

      <footer
        id="footer-contact"
        className="border-t border-black/10 bg-white px-5 py-10 sm:px-6 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="text-sm font-semibold text-[#101418]">EaseCity ▸ EC-Share</p>
            <p className="mt-3 max-w-md text-sm leading-6 text-[#5d6673]">
              {dictionary.footer.note}
            </p>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#101418]">
              {dictionary.nav.languageLabel}
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              <FooterLocaleLink href={localizedPath(locale, currentPath)} active>
                {dictionary.localeName}
              </FooterLocaleLink>
              <FooterLocaleLink href={localizedPath(alternate, currentPath)}>
                {dictionary.alternateLocaleName}
              </FooterLocaleLink>
            </div>
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#101418]">
              {dictionary.footer.company}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[#5d6673]">
              {dictionary.footer.contactPlaceholder}
            </p>
            <p className="mt-4 text-xs leading-5 text-[#7b8490]">
              {dictionary.footer.legal}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function HeaderLink({
  href,
  active = false,
  ariaLabel,
  children,
}: Readonly<{
  href: string;
  active?: boolean;
  ariaLabel?: string;
  children: React.ReactNode;
}>) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      aria-current={active ? "page" : undefined}
      className={`inline-flex min-h-11 items-center rounded-full px-3 py-2 font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-[#00E5CC] focus-visible:ring-offset-4 ${
        active
          ? "bg-[#101418] text-white"
          : "text-[#5d6673] hover:bg-black/[0.04] hover:text-[#101418]"
      }`}
    >
      {children}
    </Link>
  );
}

function FooterLocaleLink({
  href,
  active = false,
  children,
}: Readonly<{
  href: string;
  active?: boolean;
  children: React.ReactNode;
}>) {
  return (
    <Link
      href={href}
      aria-current={active ? "true" : undefined}
      className={`inline-flex min-h-11 items-center rounded-full border px-3 py-2 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-[#00E5CC] focus-visible:ring-offset-4 ${
        active
          ? "border-[#101418] bg-[#101418] text-white"
          : "border-black/10 bg-white text-[#5d6673] hover:border-[#00E5CC] hover:text-[#101418]"
      }`}
    >
      {children}
    </Link>
  );
}

export function HeroLink({
  href,
  tone,
  children,
}: Readonly<{
  href: string;
  tone: LinkTone;
  children: React.ReactNode;
}>) {
  const className =
    tone === "primary"
      ? "bg-[#00E5CC] text-[#07110f] hover:bg-[#00d5be]"
      : "border border-black/10 bg-white text-[#101418] hover:border-[#00E5CC]";

  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 w-full items-center justify-center rounded-full px-5 py-3 text-center text-sm font-semibold outline-none transition focus-visible:ring-2 focus-visible:ring-[#00E5CC] focus-visible:ring-offset-4 sm:w-auto ${className}`}
    >
      {children}
    </Link>
  );
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  body,
}: Readonly<{
  id?: string;
  eyebrow?: string;
  title: string;
  body?: string;
}>) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-3 text-sm font-semibold text-[#008c7e]">{eyebrow}</p>
      ) : null}
      <h2
        id={id}
        className="text-3xl font-semibold tracking-tight text-[#101418] sm:text-4xl"
      >
        {title}
      </h2>
      {body ? <p className="mt-4 text-base leading-7 text-[#5d6673]">{body}</p> : null}
    </div>
  );
}

export function InfoCard({
  title,
  body,
}: Readonly<{
  title: string;
  body: string;
}>) {
  return (
    <article className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm shadow-black/[0.03] sm:p-6">
      <h3 className="text-lg font-semibold text-[#101418]">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#5d6673]">{body}</p>
    </article>
  );
}

export function StepCard({
  index,
  title,
  body,
}: Readonly<{
  index: number;
  title: string;
  body: string;
}>) {
  return (
    <li className="rounded-3xl border border-black/10 bg-white p-5 shadow-sm shadow-black/[0.03] sm:p-6">
      <div className="grid h-9 w-9 place-items-center rounded-full bg-[#e7fffb] text-sm font-bold text-[#007d70]">
        {index}
      </div>
      <h3 className="mt-5 text-lg font-semibold text-[#101418]">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#5d6673]">{body}</p>
    </li>
  );
}

export function ProductVisual({
  title,
  body,
}: Readonly<{
  title: string;
  body: string;
}>) {
  return (
    <figure
      className="rounded-[2rem] border border-black/10 bg-[#101418] p-3 shadow-2xl shadow-[#00E5CC]/10 sm:p-4"
    >
      <figcaption className="sr-only">
        {title}. {body}
      </figcaption>
      <div
        aria-hidden="true"
        className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">{title}</p>
            <p className="mt-1 text-xs leading-5 text-white/60">{body}</p>
          </div>
          <span className="rounded-full bg-[#00E5CC] px-3 py-1 text-xs font-semibold text-[#07110f]">
            M1
          </span>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[10/16] rounded-2xl border border-white/10 bg-gradient-to-br from-white/20 via-white/8 to-[#00E5CC]/20 p-3"
            >
              <div className="h-2 w-10 rounded-full bg-white/35" />
              <div className="mt-16 h-2 rounded-full bg-white/20" />
              <div className="mt-2 h-2 w-2/3 rounded-full bg-white/15" />
            </div>
          ))}
        </div>
      </div>
    </figure>
  );
}

export function DisabledDownloadButton({
  label,
  describedBy,
}: Readonly<{
  label: string;
  describedBy?: string;
}>) {
  return (
    <button
      type="button"
      disabled
      aria-describedby={describedBy}
      className="inline-flex min-h-12 w-full cursor-not-allowed items-center justify-center rounded-full bg-[#dfe6e4] px-6 py-3 text-center text-sm font-semibold text-[#66716f] sm:w-auto"
    >
      {label}
    </button>
  );
}
