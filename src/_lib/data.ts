import "server-only"
import { cache } from "react"
import { redirect } from "next/navigation"
import { USERS, type User } from "@/_data/users"
import { CLIENTS, type Client } from "@/_data/clients"
import { CONTRACTS, type Contract } from "@/_data/contracts"
import { EXPENSES, type Expense } from "@/_data/expenses"
import { getSessionUserId } from "@/_lib/session"
import { DEFAULT_LOCALE, type Locale } from "@/_i18n/locales"

/**
 * Camada de acesso a dados (DAL). Todo dado interno passa por aqui, e toda
 * função verifica a sessão antes de responder. O `proxy.ts` só faz o
 * redirecionamento otimista; a verificação que vale é esta.
 */

/** Dados do usuário que podem ir para a interface (sem e-mail nem senha). */
export type SessionUser = Pick<User, "id" | "name" | "initials" | "title" | "role" | "image">

/** Usuário logado. Redireciona para o login localizado se não houver sessão válida. */
export const getCurrentUser = cache(async (locale: Locale = DEFAULT_LOCALE): Promise<SessionUser> => {
    const userId = await getSessionUserId()
    const user = userId ? USERS.find((item) => item.id === userId) : undefined
    if (!user) redirect(`/${locale}/login`)

    const { id, name, initials, title, role, image } = user
    return { id, name, initials, title, role, image }
})

/**
 * Perfil do usuário logado. Inclui o e-mail porque é o próprio dono quem vê;
 * use só em Server Components, nunca repasse para componentes cliente.
 */
export type Profile = SessionUser & Pick<User, "email">

export async function getProfile(locale: Locale = DEFAULT_LOCALE): Promise<Profile> {
    const user = await getCurrentUser(locale)
    const email = USERS.find((item) => item.id === user.id)?.email ?? ""
    return { ...user, email }
}

export type ClientWithPartner = Client & { partnerName: string; contracts: Contract[] }

function withRelations(client: Client): ClientWithPartner {
    return {
        ...client,
        partnerName: USERS.find((user) => user.id === client.partnerId)?.name ?? "Sem sócio",
        contracts: CONTRACTS.filter((contract) => contract.clientId === client.id),
    }
}

export async function getClients(locale: Locale = DEFAULT_LOCALE): Promise<ClientWithPartner[]> {
    await getCurrentUser(locale)
    return CLIENTS.map(withRelations).sort((a, b) => a.name.localeCompare(b.name, locale))
}

export async function getClient(id: string, locale: Locale = DEFAULT_LOCALE): Promise<ClientWithPartner | null> {
    await getCurrentUser(locale)
    const client = CLIENTS.find((item) => item.id === id)
    return client ? withRelations(client) : null
}

export type ContractWithClient = Contract & { clientName: string }

export async function getContracts(locale: Locale = DEFAULT_LOCALE): Promise<ContractWithClient[]> {
    await getCurrentUser(locale)
    return CONTRACTS.map((contract) => ({
        ...contract,
        clientName: CLIENTS.find((client) => client.id === contract.clientId)?.name ?? "Cliente desconhecido",
    })).sort((a, b) => b.startDate.localeCompare(a.startDate))
}

/** Custos operacionais do ano fiscal, do maior para o menor. */
export async function getExpenses(locale: Locale = DEFAULT_LOCALE): Promise<Expense[]> {
    await getCurrentUser(locale)
    return [...EXPENSES].sort((a, b) => b.amount - a.amount)
}