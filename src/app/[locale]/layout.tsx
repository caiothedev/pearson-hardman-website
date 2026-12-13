import type { Metadata, Viewport } from "next"
import { notFound } from "next/navigation"
import { SITE } from "@/_data/site"
import Header from "@/_components/layout/Header"
import { MotionProvider } from "@/_components/motion"
import { LocaleProvider } from "@/_components/LocaleProvider"
import { nimbusSans, itcBlair } from "@/fonts"
import { isLocale, LOCALE_OPTIONS, LOCALES } from "@/_i18n/locales"
import "../globals.css"

const SITE_URL = SITE.url
const DESCRIPTION = SITE.description

type LocaleLayoutProps = {
    children: React.ReactNode
    headerUser: React.ReactNode
    params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Pick<LocaleLayoutProps, "params">): Promise<Metadata> {
    const { locale } = await params
    if (!isLocale(locale)) notFound()

    return {
        metadataBase: new URL(SITE_URL),
        title: {
            default: `Pearson Hardman | ${DESCRIPTION}`,
            template: "%s | Pearson Hardman",
        },
        description: DESCRIPTION,
        applicationName: "Pearson Hardman",
        authors: [{ name: "Pearson Hardman", url: SITE_URL }],
        category: "business",
        creator: "Caio Oliveira",
        publisher: "Caio Oliveira",
        openGraph: {
            type: "website",
            locale: LOCALE_OPTIONS[locale].openGraph,
            siteName: "Pearson Hardman",
            title: "Pearson Hardman",
            description: DESCRIPTION,
        },
        twitter: {
            card: "summary_large_image",
            title: "Pearson Hardman",
            description: DESCRIPTION,
            images: [`/${locale}/twitter-image`],
        },
        robots: {
            index: true,
            follow: true,
            googleBot: {
                index: true,
                follow: true,
                "max-image-preview": "large",
                "max-snippet": -1,
                "max-video-preview": -1,
            },
        },
        icons: { icon: "/favicon.ico" },
    }
}

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#0A0A0A",
    colorScheme: "light",
}

export default async function LocaleRootLayout({ children, headerUser, params }: LocaleLayoutProps) {
    const { locale } = await params
    if (!isLocale(locale)) notFound()

    return (
        <html lang={locale} className={`${nimbusSans.variable} ${itcBlair.variable} h-full antialiased`}>
            <body className="min-h-full flex flex-col">
                <LocaleProvider locale={locale}>
                    <MotionProvider>
                        <Header user={headerUser} />
                        {children}
                    </MotionProvider>
                </LocaleProvider>
            </body>
        </html>
    )
}

export function generateStaticParams() {
    return LOCALES.map((locale) => ({ locale }))
}

