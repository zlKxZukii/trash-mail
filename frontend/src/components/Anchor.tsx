import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export type AnchorType = {
    to: string;
    label: ReactNode;
    classProps?: string;
    href?: boolean;
    target?: string;
};

const Anchor = ({ to, label, classProps, href = false, target }: AnchorType) => {
    const AnchorClasses = `${classProps || ""} hover:text-scaletta transition-all duration-150 ease-linear`

    if (href) {
        const rel = target === "_blank" ? "noopener noreferrer" : undefined;
        return (
            <a rel={rel} key={to} target={target} className={AnchorClasses} href={to}>{label}</a>
        )
    }

    return (
        <Link className={AnchorClasses} key={to} to={to} >{label}</Link>
    )
}

export default Anchor