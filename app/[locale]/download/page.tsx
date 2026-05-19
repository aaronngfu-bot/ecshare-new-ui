import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  DisabledDownloadButton,
  HeroLink,
  InfoCard,
  SectionHeader,
  SiteChrome,
  StepCard,
} from "../../_components/marketing";
import { getDictionary, isSupportedLocale, localizedPath } from "../../_content/site";

export async function generateMetadata({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>): Promise<Metadata> {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    return {};
  }

  const dictionary = getDictionary(locale);

  return {
    title: dictionary.download.metadata.title,
    description: dictionary.download.metadata.description,
  };
}

export default async function LocaleDownloadPage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const { download } = dictionary;
  const comingSoonDescriptionId = `download-coming-soon-${locale}`;

  return (
    <SiteChrome locale={locale} dictionary={dictionary} activePage="download">
      <main id="main-content">
        <section
          aria-labelledby="download-hero-title"
          className="px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-start">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-black/10 bg-white px-3 py-1 text-sm font-semibold text-[#008c7e]">
                {download.eyebrow}
              </p>
              <h1
                id="download-hero-title"
                className="max-w-4xl text-4xl font-semibold tracking-[-0.035em] text-[#101418] sm:text-6xl"
              >
                {download.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5d6673]">
                {download.lead}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <DisabledDownloadButton
                  label={download.cta}
                  describedBy={comingSoonDescriptionId}
                />
                <HeroLink href={localizedPath(locale)} tone="secondary">
                  {dictionary.nav.home}
                </HeroLink>
              </div>
              <p
                id={comingSoonDescriptionId}
                className="mt-4 max-w-2xl text-sm leading-6 text-[#5d6673]"
              >
                {download.ctaHelp}
              </p>
            </div>

            <aside
              aria-labelledby="download-platform-title"
              className="rounded-[2rem] border border-black/10 bg-white p-5 shadow-sm shadow-black/[0.03] sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2
                  id="download-platform-title"
                  className="text-2xl font-semibold text-[#101418]"
                >
                  {download.platformTitle}
                </h2>
                <span className="rounded-full bg-[#fff6dc] px-3 py-1 text-sm font-semibold text-[#8a5b00]">
                  {download.platformStatus}
                </span>
              </div>
              <p className="mt-4 text-sm leading-6 text-[#5d6673]">
                {download.platformBody}
              </p>
              <div className="mt-6 rounded-2xl border border-dashed border-black/15 bg-[#f8faf9] p-4">
                <p className="text-sm font-semibold text-[#101418]">{download.cta}</p>
                <p className="mt-2 text-sm leading-6 text-[#5d6673]">
                  {download.ctaHelp}
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section
          aria-labelledby="download-requirements-title"
          className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              id="download-requirements-title"
              title={download.requirementsTitle}
              body={download.requirementsIntro}
            />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {download.requirements.map((item) => (
                <InfoCard key={item.label} title={item.label} body={item.value} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-2">
            <section
              aria-labelledby="download-included-title"
              className="rounded-[2rem] border border-black/10 bg-white p-6 sm:p-8"
            >
              <SectionHeader id="download-included-title" title={download.includedTitle} />
              <ul className="mt-8 space-y-3 text-sm leading-6 text-[#5d6673]">
                {download.included.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 rounded-full bg-[#00E5CC]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section
              aria-labelledby="download-install-title"
              className="rounded-[2rem] border border-black/10 bg-[#eef8f6] p-6 sm:p-8"
            >
              <SectionHeader id="download-install-title" title={download.installTitle} />
              <ol className="mt-8 grid gap-4">
                {download.installSteps.map((step, index) => (
                  <StepCard
                    key={step.title}
                    index={index + 1}
                    title={step.title}
                    body={step.body}
                  />
                ))}
              </ol>
            </section>
          </div>
        </section>

        <section
          aria-labelledby="download-secondary-title"
          className="px-5 py-12 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#101418] p-6 text-white sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2
                  id="download-secondary-title"
                  className="text-3xl font-semibold tracking-tight sm:text-4xl"
                >
                  {download.secondaryTitle}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">
                  {download.secondaryBody}
                </p>
              </div>
              <DisabledDownloadButton
                label={download.cta}
                describedBy={comingSoonDescriptionId}
              />
            </div>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
