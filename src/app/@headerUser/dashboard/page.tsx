import { Suspense } from "react"
import HeaderUser from "@/_components/HeaderUser"

/** Avatar do usuário no Header, só nas rotas da intranet (lê a sessão). */
export default function HeaderUserSlot() {
    return (
        <Suspense fallback={<div className="size-8 shrink-0 rounded-full bg-gray-800" />}>
            <HeaderUser />
        </Suspense>
    )
}