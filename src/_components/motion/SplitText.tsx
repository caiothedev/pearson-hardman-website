"use client"

import { m } from "framer-motion"
import { VIEWPORT, staggerContainer, wordReveal } from "./presets"

type SplitTextTag = "h1" | "h2" | "p"

type SplitTextProps = {
    text: string
    as?: SplitTextTag
    trigger?: "inView" | "mount"
    delay?: number
    /** Intervalo entre uma palavra e a próxima, em segundos. */
    stagger?: number
    id?: string
    className?: string
}

/**
 * Revela o texto palavra por palavra, cada uma subindo por trás de uma máscara,
 * como uma placa sendo descoberta.
 *
 * Acessibilidade: o texto completo fica num `sr-only`, e as palavras animadas
 * ficam com `aria-hidden`. Leitores de tela leem a frase inteira (e o nome
 * acessível usado por `aria-labelledby` continua correto), sem soletrar palavra a palavra.
 */
export default function SplitText({
    text,
    as: Tag = "p",
    trigger = "inView",
    delay = 0,
    stagger = 0.06,
    id,
    className,
}: SplitTextProps) {
    const words = text.split(" ")
    const play = trigger === "mount" ? { animate: "visible" } : { whileInView: "visible", viewport: VIEWPORT }

    return (
        <Tag id={id} className={className}>
            <span className="sr-only">{text}</span>
            <m.span aria-hidden="true" initial="hidden" variants={staggerContainer(stagger, delay)} {...play}>
                {words.map((word, index) => (
                    <span key={`${word}-${index}`}>
                        {/* overflow-y-clip mascara só na vertical, sem cortar itálicos e acentos laterais. */}
                        <span className="inline-block overflow-y-clip pb-[0.12em] -mb-[0.12em] align-bottom">
                            <m.span className="inline-block will-change-transform" variants={wordReveal}>
                                {word}
                            </m.span>
                        </span>
                        {index < words.length - 1 && " "}
                    </span>
                ))}
            </m.span>
        </Tag>
    )
}