import type { Variants } from "framer-motion"

/**
 * Presets de movimento compartilhados. A direção de arte pede algo "quieto":
 * nada pisca, nada compete por atenção. Por isso: curvas de saída longas,
 * deslocamentos curtos e cada animação acontece uma única vez.
 */

/** Ease-out suave (próximo de `easeOutQuint`), usado em todas as entradas. */
export const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Dispara quando o elemento entra 10% na viewport, e só uma vez. */
export const VIEWPORT = { once: true, margin: "0px 0px -10% 0px" } as const

/** Item que sobe e aparece. Usado por `StaggerItem`. */
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_OUT } },
}

/** Container que só orquestra o atraso entre os filhos. */
export function staggerContainer(stagger = 0.08, delayChildren = 0): Variants {
    return {
        hidden: {},
        visible: { transition: { staggerChildren: stagger, delayChildren } },
    }
}

/** Palavra que sobe por trás de uma máscara. Usado por `SplitText`. */
export const wordReveal: Variants = {
    hidden: { y: "110%", opacity: 0 },
    visible: { y: "0%", opacity: 1, transition: { duration: 0.9, ease: EASE_OUT } },
}