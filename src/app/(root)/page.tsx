import { redirect } from "next/navigation"
import { DEFAULT_LOCALE } from "@/_i18n/locales"

export default function LocaleEntry() {
    redirect(`/${DEFAULT_LOCALE}`)
}
