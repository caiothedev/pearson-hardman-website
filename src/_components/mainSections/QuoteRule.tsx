"use client"

import { m } from "framer-motion"
import { EASE_OUT, VIEWPORT } from "@/_components/motion"

/** Fio vertical acima da citação, que "desce" antes do texto aparecer. */
export default function QuoteRule() {
    return (
        <m.span
            aria-hidden="true"
            className="h-12 w-[2px] origin-top bg-white-text/30"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.8, ease: EASE_OUT }}
        />
    )
}