"use client"

import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { useId, useState } from "react"
import { isLocale, LOCALES, LOCALE_OPTIONS, replacePathLocale } from "@/_i18n/locales"
import { useLocale } from "@/_components/LocaleProvider"

export default function LanguageSwitcher() {
    const pathname = usePathname()
    const router = useRouter()
    const selectId = useId()
    const locale = useLocale()
    const [isOpen, setIsOpen] = useState(false)

    function changeLocale(nextLocale: string) {
        if (!isLocale(nextLocale) || nextLocale === locale) {
            setIsOpen(false)
            return
        }

        const path = replacePathLocale(pathname ?? "/", nextLocale)
        router.push(`${path}${window.location.search}${window.location.hash}`, { scroll: false })

        setIsOpen(false)
    }

    return (
        <div className="relative">
            <button
                type="button"
                aria-label="Alterar idioma"
                aria-expanded={isOpen}
                aria-haspopup="listbox"
                onClick={() => setIsOpen((current) => !current)}
                className="flex size-10 cursor-pointer items-center justify-center transition-fast"
            >
                <Image
                    src={LOCALE_OPTIONS[locale].flag}
                    alt=""
                    width={24}
                    height={16}
                    className="h-4 w-6 object-cover"
                />
            </button>
            {isOpen && (
                <>
                    <button
                        type="button"
                        aria-label="Fechar seletor de idioma"
                        className="fixed inset-0 z-40 cursor-default"
                        onClick={() => setIsOpen(false)}
                    />
                    <div
                        id={selectId}
                        role="listbox"
                        aria-label="Selecionar idioma"
                        className="absolute right-0 top-full z-50 mt-2 min-w-40 overflow-hidden border border-white/10 bg-black-background p-1"
                    >
                        {LOCALES.map((supportedLocale) => (
                            <button
                                key={supportedLocale}
                                type="button"
                                role="option"
                                aria-selected={locale === supportedLocale}
                                onClick={() => changeLocale(supportedLocale)}
                                className="flex w-full cursor-pointer items-center gap-3 px-3 py-2 text-left text-xs font-semibold text-white-text transition-fast hover:bg-white/10 aria-selected:bg-white/10"
                            >
                                <Image
                                    src={LOCALE_OPTIONS[supportedLocale].flag}
                                    alt=""
                                    width={24}
                                    height={16}
                                    className="h-4 w-6 object-cover"
                                />
                                <span>
                                    {LOCALE_OPTIONS[supportedLocale].label}
                                </span>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
