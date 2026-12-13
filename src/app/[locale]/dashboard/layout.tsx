import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Sidebar from "@/_components/Sidebar"
import { isLocale } from "@/_i18n/locales"

export const metadata: Metadata = {
    title: {
        default: "Intranet",
        template: "%s | Intranet Pearson Hardman",
    },
    robots: {
        index: false,
        follow: false,
        googleBot: {
            index: false,
            follow: false,
        },
    },
}

export default async function DashboardLayout({ children, params }: {
    children: React.ReactNode
    params: Promise<{ locale: string }>
}) {
    const { locale } = await params
    if (!isLocale(locale)) notFound()

    return (
        <div className="flex flex-1 flex-col md:flex-row">
            <Sidebar locale={locale} />
            <main id="conteudo" tabIndex={-1} className="flex flex-1 flex-col min-w-0 bg-gray-100 focus:outline-none">
                {children}
            </main>
        </div>
    )
}
