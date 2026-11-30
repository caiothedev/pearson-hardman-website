"use client"

import { m } from "framer-motion"
import { VIEWPORT, fadeUp, staggerContainer } from "./presets"

type StaggerTag = "ul" | "ol" | "dl" | "div"
type StaggerItemTag = "li" | "div" | "span" | "p" | "h3"

type StaggerProps = {
    as?: StaggerTag
    /** Intervalo entre um item e o próximo, em segundos. */
    stagger?: number
    delay?: number
    className?: string
    children: React.ReactNode
}

/**
 * Container que dispara, ao entrar na viewport, a animação de todos os
 * `StaggerItem` dentro dele, um depois do outro (na ordem do DOM).
 */
export function Stagger({ as = "div", stagger = 0.08, delay = 0, className, children }: StaggerProps) {
    const Component = m[as] as typeof m.div

    return (
        <Component
            className={className}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT}
            variants={staggerContainer(stagger, delay)}
        >
            {children}
        </Component>
    )
}

type StaggerItemProps = {
    as?: StaggerItemTag
    className?: string
    children: React.ReactNode
}

/**
 * Item de um `Stagger`. Não precisa ser filho direto: herda o estado pelo
 * contexto do framer-motion. Evite usar em elementos com `transition: all`
 * (`.transition-normal`), pois a transição CSS brigaria com a animação.
 */
export function StaggerItem({ as = "div", className, children }: StaggerItemProps) {
    const Component = m[as] as typeof m.div

    return (
        <Component className={className} variants={fadeUp}>
            {children}
        </Component>
    )
}