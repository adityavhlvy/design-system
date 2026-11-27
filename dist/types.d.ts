/** Icon keys ChannelList knows. Anything else falls back to a plain link icon. */
export type ChannelKind = "email" | "phone" | "linkedin" | "github" | "gitlab" | "instagram" | "spotify";
export interface Channel {
    name: string;
    /** Picks the icon. Defaults to the lowercased name, so labels can change without losing the icon. */
    kind?: ChannelKind;
    handle: string;
    href: string;
    external: boolean;
}
export interface ShellProfile {
    name: string;
    quote: string;
    /** Small print after the copyright line. */
    colophon?: string;
}
