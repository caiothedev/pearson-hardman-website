"use client"

import Link from "next/link"
import type { ComponentProps } from "react"
import { localizeHref } from "@/_i18n/locales"
import { useLocale } from "@/_components/LocaleProvider"

type LocalizedLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
    href: string
}

export default function LocalizedLink({ href, ...props }: LocalizedLinkProps) {
    const locale = useLocale()

    return <Link href={localizeHref(locale, href)} {...props} />
}
