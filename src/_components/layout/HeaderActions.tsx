"use client"

import { usePathname } from "next/navigation"
import { logout } from "@/_lib/actions"
import LanguageSwitcher from "@/_components/LanguageSwitcher"
import { localeFromPathname } from "@/_i18n/locales"

type HeaderActionsProps = {
    children: React.ReactNode
    user?: React.ReactNode
}

/**
 * Navegação e CTA do Header. Na intranet (`/[locale]/dashboard`) dão lugar ao avatar e ao
 * botão de sair: quem está lá dentro já navega pela sidebar e não precisa agendar reunião.
 */
export default function HeaderActions({ children, user }: HeaderActionsProps) {
    const pathname = usePathname()
    const locale = localeFromPathname(pathname)
    const dashboardPath = pathname?.replace(/^\/[a-z]{2}-[A-Z]{2}/, "")
    const isDashboard = dashboardPath === "/dashboard" || dashboardPath?.startsWith("/dashboard/")

    if (isDashboard) {
        return (
            <div className="on-dark ml-auto flex shrink-0 flex-row items-center gap-4 md:gap-5">
                {user}
                <LanguageSwitcher />
                <form action={logout}>
                    <input type="hidden" name="locale" value={locale} />
                    <button
                        type="submit"
                        className="cursor-pointer font-blair font-bold uppercase tracking-[0.2em] text-xs text-gray-400-dark transition-fast hover:text-white-text"
                    >
                        Sair
                    </button>
                </form>
            </div>
        )
    }

    return (
        <div className="flex w-full flex-row items-center justify-end lg:justify-between gap-3">
            {children}
        </div>
    )
}