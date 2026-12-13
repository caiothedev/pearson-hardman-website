import { Suspense } from "react"
import { notFound } from "next/navigation"
import LocalizedLink from "@/_components/LocalizedLink"
import PageHeader from "@/_components/dashboard/PageHeader"
import Panel, { dashboardContainer, panelHeading } from "@/_components/dashboard/Panel"
import PanelSkeleton from "@/_components/dashboard/PanelSkeleton"
import ContractsTable from "@/_components/dashboard/ContractsTable"
import { ClientStatusBadge } from "@/_components/dashboard/StatusBadge"
import { getClient } from "@/_lib/data"
import { formatCurrency } from "@/_lib/format"
import { isLocale, type Locale } from "@/_i18n/locales"

type ClientPageProps = { params: Promise<{ locale: string; id: string }> }

export default async function ClientPage({ params }: ClientPageProps) {
    const { locale: localeParam } = await params
    if (!isLocale(localeParam)) notFound()
    const locale: Locale = localeParam

    return (
        <div className={dashboardContainer}>
            <LocalizedLink href="/dashboard/clients" className="self-start text-sm text-blue-strong underline-offset-4 hover:underline uppercase font-black">
                ← Todos os clientes
            </LocalizedLink>
            <Suspense fallback={<PanelSkeleton rows={8} />}>
                <ClientDetails params={params} locale={locale} />
            </Suspense>
        </div>
    )
}

async function ClientDetails({ params, locale }: { params: ClientPageProps["params"]; locale: Locale }) {
    const { id } = await params
    const client = await getClient(id, locale)
    if (!client) notFound()

    const openValue = client.contracts
        .filter((contract) => contract.status !== "closed")
        .reduce((sum, contract) => sum + contract.value, 0)

    const details = [
        { label: "Setor", value: client.industry },
        { label: "Sócio responsável", value: client.partnerName },
        { label: "Contato", value: client.contactName },
        { label: "E-mail", value: client.contactEmail },
        { label: "Cliente desde", value: String(client.since) },
        { label: "Valor em aberto", value: formatCurrency(openValue, locale) },
    ]

    return (
        <>
            <div className="flex flex-col items-start gap-4">
                <PageHeader eyebrow="Cliente" title={client.name} description={client.notes} />
                <ClientStatusBadge status={client.status} />
            </div>

            <Panel>
                <dl className="grid grid-cols-1 gap-px bg-gray-300 sm:grid-cols-2 lg:grid-cols-3">
                    {details.map((detail) => (
                        <div key={detail.label} className="flex flex-col gap-1 bg-white-background p-5">
                            <dt className={panelHeading}>{detail.label}</dt>
                            <dd className="break-words">{detail.value}</dd>
                        </div>
                    ))}
                </dl>
            </Panel>

            <Panel>
                <div className="border-b border-gray-300 px-4 py-4">
                    <h2 className={panelHeading}>Contratos ({client.contracts.length})</h2>
                </div>
                <ContractsTable contracts={client.contracts} locale={locale} />
            </Panel>
        </>
    )
}