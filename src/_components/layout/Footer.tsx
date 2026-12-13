import { Suspense } from "react"
import { ADDRESS, NAV_LINKS, PRACTICE_AREAS } from "@/_data/site"
import { container } from "@/_components/ui/styles"
import LocalizedLink from "@/_components/LocalizedLink"
import LanguageSwitcher from "@/_components/LanguageSwitcher"

const headingClass = "font-blair font-bold uppercase tracking-[0.2em] text-xs text-white-text mb-5"
const linkClass = "text-sm text-gray-400-dark hover:text-white-text transition-fast"

export default function Footer() {
    return (
        <footer className="on-dark flex flex-col bg-black-background text-white-text">
            <div className={`${container} grid grid-cols-1 gap-12 py-16 md:py-20 lg:grid-cols-12`}>
                <div className="flex flex-col gap-4 items-start justify-between lg:col-span-4">
                    <div className="flex flex-col gap-6">
                        <div className="flex flex-col leading-[3px]">
                            <span className="pearson-hardman-font font-medium uppercase text-xl">
                                Pearson Hardman
                            </span>
                            <span className="font-blair font-light uppercase tracking-[0.5em] text-[0.65rem] text-gray-400-dark mt-2">
                                Advogados
                            </span>
                        </div>
                        <address className="not-italic text-sm leading-relaxed text-gray-400-dark">
                            <p>{ADDRESS.street}</p>
                            <p>{ADDRESS.city}</p>
                            <p className="flex flex-col mt-2">
                                <a href={ADDRESS.phoneHref} className={linkClass}>
                                    {ADDRESS.phone}
                                </a>
                                <a href={ADDRESS.faxHref} className={linkClass}>
                                    {ADDRESS.fax}
                                </a>
                            </p>
                        </address>
                    </div>
                    <Suspense fallback={<div className="h-10" />}>
                        <LanguageSwitcher />
                    </Suspense>
                </div>
                <div className="grid grid-cols-1 md:gap-8 lg:gap-9 xl:gap-10 sm:grid-cols-3 lg:col-span-8">
                    <nav aria-labelledby="footer-firma" className="flex flex-col gap-2">
                        <h2 id="footer-firma" className={headingClass}>Firma</h2>
                        <ul className="flex flex-col gap-3">
                            {NAV_LINKS.map((link) => (
                                <li key={link.href}>
                                    <LocalizedLink href={link.href} className={linkClass}>{link.label}</LocalizedLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <nav aria-labelledby="footer-atuacao" className="flex flex-col gap-2">
                        <h2 id="footer-atuacao" className={headingClass}>Atuação</h2>
                        <ul className="flex flex-col gap-3">
                            {PRACTICE_AREAS.map((area) => (
                                <li key={area.title}>
                                    <LocalizedLink href="/#atuacao" className={linkClass}>{area.title}</LocalizedLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <nav aria-labelledby="footer-contato" className="flex flex-col gap-2">
                        <h2 id="footer-contato" className={headingClass}>Contato</h2>
                        <ul className="flex flex-col gap-3">
                            <li><LocalizedLink href="/#contato" className={linkClass}>Agende uma reunião</LocalizedLink></li>
                            <li><LocalizedLink href="/#carreiras" className={linkClass}>Trabalhe conosco</LocalizedLink></li>
                            <li><a href={ADDRESS.phoneHref} className={linkClass}>{ADDRESS.phone}</a></li>
                        </ul>
                    </nav>
                    <nav aria-labelledby="footer-interno" className="flex flex-col gap-2">
                        <h2 id="footer-interno" className={headingClass}>Interno</h2>
                        <ul className="flex flex-col gap-3">
                            <li><LocalizedLink href="/manifest" className={linkClass}>Manifesto</LocalizedLink></li>
                            <li><LocalizedLink href="/dashboard" className={linkClass}>Acesso ao sistema</LocalizedLink></li>
                        </ul>
                    </nav>
                </div>
            </div>
            <div className={container}>
                <hr className="border-0 border-t-2 border-white-text/10" />
            </div>
            <div className={`${container} flex flex-col items-center gap-3 py-8 text-xs leading-relaxed text-gray-400-dark md:flex-row md:justify-between md:gap-8`}>
                <p className="max-w-3xl">
                    O conteúdo deste site é ficcional. A Pearson Hardman é a firma de advocacia da série <em>Suits</em>.
                    Este é um projeto de fã e de portfólio, sem fins comerciais e sem vínculo com a USA Network,
                    a NBCUniversal ou a Universal Content Productions. Nada aqui constitui aconselhamento jurídico.
                </p>
                <p className="shrink-0">
                    Desenvolvido por{" "}
                    <a href="https://github.com/caiothedev" className="underline underline-offset-4 hover:text-white-text transition-fast">
                        Caio Oliveira
                    </a>
                </p>
            </div>
        </footer>
    )
}