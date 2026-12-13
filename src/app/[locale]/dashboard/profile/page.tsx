import type { Metadata } from "next"
import { Suspense } from "react"
import { notFound } from "next/navigation"
import LocalizedLink from "@/_components/LocalizedLink"
import Image from "next/image"
import PageHeader from "@/_components/dashboard/PageHeader"
import Panel, { dashboardContainer, panelHeading } from "@/_components/dashboard/Panel"
import PanelSkeleton from "@/_components/dashboard/PanelSkeleton"
import { ClientStatusBadge } from "@/_components/dashboard/StatusBadge"
import { buttonClasses } from "@/_components/ui/styles"
import { getClients, getProfile } from "@/_lib/data"
import { logout } from "@/_lib/actions"
import { formatCurrency } from "@/_lib/format"
import { ADDRESS } from "@/_data/site"
import { NO_CLIENTS_MESSAGE, PARTNER_ROLES, ROLE_LABELS } from "@/_data/users"
import { isLocale, type Locale } from "@/_i18n/locales"

export const metadata: Metadata = {
    title: "Perfil",
}

export default async function ProfilePage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale: localeParam } = await params
    if (!isLocale(localeParam)) notFound()
    const locale: Locale = localeParam

    return (
        <div className={dashboardContainer}>
            <Suspense fallback={<PanelSkeleton rows={8} />}>
                <Profile locale={locale} />
            </Suspense>
        </div>
    )
}

async function Profile({ locale }: { locale: Locale }) {
    const [user, clients] = await Promise.all([getProfile(locale), getClients(locale)])

    const myClients = clients.filter((client) => client.partnerId === user.id)
    const isPartner = PARTNER_ROLES.includes(user.role)
    const myContracts = myClients.flatMap((client) => client.contracts)
    const openValue = myContracts
        .filter((contract) => contract.status !== "closed")
        .reduce((sum, contract) => sum + contract.value, 0)

    const details = [
        { label: "Nome", value: user.name },
        { label: "Função", value: ROLE_LABELS[user.role] },
        { label: "Cargo", value: user.title },
        { label: "E-mail", value: user.email },
        { label: "Matrícula", value: user.id },
        { label: "Escritório", value: `${ADDRESS.street}, ${ADDRESS.city}` },
    ]

    const stats = [
        { label: "Clientes", value: String(myClients.length) },
        { label: "Contratos vigentes", value: String(myContracts.filter((contract) => contract.status === "active").length) },
        { label: "Valor em aberto", value: formatCurrency(openValue, locale) },
    ]

    return (
        <>
            <PageHeader
                eyebrow="Perfil"
                title={user.name}
                description="Sempre revise seus dados para garantir uma comunicação e postura eficaz dentro da firma."
            />
            <Panel className="flex flex-col sm:flex-row">
                <div className="shrink-0 border-b-2 border-gray-300 p-4 sm:border-b-0 sm:border-r-2 sm:p-0">
                    <div className="relative flex aspect-[3/4] w-32 items-center justify-center overflow-hidden bg-gray-800 text-white-text sm:w-48 lg:w-56">
                        {user.image ? (
                            <Image
                                src={user.image}
                                alt={`Foto de ${user.name}`}
                                fill
                                sizes="(min-width: 1024px) 424px, (min-width: 640px) 392px, 288px"
                                draggable={false}
                                className="object-cover object-top"
                            />
                        ) : (
                            <span aria-label={user.name} className="font-blair font-medium text-3xl tracking-[0.1em]">{user.initials}</span>
                        )}
                    </div>
                </div>
                <div className="min-w-0 flex-1">
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Dados pessoais</h2>
                    </div>
                    <dl className="grid grid-cols-1 gap-px bg-gray-300 sm:grid-cols-2 lg:grid-cols-3">
                        {details.map((detail) => (
                            <div key={detail.label} className="flex flex-col gap-1 bg-white-background p-5">
                                <dt className={panelHeading}>{detail.label}</dt>
                                <dd className="break-words">{detail.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </Panel>
            <div className="grid grid-cols-1 gap-10 2xl:grid-cols-3">
                <Panel className="2xl:col-span-2">
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Sua carteira</h2>
                    </div>
                    {isPartner ? (
                        <>
                            <ul className="grid grid-cols-1 gap-px border-b-2 border-gray-300 bg-gray-300 sm:grid-cols-3">
                                {stats.map((stat) => (
                                    <li key={stat.label} className="flex flex-col gap-2 bg-white-background p-5">
                                        <span className={panelHeading}>{stat.label}</span>
                                        <span className="font-blair font-medium text-2xl tabular-nums whitespace-nowrap">{stat.value}</span>
                                    </li>
                                ))}
                            </ul>
                            {myClients.length > 0 ? (
                                <ul>
                                    {myClients.map((client) => (
                                        <li key={client.id} className="border-b-2 border-gray-300 last:border-b-0">
                                            <LocalizedLink
                                                href={`/dashboard/clients/${client.id}`}
                                                className="flex items-center justify-between gap-4 px-4 py-4 transition-fast hover:bg-gray-100"
                                            >
                                                <span className="flex flex-col">
                                                    <span className="font-bold">{client.name}</span>
                                                    <span className="text-xs text-gray-500">{client.industry}</span>
                                                </span>
                                                <ClientStatusBadge status={client.status} />
                                            </LocalizedLink>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="px-4 py-8 text-sm leading-relaxed text-gray-500">Nenhum cliente sob sua responsabilidade.</p>
                            )}
                        </>
                    ) : (
                        <p className="px-4 py-8 text-sm leading-relaxed text-gray-500">
                            {NO_CLIENTS_MESSAGE[user.role] ?? "Nenhum cliente sob sua responsabilidade."}
                        </p>
                    )}
                </Panel>
                <Panel>
                    <div className="border-b-2 border-gray-300 px-4 py-4">
                        <h2 className={panelHeading}>Acesso</h2>
                    </div>
                    <div className="flex flex-col items-start gap-6 px-4 py-6">
                        {/* Sem banco de dados, não há como alterar a senha: é ficção. */}
                        <p className="text-sm leading-relaxed text-gray-500">
                            Senhas e dados cadastrais só podem ser alterados pelo departamento de TI. Ou pela Donna, que é mais rápida.
                        </p>
                        <form action={logout}>
                            <input type="hidden" name="locale" value={locale} />
                            <button type="submit" className={buttonClasses("dark")}>
                                Sair da intranet
                            </button>
                        </form>
                    </div>
                </Panel>
            </div>
        </>
    )
}