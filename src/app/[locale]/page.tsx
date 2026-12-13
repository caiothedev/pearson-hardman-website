import type { Metadata } from "next"
import { notFound } from "next/navigation"
import HeroSection from "@/_components/mainSections/HeroSection"
import AboutSection from "@/_components/mainSections/AboutSection"
import PracticeAreasSection from "@/_components/mainSections/PracticeAreasSection"
import PartnersSection from "@/_components/mainSections/PartnersSection"
import QuoteSection from "@/_components/mainSections/QuoteSection"
import CareersSection from "@/_components/mainSections/CareersSection"
import ContactSection from "@/_components/mainSections/ContactSection"
import Footer from "@/_components/layout/Footer"
import { isLocale, localeAlternates } from "@/_i18n/locales"

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
    const { locale } = await params
    if (!isLocale(locale)) notFound()

    return {
        alternates: localeAlternates("/", locale),
        openGraph: { url: `/${locale}` },
    }
}

export default function Home() {
    return (
        <>
            <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col focus:outline-none">
                <HeroSection />
                <AboutSection />
                <PracticeAreasSection />
                <PartnersSection />
                <QuoteSection />
                <CareersSection />
                <ContactSection />
            </main>
            <Footer />
        </>
    )
}
