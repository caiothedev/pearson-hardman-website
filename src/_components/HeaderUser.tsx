import Link from "next/link"
import Avatar from "@/_components/ui/Avatar"
import { getCurrentUser } from "@/_lib/data"

/** Avatar do usuário logado, com link para o perfil. */
export default async function HeaderUser() {
    const user = await getCurrentUser()

    return (
        <Link href="/dashboard/profile" aria-label={`Perfil de ${user.name}`} title={user.name} className="shrink-0 hover:brightness-75 rounded-full transition-fast">
            <Avatar name={user.name} initials={user.initials} image={user.image} size={32} />
        </Link>
    )
}