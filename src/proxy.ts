import { NextResponse, type NextRequest } from "next/server"
import { DEFAULT_LOCALE, isLocale } from "@/_i18n/locales"

/**
 * Redireciona rotas antigas e protege a intranet por locale. A assinatura da
 * sessão continua sendo verificada em `src/_lib/data.ts`, perto dos dados.
 */
const SESSION_COOKIE = "ph_session"

export function proxy(request: NextRequest) {
    const locale = request.nextUrl.pathname.split("/")[1]
    if (!locale || !isLocale(locale)) {
        const legacyRoute = /^\/(login|forgot-password|manifest|dashboard)(\/.*)?$/.test(request.nextUrl.pathname)
        if (!legacyRoute) return NextResponse.next()

        const destination = request.nextUrl.clone()
        destination.pathname = `/${DEFAULT_LOCALE}${request.nextUrl.pathname}`
        if (request.nextUrl.pathname.startsWith("/dashboard") && !request.cookies.has(SESSION_COOKIE)) {
            destination.pathname = `/${DEFAULT_LOCALE}/login`
            destination.search = ""
        }
        return NextResponse.redirect(destination)
    }

    if (!request.cookies.has(SESSION_COOKIE)) {
        return NextResponse.redirect(new URL(`/${locale}/login`, request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: [
        "/login",
        "/forgot-password",
        "/manifest",
        "/dashboard",
        "/dashboard/:path*",
        "/:locale/dashboard",
        "/:locale/dashboard/:path*",
    ],
}