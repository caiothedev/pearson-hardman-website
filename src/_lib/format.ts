import { DEFAULT_LOCALE, type Locale } from "@/_i18n/locales"

export function formatCurrency(value: number, locale: Locale = DEFAULT_LOCALE) {
    return new Intl.NumberFormat(locale, { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value)
}

/** Recebe uma fração (`0.25`) e devolve um percentual no locale informado. */
export function formatPercent(value: number, locale: Locale = DEFAULT_LOCALE) {
    return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(value)
}

/** Formata uma data ISO no locale informado, sem deslocamento de fuso horário. */
export function formatDate(iso: string, locale: Locale = DEFAULT_LOCALE) {
    return new Intl.DateTimeFormat(locale, { day: "2-digit", month: "short", year: "numeric", timeZone: "UTC" })
        .format(new Date(`${iso}T00:00:00Z`))
}