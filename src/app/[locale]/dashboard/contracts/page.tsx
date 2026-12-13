import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import PageHeader from "@/_components/dashboard/PageHeader"
import Panel, { dashboardContainer, panelHeading } from "@/_components/dashboard/Panel"
import PanelSkeleton from "@/_components/dashboard/PanelSkeleton"
import ContractsTable from "@/_components/dashboard/ContractsTable"
import { getContracts } from "@/_lib/data"
import { formatCurrency } from "@/_lib/format"
import { isLocale, type Locale } from "@/_i18n/locales"

export const metadata: Metadata = {
    title: "Contratos",
}

export default async function Contracts({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: localeParam } = await params
    if (!isLocale(localeParam)) notFound()
    const locale: Locale = localeParam

    return (
        <div className={dashboardContainer}>
            <PageHeader
                eyebrow="Carteira"
                title="Contratos"
                description="Todos os contratos da firma, do mais recente ao mais antigo."
            />
            <Suspense fallback={<PanelSkeleton rows={10} />}>
                <AllContracts locale={locale} />
            </Suspense>
        </div>
    )
}

async function AllContracts({ locale }: { locale: Locale }) {
    const contracts = await getContracts(locale)
    const total = contracts.reduce((sum, contract) => sum + contract.value, 0)

    return (
        <Panel>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-gray-300 px-4 py-4">
                <h2 className={panelHeading}>{contracts.length} contratos</h2>
                <p className="text-sm text-gray-500">
                    Valor total: <span className="font-bold text-black-text tabular-nums">{formatCurrency(total, locale)}</span>
                </p>
            </div>
            <ContractsTable contracts={contracts} showClient locale={locale} />
        </Panel>
    )
}