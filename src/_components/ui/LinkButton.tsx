import LocalizedLink from "@/_components/LocalizedLink"
import { buttonClasses, type ButtonVariant } from "./styles"

type LinkButtonProps = Omit<React.ComponentProps<typeof LocalizedLink>, "href"> & {
    href: string
    variant?: ButtonVariant
}

export default function LinkButton({ href, variant = "primary", className, children, ...rest }: LinkButtonProps) {
    return (
        <LocalizedLink href={href} className={buttonClasses(variant, className)} {...rest}>
            {children}
        </LocalizedLink>
    )
}