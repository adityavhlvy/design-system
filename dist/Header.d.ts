import { type ReactNode } from "react";
import { type NavItem } from "./nav";
export interface ShellLinkProps {
    to: string;
    className: string;
    children: ReactNode;
    onClick?: () => void;
    "aria-label"?: string;
    "aria-current"?: "page";
}
export type RenderLink = (props: ShellLinkProps) => ReactNode;
export interface HeaderProps {
    activePath: string;
    onSearch: () => void;
    renderLink: RenderLink;
    /** Wordmark next to the logo. */
    brand?: string;
    /** The one primary action. Pass null to hide it. It is left out of the top nav. */
    cta?: NavItem | null;
    nav?: NavItem[];
    /**
     * Quiet status after the wordmark, for pages that want to say where the
     * reader is (a section name, a step count). Purely presentational.
     */
    status?: ReactNode;
}
export declare function Header({ activePath, onSearch, renderLink, brand, cta, nav, status, }: HeaderProps): import("react").JSX.Element;
