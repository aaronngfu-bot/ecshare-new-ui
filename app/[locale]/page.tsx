import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  HeroLink,
  InfoCard,
  ProductVisual,
  SectionHeader,
  SiteChrome,
  StepCard,
} from "../_components/marketing";
import { getDictionary, isSupportedLocale, localizedPath } from "../_content/site";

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
    title: dictionary.home.metadata.title,
    description: dictionary.home.metadata.description,
  };
}

export default async function LocaleHomePage({
  params,
}: Readonly<{
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;

  if (!isSupportedLocale(locale)) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const { home } = dictionary;

  return (
    <SiteChrome locale={locale} dictionary={dictionary} activePage="home">
      <main id="main-content">
        <section
          aria-labelledby="home-hero-title"
          className="px-5 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
        >
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-black/10 bg-white px-3 py-1 text-sm font-semibold text-[#008c7e]">
                {home.eyebrow}
              </p>
              <h1
                id="home-hero-title"
                className="max-w-4xl text-4xl font-semibold tracking-[-0.035em] text-[#101418] sm:text-6xl lg:text-7xl"
              >
                {home.title}
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#5d6673]">
                {home.lead}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <HeroLink href={localizedPath(locale, "/download")} tone="primary">
                  {home.primaryCta}
                </HeroLink>
                <HeroLink href="#quickstart-preview" tone="secondary">
                  {home.secondaryCta}
                </HeroLink>
              </div>
              <ul className="mt-8 grid gap-3 text-sm text-[#5d6673] sm:grid-cols-3">
                {home.trust.map((item) => (
                  <li
                    key={item}
                    className="rounded-2xl border border-black/10 bg-white px-4 py-3"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <ProductVisual title={home.visualTitle} body={home.visualCopy} />
          </div>
        </section>

        <section
          id="product"
          aria-labelledby="home-benefits-title"
          className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader
              id="home-benefits-title"
              title={home.benefitsTitle}
              body={home.benefitsIntro}
            />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {home.benefits.map((benefit) => (
                <InfoCard key={benefit.title} title={benefit.title} body={benefit.body} />
              ))}
            </div>
          </div>
        </section>

        <section
          id="quickstart-preview"
          aria-labelledby="home-steps-title"
          className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-black/10 bg-[#eef8f6] p-6 sm:p-8 lg:p-10">
            <SectionHeader id="home-steps-title" title={home.stepsTitle} />
            <ol className="mt-8 grid gap-4 md:grid-cols-3">
              {home.steps.map((step, index) => (
                <StepCard
                  key={step.title}
                  index={index + 1}
                  title={step.title}
                  body={step.body}
                />
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="home-highlights-title"
          className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader id="home-highlights-title" title={home.highlightsTitle} />
            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {home.highlights.map((highlight) => (
                <InfoCard
                  key={highlight.title}
                  title={highlight.title}
                  body={highlight.body}
                />
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="home-download-cta-title"
          className="px-5 py-12 sm:px-6 sm:py-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#101418] p-6 text-white sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <h2
                  id="home-download-cta-title"
                  className="text-3xl font-semibold tracking-tight sm:text-4xl"
                >
                  {home.ctaTitle}
                </h2>
                <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">
                  {home.ctaBody}
                </p>
              </div>
              <HeroLink href={localizedPath(locale, "/download")} tone="primary">
                {home.primaryCta}
              </HeroLink>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="home-faq-title"
          className="px-5 py-12 sm:px-6 sm:pb-24 sm:pt-14 lg:px-8"
        >
          <div className="mx-auto max-w-7xl">
            <SectionHeader id="home-faq-title" title={home.faqTitle} />
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {home.faqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-3xl border border-black/10 bg-white p-6"
                >
                  <h3 className="text-lg font-semibold text-[#101418]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-[#5d6673]">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </SiteChrome>
  );
}
