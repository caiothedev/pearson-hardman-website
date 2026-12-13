export const LOCALES = ["pt-BR", "en-US", "es-ES"] as const

export type Locale = (typeof LOCALES)[number]

export const DEFAULT_LOCALE: Locale = "pt-BR"

export const LOCALE_OPTIONS: Record<Locale, { label: string; flag: string; openGraph: string }> = {
    "pt-BR": { label: "Português", flag: "/countries/PT-BR.png", openGraph: "pt_BR" },
    "en-US": { label: "English", flag: "/countries/EN-US.png", openGraph: "en_US" },
    "es-ES": { label: "Español", flag: "/countries/ES-ES.png", openGraph: "es_ES" },
}

export function isLocale(value: string): value is Locale {
    return LOCALES.some((locale) => locale === value)
}

export function localeFromPathname(pathname: string | null): Locale {
    const segment = pathname?.split("/")[1]
    return segment && isLocale(segment) ? segment : DEFAULT_LOCALE
}

export function localizeHref(locale: Locale, href: string): string {
    if (href.startsWith("#") || href.startsWith("?")) return href

    const url = new URL(href, "https://pearson-hardman.invalid")
    if (url.origin !== "https://pearson-hardman.invalid") return href

    const segments = url.pathname.split("/")
    if (segments[1] && isLocale(segments[1])) segments.splice(1, 1)

    const localizedPath = segments.slice(1).filter(Boolean).join("/")
    const pathname = localizedPath ? `/${locale}/${localizedPath}` : `/${locale}`
    return `${pathname}${url.search}${url.hash}`
}

export function replacePathLocale(pathname: string, locale: Locale): string {
    const segments = pathname.split("/")
    if (segments[1] && isLocale(segments[1])) segments[1] = locale
    else segments.splice(1, 0, locale)
    return segments.join("/") || `/${locale}`
}

export function localeAlternates(pathname: string, locale: Locale) {
    return {
        canonical: localizeHref(locale, pathname),
        languages: {
            "pt-BR": localizeHref("pt-BR", pathname),
            "en-US": localizeHref("en-US", pathname),
            "es-ES": localizeHref("es-ES", pathname),
        },
    }
}
