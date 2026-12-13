import type { Metadata } from "next"
import Footer from "@/_components/layout/Footer"
import LinkButton from "@/_components/ui/LinkButton"
import { container } from "@/_components/ui/styles"
import { FadeIn, SplitText, Stagger, StaggerItem } from "@/_components/motion"
import QuoteRule from "@/_components/mainSections/QuoteRule"
import { MANIFESTO } from "@/_data/site"
import { isLocale, localeAlternates } from "@/_i18n/locales"
import { notFound } from "next/navigation"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params
    if (!isLocale(locale)) notFound()

    return {
        title: "Manifesto",
        description: MANIFESTO.intro,
        alternates: localeAlternates("/manifest", locale),
    }
}

export default function Manifest() {
    return (
        <>
            <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
                <section aria-labelledby="manifesto-title" className="on-dark bg-black-background text-white-text py-20 md:py-32">
                    <div className={`${container} flex flex-col gap-6`}>
                        <FadeIn as="p" trigger="mount" y={8} className="font-blair font-bold uppercase tracking-[0.2em] text-xs md:text-sm text-gray-400-dark">
                            {MANIFESTO.eyebrow}
                        </FadeIn>
                        <SplitText
                            as="h1"
                            id="manifesto-title"
                            trigger="mount"
                            delay={0.15}
                            text={MANIFESTO.title}
                            className="max-w-4xl font-blair font-medium uppercase tracking-[0.04em] leading-tight text-[clamp(2rem,5vw,3.5rem)]"
                        />
                        <FadeIn as="p" trigger="mount" delay={0.5} className="max-w-2xl text-base md:text-lg leading-relaxed text-gray-400-dark">
                            {MANIFESTO.intro}
                        </FadeIn>
                    </div>
                </section>
                <section aria-label="Princípios da firma" className={`${container} py-20 md:py-32`}>
                    <Stagger as="ol" stagger={0.12} className="grid grid-cols-1 border-t-2 border-gray-300 md:grid-cols-2">
                        {MANIFESTO.principles.map((principle, index) => (
                            <StaggerItem
                                key={principle.title}
                                as="li"
                                // Linhas e colunas desenhadas com bordas, no mesmo traço da seção "Firma" da home.
                                className="flex flex-col gap-4 border-b-2 border-gray-300 py-10 md:px-10 md:odd:border-r-2 md:odd:pl-0 md:even:pr-0"
                            >
                                <span aria-hidden="true" className="font-blair font-medium text-[clamp(2.5rem,5vw,3.5rem)] leading-none text-gray-300">
                                    {String(index + 1).padStart(2, "0")}
                                </span>
                                <h2 className="font-blair font-medium uppercase tracking-[0.04em] leading-tight text-xl md:text-2xl">
                                    {principle.title}
                                </h2>
                                <p className="max-w-xl text-base md:text-lg leading-relaxed text-gray-500">{principle.text}</p>
                            </StaggerItem>
                        ))}
                    </Stagger>
                </section>
                <section aria-label="Compromisso" className="on-dark bg-black-background text-white-text py-20 md:py-32">
                    <figure className={`${container} flex flex-col items-center gap-8 text-center`}>
                        <QuoteRule />
                        <blockquote className="max-w-3xl">
                            <FadeIn as="p" className="italic leading-snug text-[clamp(1.5rem,3vw,2.25rem)]">{MANIFESTO.closing}</FadeIn>
                        </blockquote>
                        <FadeIn as="figcaption" delay={0.3} y={8} className="flex flex-col gap-1">
                            <span className="font-blair font-bold uppercase tracking-[0.2em] text-xs md:text-sm">{MANIFESTO.signature}</span>
                            <span className="text-sm text-gray-400-dark">{MANIFESTO.signatureRole}</span>
                        </FadeIn>
                        <FadeIn delay={0.45} className="pt-4">
                            <LinkButton href="/#contato">Agende uma reunião</LinkButton>
                        </FadeIn>
                    </figure>
                </section>
            </main>
            <Footer />
        </>
    )
}