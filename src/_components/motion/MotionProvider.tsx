"use client"

import { LazyMotion, MotionConfig, domAnimation } from "framer-motion"

/**
 * Configuração global do framer-motion.
 *
 * - `LazyMotion` + `domAnimation` carrega só as features que usamos
 *   (animações, variants, whileInView), mantendo o bundle pequeno. Com `strict`,
 *   usar `motion.*` em vez de `m.*` gera erro, o que evita importar o pacote inteiro.
 * - `reducedMotion="user"` respeita `prefers-reduced-motion`: com a preferência
 *   ativa, transformações (deslocamentos) são desligadas e só a opacidade anima.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
    return (
        <LazyMotion features={domAnimation} strict>
            <MotionConfig reducedMotion="user">{children}</MotionConfig>
        </LazyMotion>
    )
}