import { Suspense } from "react"
import MobileMenu from "@/_components/layout/MobileMenu"
import HeaderActions from "@/_components/layout/HeaderActions"
import LocalizedLink from "@/_components/LocalizedLink"
import { NAV_LINKS } from "@/_data/site"
import HeaderContainer, { HeaderContainerFallback } from "@/_components/layout/HeaderContainer"

type HeaderProps = {
    user?: React.ReactNode
}

export default function Header({ user }: HeaderProps) {
    return (
        <header className="sticky top-0 z-50 bg-black-background text-white-text">
            <Suspense fallback={<HeaderContainerFallback />}>
                <HeaderContainer>
                    <HeaderActions user={user}>
                        <nav aria-label="Navegação principal" className="hidden lg:block">
                            <ul className="flex flex-row items-center gap-5 lg:gap-6">
                                {NAV_LINKS.map((link) => (
                                    <li key={link.href}>
                                        <LocalizedLink
                                            href={link.href}
                                            className="group relative py-2 px-1 font-bold uppercase text-xs tracking-[0.2em] text-gray-400-dark hover:text-white-text transition-normal"
                                        >
                                            {link.label}
                                        </LocalizedLink>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                        <MobileMenu />
                        <LocalizedLink href="/#contato" className="hidden sm:inline-flex items-center justify-center gap-2 min-h-10 px-5 font-blair font-bold uppercase text-sm text-center cursor-pointer transition-normal disabled:cursor-not-allowed disabled:opacity-50 bg-white-background text-black-text border border-white-background hover:bg-transparent hover:text-white-text">
                            Agendar Reunião
                        </LocalizedLink>
                    </HeaderActions>
                </HeaderContainer>
            </Suspense>
        </header>
    )
}