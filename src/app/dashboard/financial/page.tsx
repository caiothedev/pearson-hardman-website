import type { Metadata } from "next"
import PageHeader from "@/_components/dashboard/PageHeader"
import { dashboardContainer } from "@/_components/dashboard/Panel"

export const metadata: Metadata = {
    title: "Financeiro",
}

export default function Financial() {
    return (
        <div className={dashboardContainer}>
            <PageHeader
                eyebrow="Financeiro"
                title="Controle Financeiro e Relatórios"
                description="Gerencie as finanças, visualize relatórios detalhados e acompanhe o desempenho financeiro da firma."
            />
        </div>
    )
}