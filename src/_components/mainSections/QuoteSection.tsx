import { FadeIn, SplitText } from "@/_components/motion"
import { container } from "@/_components/ui/styles"
import QuoteRule from "./QuoteRule"

const QUOTE = "“Quando você está encurralado, você não negocia. Você muda as regras da negociação.”"

export default function QuoteSection() {
    return (
        <section aria-label="Nossa filosofia" className="on-dark bg-black-background text-white-text py-20 md:py-32">
            <figure className={`${container} flex flex-col items-center gap-8 text-center`}>
                <QuoteRule />
                <blockquote className="max-w-4xl">
                    <SplitText
                        text={QUOTE}
                        delay={0.3}
                        stagger={0.05}
                        className="italic leading-snug text-[clamp(1.75rem,4vw,3rem)]"
                    />
                </blockquote>
                <FadeIn
                    as="figcaption"
                    delay={1.1}
                    y={8}
                    className="font-blair font-bold uppercase tracking-[0.2em] text-xs md:text-sm text-gray-400-dark"
                >
                    Princípio da casa
                </FadeIn>
            </figure>
        </section>
    )
}