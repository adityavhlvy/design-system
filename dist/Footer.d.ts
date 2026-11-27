import { type NavItem } from "./nav";
import type { Channel, ShellProfile } from "./types";
import type { RenderLink } from "./Header";
export interface FooterProps {
    profile: ShellProfile;
    channels: Channel[];
    renderLink: RenderLink;
    nav?: NavItem[];
}
export declare function Footer({ profile, channels, renderLink, nav }: FooterProps): import("react").JSX.Element;
