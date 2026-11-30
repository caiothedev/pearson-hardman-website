/**
 * Custos operacionais mockados da firma. Valores fictícios em dólares
 * americanos, consolidados por ano fiscal (`EXPENSE_YEAR`).
 */

export type ExpenseCategory = "personnel" | "office" | "research" | "litigation" | "business" | "insurance" | "other"

export type Expense = {
    id: string
    category: ExpenseCategory
    description: string
    amount: number
}

/** Ano fiscal a que os custos se referem. */
export const EXPENSE_YEAR = 2012

export const EXPENSE_CATEGORY_LABELS: Record<ExpenseCategory, string> = {
    personnel: "Pessoal",
    office: "Escritório",
    research: "Tecnologia e pesquisa",
    litigation: "Processos",
    business: "Relacionamento e viagens",
    insurance: "Seguros e taxas",
    other: "Diversos",
}

export const EXPENSES: Expense[] = [
    { id: "DS-2012-01", category: "personnel", description: "Remuneração dos sócios", amount: 4_200_000 },
    { id: "DS-2012-02", category: "personnel", description: "Salários dos associados", amount: 2_100_000 },
    { id: "DS-2012-01", category: "other", description: "Jantar da Donna com cartão corporativo", amount: 1_253 },
    { id: "DS-2012-03", category: "personnel", description: "Bônus de fim de ano", amount: 950_000 },
    { id: "DS-2012-04", category: "personnel", description: "Assistentes e paralegais", amount: 780_000 },
    { id: "DS-2012-05", category: "office", description: "Aluguel da sede na East 54th Street", amount: 1_440_000 },
    { id: "DS-2012-06", category: "office", description: "Manutenção, limpeza e segurança", amount: 180_000 },
    { id: "DS-2012-07", category: "research", description: "Infraestrutura de TI e licenças", amount: 320_000 },
    { id: "DS-2012-08", category: "research", description: "Bases de pesquisa jurídica", amount: 210_000 },
    { id: "DS-2012-09", category: "litigation", description: "Custas judiciais e peritos", amount: 540_000 },
    { id: "DS-2012-10", category: "litigation", description: "Investigadores particulares", amount: 95_000 },
    { id: "DS-2012-11", category: "business", description: "Eventos e relacionamento com clientes", amount: 260_000 },
    { id: "DS-2012-12", category: "business", description: "Viagens e hospedagem", amount: 230_000 },
    { id: "DS-2012-13", category: "business", description: "Ingressos de temporada dos Knicks", amount: 48_000 },
    { id: "DS-2012-14", category: "insurance", description: "Seguro de responsabilidade profissional", amount: 310_000 },
    { id: "DS-2012-15", category: "insurance", description: "Anuidades da ordem e licenças", amount: 42_000 },
    { id: "DS-2012-16", category: "other", description: "Café, papelaria e afins", amount: 36_000 },
]