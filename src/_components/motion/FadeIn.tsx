"use client"

import { m } from "framer-motion"
import { EASE_OUT, VIEWPORT } from "./presets"

type FadeInTag = "div" | "p" | "span" | "h3" | "figcaption"

type FadeInProps = {
    as?: FadeInTag
    /** `inView` anima ao rolar até o elemento; `mount` anima assim que a página carrega. */
    trigger?: "inView" | "mount"
    delay?: number
    duration?: number
    /** Deslocamento vertical inicial, em px. */
    y?: number
    id?: string
    className?: string
    children: React.ReactNode
}

/** Bloco de texto que aparece subindo levemente. */
export default function FadeIn({
    as = "div",
    trigger = "inView",
    delay = 0,
    duration = 0.8,
    y = 16,
    id,
    className,
    children,
}: FadeInProps) {
    const Component = m[as] as typeof m.div
    const target = { opacity: 1, y: 0 }
    const play = trigger === "mount" ? { animate: target } : { whileInView: target, viewport: VIEWPORT }

    return (
        <Component
            id={id}
            className={className}
            initial={{ opacity: 0, y }}
            transition={{ duration, delay, ease: EASE_OUT }}
            {...play}
        >
            {children}
        </Component>
    )
}