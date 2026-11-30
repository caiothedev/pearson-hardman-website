import Image from "next/image"
import LinkButton from "@/_components/ui/LinkButton"
import { FadeIn, SplitText } from "@/_components/motion"
import { container } from "@/_components/ui/styles"

export default function HeroSection() {
    return (
        <section
            id="hero-section"
            aria-labelledby="hero-title"
            className="on-dark relative isolate flex min-h-[85svh] overflow-hidden bg-black-background text-white-text"
        >
            <Image
                src="/images/hero-background.webp"
                alt=""
                fill
                preload
                quality={80}
                sizes="100vw"
                draggable={false}
                className="-z-20 bg-black-background object-cover object-[50%_20%]"
            />
            <div aria-hidden="true" className="hero-image-gradient absolute inset-0 -z-10" />
            <div className={`${container} flex flex-col items-center justify-end gap-5 pt-40 pb-16 text-center md:gap-7 md:pb-24`}>
                <FadeIn
                    as="p"
                    trigger="mount"
                    delay={0.1}
                    y={8}
                    className="font-blair font-bold uppercase tracking-[0.2em] text-xs md:text-sm text-gray-400-dark"
                >
                    Manhattan - Nova York
                </FadeIn>
                <SplitText
                    as="h1"
                    id="hero-title"
                    trigger="mount"
                    delay={0.25}
                    stagger={0.07}
                    text="Nós não jogamos com as probabilidades."
                    className="max-w-3xl text-balance font-blair font-medium uppercase tracking-[0.04em] md:tracking-[0.06em] leading-[1.1] text-[clamp(1.375rem,4.2vw,2.5rem)]"
                />
                <FadeIn as="p" trigger="mount" delay={0.75} className="max-w-2xl text-pretty text-base md:text-lg leading-relaxed text-gray-300">
                    Há décadas, a Pearson Hardman representa as empresas, os executivos e os investidores que não podem se dar ao luxo de perder. Nós fechamos.
                </FadeIn>
                <FadeIn
                    trigger="mount"
                    delay={0.95}
                    className="flex w-full flex-col items-stretch justify-center gap-6 lg:gap-5 pt-2 sm:w-auto sm:flex-row sm:items-center"
                >
                    <LinkButton href="/#contato" variant="primary">
                        Fale com um sócio
                    </LinkButton>
                    <LinkButton href="/#atuacao" variant="outline">
                        Áreas de atuação
                    </LinkButton>
                </FadeIn>
            </div>
        </section>
    )
}