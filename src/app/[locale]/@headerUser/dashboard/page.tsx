import { Suspense } from "react"
import { notFound } from "next/navigation"
import HeaderUser from "@/_components/layout/HeaderUser"
import { isLocale } from "@/_i18n/locales"

/** Avatar do usuário no Header, só nas rotas da intranet (lê a sessão). */
export default async function HeaderUserSlot({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params
    if (!isLocale(locale)) notFound()

    return (
        <Suspense fallback={<div className="size-8 shrink-0 rounded-full bg-gray-800" />}>
            <HeaderUser locale={locale} />
        </Suspense>
    )
}