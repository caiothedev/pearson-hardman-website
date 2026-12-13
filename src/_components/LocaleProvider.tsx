"use client"

import { createContext, useContext } from "react"
import { DEFAULT_LOCALE, type Locale } from "@/_i18n/locales"

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE)

export function LocaleProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
    return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>
}

export function useLocale() {
    return useContext(LocaleContext)
}
