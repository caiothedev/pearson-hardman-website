import { FadeIn, SplitText } from "@/_components/motion"
import { container } from "@/_components/ui/styles"

type StatusPageProps = {
    eyebrow: string
    title: string
    description: string
    children?: React.ReactNode
}

/** Layout compartilhado por not-found, error e loading. */
export default function StatusPage({ eyebrow, title, description, children }: StatusPageProps) {
    return (
        <main id="conteudo" tabIndex={-1} className="flex flex-1 items-center py-24 md:py-40 focus:outline-none">
            <div className={`${container} flex flex-col items-start gap-6`}>
                <FadeIn as="p" trigger="mount" y={8} className="font-blair font-bold uppercase tracking-[0.2em] text-xs md:text-sm text-gray-500">
                    {eyebrow}
                </FadeIn>
                <SplitText
                    as="h1"
                    trigger="mount"
                    delay={0.15}
                    text={title}
                    className="max-w-3xl font-blair font-medium uppercase tracking-[0.08em] leading-tight text-[clamp(2rem,5vw,3.5rem)]"
                />
                <FadeIn as="p" trigger="mount" delay={0.5} className="max-w-xl text-base md:text-lg leading-relaxed text-gray-500">
                    {description}
                </FadeIn>
                {children && (
                    <FadeIn trigger="mount" delay={0.65} className="flex flex-col sm:flex-row gap-4 pt-4">
                        {children}
                    </FadeIn>
                )}
            </div>
        </main>
    )
}