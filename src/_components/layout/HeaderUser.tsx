import Avatar from "@/_components/ui/Avatar"
import { getCurrentUser } from "@/_lib/data"
import LocalizedLink from "@/_components/LocalizedLink"
import type { Locale } from "@/_i18n/locales"

/** Avatar do usuário logado, com link para o perfil. */
export default async function HeaderUser({ locale }: { locale: Locale }) {
    const user = await getCurrentUser(locale)

    return (
        <LocalizedLink href="/dashboard/profile" aria-label={`Perfil de ${user.name}`} title={user.name} className="shrink-0 hover:brightness-75 rounded-full transition-fast">
            <Avatar name={user.name} initials={user.initials} image={user.image} size={32} />
        </LocalizedLink>
    )
}