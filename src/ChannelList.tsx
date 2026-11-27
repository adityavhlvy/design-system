import type { IconType } from "react-icons";
import {
  PiArrowUpRightBold,
  PiEnvelopeSimpleBold,
  PiGithubLogoBold,
  PiGitlabLogoBold,
  PiInstagramLogoBold,
  PiLinkBold,
  PiLinkedinLogoBold,
  PiPhoneBold,
  PiSpotifyLogoBold,
} from "react-icons/pi";
import clsx from "clsx";
import type { Channel, ChannelKind } from "./types";

const ICON: Record<ChannelKind, IconType> = {
  email: PiEnvelopeSimpleBold,
  phone: PiPhoneBold,
  linkedin: PiLinkedinLogoBold,
  github: PiGithubLogoBold,
  gitlab: PiGitlabLogoBold,
  instagram: PiInstagramLogoBold,
  spotify: PiSpotifyLogoBold,
};

const iconFor = (c: Channel): IconType =>
  ICON[(c.kind ?? c.name.toLowerCase()) as ChannelKind] ?? PiLinkBold;

/** The one contact list: every channel, same row shape, same order, on every page. */
export function ChannelList({ channels, className }: { channels: Channel[]; className?: string }) {
  return (
    <ul className={clsx("grid border-t border-current/15 sm:grid-cols-2 sm:gap-x-10", className)}>
      {channels.map((c) => {
        const Icon = iconFor(c);
        return (
          <li key={c.name} className="border-b border-current/15">
            <a
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noreferrer me" } : {})}
              className="group flex min-h-14 items-center gap-4 py-3 transition-colors hover:text-sea"
            >
              <Icon aria-hidden="true" className="shrink-0 text-xl" />
              <span className="font-medium">{c.name}</span>
              <span className="min-w-0 flex-1 truncate text-right text-sm opacity-70">{c.handle}</span>
              <PiArrowUpRightBold
                aria-hidden="true"
                className="shrink-0 opacity-60 transition-transform duration-300 group-hover:rotate-45"
              />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
