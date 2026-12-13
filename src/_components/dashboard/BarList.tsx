import LocalizedLink from "@/_components/LocalizedLink"
import { formatCurrency, formatPercent } from "@/_lib/format"
import type { Locale } from "@/_i18n/locales"

export type BarListItem = {
    key: string
    label: React.ReactNode
    value: number
    detail?: string
    href?: string
    /** Litígio usa o mesmo vermelho do badge de status; o resto fica em preto. */
    tone?: "default" | "danger" | "muted"
}

type BarListProps = {
    items: BarListItem[]
    locale: Locale
    /** Base do percentual exibido ao lado do valor. Padrão: soma dos itens. */
    total?: number
}

const TONES = {
    default: "bg-black-background",
    danger: "bg-red-700",
    muted: "bg-gray-300",
}

/**
 * Gráfico de barras horizontais em lista. Cada linha já traz rótulo, valor e
 * percentual em texto, então a barra é só reforço visual (aria-hidden).
 */
export default function BarList({ items, total, locale }: BarListProps) {
    if (items.length === 0) {
        return <p className="px-4 py-8 text-sm text-gray-500">Sem dados para mostrar.</p>
    }

    const max = Math.max(...items.map((item) => item.value))
    const base = total ?? items.reduce((sum, item) => sum + item.value, 0)

    return (
        <ul className="flex flex-col">
            {items.map((item) => {
                const width = max > 0 ? Math.max((item.value / max) * 100, item.value > 0 ? 1 : 0) : 0
                const label = item.href ? (
                    <LocalizedLink href={item.href} className="font-bold text-blue-strong underline-offset-4 hover:underline">
                        {item.label}
                    </LocalizedLink>
                ) : (
                    <span className="font-bold">{item.label}</span>
                )

                return (
                    <li key={item.key} className="flex flex-col gap-2 border-b-2 border-gray-300 px-4 py-4 last:border-b-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                            <span className="flex min-w-0 flex-col">
                                {label}
                                {item.detail && <span className="text-xs text-gray-500">{item.detail}</span>}
                            </span>
                            <span className="whitespace-nowrap tabular-nums">
                                <span className="font-bold">{formatCurrency(item.value, locale)}</span>
                                <span className="ml-2 text-xs text-gray-500">{formatPercent(base > 0 ? item.value / base : 0, locale)}</span>
                            </span>
                        </div>
                        <div aria-hidden="true" className="h-2 w-full bg-gray-100">
                            <div className={`h-full ${TONES[item.tone ?? "default"]}`} style={{ width: `${width}%` }} />
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}