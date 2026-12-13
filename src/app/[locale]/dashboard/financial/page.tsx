import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import LocalizedLink from "@/_components/LocalizedLink"
import PageHeader from "@/_components/dashboard/PageHeader"
import Panel, { dashboardContainer, panelHeading } from "@/_components/dashboard/Panel"
import PanelSkeleton from "@/_components/dashboard/PanelSkeleton"
import BarList, { type BarListItem } from "@/_components/dashboard/BarList"
import { ContractStatusBadge } from "@/_components/dashboard/StatusBadge"
import { getClients, getExpenses } from "@/_lib/data"
import { formatCurrency, formatPercent } from "@/_lib/format"
import type { ContractStatus } from "@/_data/contracts"
import { EXPENSE_CATEGORY_LABELS, EXPENSE_YEAR } from "@/_data/expenses"
import { isLocale, type Locale } from "@/_i18n/locales"

export const metadata: Metadata = {
    title: "Financeiro",
}

export default async function Financial({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: localeParam } = await params
    if (!isLocale(localeParam)) notFound()
    const locale: Locale = localeParam

    return (
        <div className={dashboardContainer}>
            <PageHeader
                eyebrow="Financeiro"
                title="Controle Financeiro e Relatórios"
                description="Gerencie as finanças, visualize relatórios detalhados e acompanhe o desempenho financeiro da firma."
            />
            <Suspense fallback={<PanelSkeleton rows={10} />}>
                <Reports locale={locale} />
            </Suspense>
        </div>
    )
}

const STATUS_ORDER: ContractStatus[] = ["active", "negotiation", "litigation", "closed"]

const STAT_SPANS = ["sm:col-span-2 lg:col-span-3", "lg:col-span-3"]

const th = "px-4 py-3 text-left font-blair font-bold uppercase tracking-[0.15em] text-[0.65rem] text-gray-500 whitespace-nowrap"
const td = "px-4 py-4 align-center"

/** Soma `value` agrupando por uma chave. Mantém a ordem de primeira aparição. */
function sumBy<T extends { value: number }>(items: T[], key: (item: T) => string) {
    const totals = new Map<string, { value: number; count: number }>()
    for (const item of items) {
        const current = totals.get(key(item)) ?? { value: 0, count: 0 }
        totals.set(key(item), { value: current.value + item.value, count: current.count + 1 })
    }
    return totals
}

function plural(count: number, singular: string, pluralForm: string) {
    return `${count} ${count === 1 ? singular : pluralForm}`
}

async function Reports({ locale }: { locale: Locale }) {
    const [clients, expenses] = await Promise.all([getClients(locale), getExpenses(locale)])

    // Cada contrato com o cliente e o sócio responsável, para os agrupamentos.
    const contracts = clients.flatMap((client) =>
        client.contracts.map((contract) => ({
            ...contract,
            clientName: client.name,
            partnerId: client.partnerId,
            partnerName: client.partnerName,
        })),
    )

    const total = contracts.reduce((sum, contract) => sum + contract.value, 0)
    const byStatus = sumBy(contracts, (contract) => contract.status)
    const statusValue = (status: ContractStatus) => byStatus.get(status)?.value ?? 0
    const openValue = total - statusValue("closed")

    // Pipeline = negociação; exposição = litígio. "Realizado" são os encerrados.
    const stats = [
        { label: "Valor total contratado", value: formatCurrency(total, locale), detail: plural(contracts.length, "contrato", "contratos") },
        { label: "Em aberto", value: formatCurrency(openValue, locale), detail: `${formatPercent(total ? openValue / total : 0, locale)} do total` },
        { label: "Realizado", value: formatCurrency(statusValue("closed"), locale), detail: "Contratos encerrados" },
        { label: "Pipeline", value: formatCurrency(statusValue("negotiation"), locale), detail: "Em negociação" },
        { label: "Exposição em litígio", value: formatCurrency(statusValue("litigation"), locale), detail: "Em litígio" },
    ]

    const statusItems: BarListItem[] = STATUS_ORDER.filter((status) => byStatus.has(status)).map((status) => ({
        key: status,
        label: <ContractStatusBadge status={status} />,
        value: statusValue(status),
        detail: plural(byStatus.get(status)?.count ?? 0, "contrato", "contratos"),
        tone: status === "litigation" ? "danger" : status === "closed" ? "muted" : "default",
    }))

    const areaItems: BarListItem[] = [...sumBy(contracts, (contract) => contract.practiceArea)]
        .sort(([, a], [, b]) => b.value - a.value)
        .map(([area, { value, count }]) => ({ key: area, label: area, value, detail: plural(count, "contrato", "contratos") }))

    const topClients: BarListItem[] = clients
        .map((client) => ({
            key: client.id,
            label: client.name,
            href: `/dashboard/clients/${client.id}`,
            value: client.contracts.reduce((sum, contract) => sum + contract.value, 0),
            detail: `${client.industry} · ${plural(client.contracts.length, "contrato", "contratos")}`,
        }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 5)

    const yearItems: BarListItem[] = [...sumBy(contracts, (contract) => contract.startDate.slice(0, 4))]
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([year, { value, count }]) => ({ key: year, label: year, value, detail: plural(count, "contrato iniciado", "contratos iniciados") }))

    const partners = [...new Set(clients.map((client) => client.partnerId))]
        .map((partnerId) => {
            const own = contracts.filter((contract) => contract.partnerId === partnerId)
            const open = own.filter((contract) => contract.status !== "closed").reduce((sum, contract) => sum + contract.value, 0)
            return {
                id: partnerId,
                name: own[0]?.partnerName ?? partnerId,
                clients: clients.filter((client) => client.partnerId === partnerId).length,
                contracts: own.length,
                open,
                share: openValue ? open / openValue : 0,
            }
        })
        .sort((a, b) => b.open - a.open)

    const costTotal = expenses.reduce((sum, expense) => sum + expense.amount, 0)
    // Os contratos não têm faturamento por período; o saldo usa os iniciados no mesmo ano dos custos.
    const yearRevenue = contracts
        .filter((contract) => contract.startDate.startsWith(String(EXPENSE_YEAR)))
        .reduce((sum, contract) => sum + contract.value, 0)
    const balance = yearRevenue - costTotal

    const costStats = [
        { label: `Custos em ${EXPENSE_YEAR}`, value: formatCurrency(costTotal, locale), detail: plural(expenses.length, "lançamento", "lançamentos") },
        { label: "Média mensal", value: formatCurrency(Math.round(costTotal / 12), locale), detail: "Custo total dividido por 12" },
        {
            label: `Saldo estimado de ${EXPENSE_YEAR}`,
            value: formatCurrency(balance, locale),
            detail: `Contratos iniciados em ${EXPENSE_YEAR} (${formatCurrency(yearRevenue, locale)}) menos os custos`,
            negative: balance < 0,
        },
    ]

    const costItems: BarListItem[] = [...sumBy(expenses.map((expense) => ({ ...expense, value: expense.amount })), (expense) => expense.category)]
        .sort(([, a], [, b]) => b.value - a.value)
        .map(([category, { value, count }]) => ({
            key: category,
            label: EXPENSE_CATEGORY_LABELS[category as keyof typeof EXPENSE_CATEGORY_LABELS],
            value,
            detail: plural(count, "lançamento", "lançamentos"),
        }))

    return (
        <>
            <ul className="grid grid-cols-1 gap-px border-2 border-gray-300 bg-gray-300 sm:grid-cols-2 lg:grid-cols-6">
                {stats.map((stat, index) => (
                    // 5 indicadores sem buraco na grade: 1 + 2 + 2 no tablet, 2 + 3 no desktop.
                    <li key={stat.label} className={`flex flex-col gap-2 bg-white-background p-6 ${STAT_SPANS[index] ?? "lg:col-span-2"}`}>
                        <span className={panelHeading}>{stat.label}</span>
                        <span className="font-blair font-medium text-2xl tabular-nums whitespace-nowrap">{stat.value}</span>
                        <span className="text-xs text-gray-500">{stat.detail}</span>
                    </li>
                ))}
            </ul>
            <div className="grid grid-cols-1 gap-10 2xl:grid-cols-2">
                <Panel>
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Valor por status</h2>
                    </div>
                    <BarList items={statusItems} total={total} locale={locale} />
                </Panel>
                <Panel>
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Valor por área de prática</h2>
                    </div>
                    <BarList items={areaItems} total={total} locale={locale} />
                </Panel>
            </div>
            <Panel>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b-2 border-gray-300 px-4 py-4">
                    <h2 className={panelHeading}>Carteira por sócio</h2>
                    <p className="text-sm text-gray-500">Participação calculada sobre o valor em aberto.</p>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] border-collapse text-sm">
                        <thead className="border-b-2 border-gray-300">
                            <tr>
                                <th scope="col" className={th}>Sócio</th>
                                <th scope="col" className={`${th} text-right`}>Clientes</th>
                                <th scope="col" className={`${th} text-right`}>Contratos</th>
                                <th scope="col" className={`${th} text-right`}>Em aberto</th>
                                <th scope="col" className={`${th} text-right`}>Participação</th>
                            </tr>
                        </thead>
                        <tbody>
                            {partners.map((partner) => (
                                <tr key={partner.id} className="border-b-2 border-gray-300 last:border-b-0">
                                    <th scope="row" className={`${td} text-left font-bold`}>{partner.name}</th>
                                    <td className={`${td} text-right tabular-nums`}>{partner.clients}</td>
                                    <td className={`${td} text-right tabular-nums`}>{partner.contracts}</td>
                                    <td className={`${td} whitespace-nowrap text-right font-bold tabular-nums`}>{formatCurrency(partner.open, locale)}</td>
                                    <td className={`${td} text-right tabular-nums text-gray-500`}>{formatPercent(partner.share, locale)}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot className="border-t-2 border-gray-300">
                            <tr>
                                <th scope="row" className={`${td} text-left font-blair font-bold uppercase tracking-[0.15em] text-[0.65rem] text-gray-500`}>Total</th>
                                <td className={`${td} text-right tabular-nums`}>{clients.length}</td>
                                <td className={`${td} text-right tabular-nums`}>{contracts.length}</td>
                                <td className={`${td} whitespace-nowrap text-right font-bold tabular-nums`}>{formatCurrency(openValue, locale)}</td>
                                <td className={`${td} text-right tabular-nums text-gray-500`}>{formatPercent(1, locale)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </Panel>
            <div className="grid grid-cols-1 gap-10 2xl:grid-cols-2">
                <Panel>
                    <div className="flex items-center justify-between gap-4 border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Maiores clientes</h2>
                        <LocalizedLink href="/dashboard/clients" className="whitespace-nowrap text-sm text-blue-strong underline-offset-4 hover:underline">
                            Ver todos
                        </LocalizedLink>
                    </div>
                    <BarList items={topClients} total={total} locale={locale} />
                </Panel>
                <Panel>
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Valor por ano de início</h2>
                    </div>
                    <BarList items={yearItems} total={total} locale={locale} />
                </Panel>
            </div>
            <ul className="grid grid-cols-1 gap-px border-2 border-gray-300 bg-gray-300 sm:grid-cols-3">
                {costStats.map((stat) => (
                    <li key={stat.label} className="flex flex-col gap-2 bg-white-background p-6">
                        <span className={panelHeading}>{stat.label}</span>
                        <span className={`font-blair font-medium text-2xl tabular-nums whitespace-nowrap ${stat.negative ? "text-red-700" : ""}`}>
                            {stat.value}
                        </span>
                        <span className="text-xs text-gray-500">{stat.detail}</span>
                    </li>
                ))}
            </ul>
            <div className="grid grid-cols-1 gap-10 2xl:grid-cols-2">
                <Panel>
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Custos por categoria</h2>
                    </div>
                    <BarList items={costItems} total={costTotal} locale={locale} />
                </Panel>
                <Panel>
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Despesas de {EXPENSE_YEAR}</h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse sm:min-w-[560px] text-sm">
                            <thead className="border-b-2 border-gray-300">
                                <tr>
                                    <th scope="col" className={th}>Despesa</th>
                                    <th scope="col" className={`${th} hidden sm:table-cell`}>Categoria</th>
                                    <th scope="col" className={`${th} text-right`}>Valor</th>
                                    <th scope="col" className={`${th} text-right`}>% do total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {expenses.map((expense) => (
                                    <tr key={expense.id} className="border-b-2 border-gray-300 last:border-b-0">
                                        <th scope="row" className={`${td} text-left`}>
                                            <span className="block font-bold">{expense.description}</span>
                                            {/* No mobile a categoria vai sob a despesa, para o valor caber sem rolar. */}
                                            <span className="block text-xs font-normal text-gray-500 sm:hidden">{EXPENSE_CATEGORY_LABELS[expense.category]}</span>
                                        </th>
                                        <td className={`${td} hidden whitespace-nowrap text-gray-500 sm:table-cell`}>{EXPENSE_CATEGORY_LABELS[expense.category]}</td>
                                        <td className={`${td} whitespace-nowrap text-right font-bold tabular-nums`}>{formatCurrency(expense.amount, locale)}</td>
                                        <td className={`${td} text-right tabular-nums text-gray-500`}>{formatPercent(costTotal ? expense.amount / costTotal : 0, locale)}</td>
                                    </tr>
                                ))}
                            </tbody>
                            <tfoot className="border-t-2 border-gray-300">
                                <tr>
                                    <th scope="row" className={`${td} text-left font-blair font-bold uppercase tracking-[0.15em] text-[0.65rem] text-gray-500`}>Total</th>
                                    <td aria-hidden="true" className="hidden sm:table-cell" />
                                    <td className={`${td} whitespace-nowrap text-right font-bold tabular-nums`}>{formatCurrency(costTotal, locale)}</td>
                                    <td className={`${td} text-right tabular-nums text-gray-500`}>{formatPercent(1, locale)}</td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </Panel>
            </div>
        </>
    )
}