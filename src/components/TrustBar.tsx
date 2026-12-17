import { LeafIcon, PeopleIcon, ShieldIcon, StarIcon, WaveIcon } from "@/components/Icons";
import type { LandingContent } from "@/content/types";

const ICONS = {
  shield: ShieldIcon,
  leaf: LeafIcon,
  wave: WaveIcon,
  star: StarIcon,
  people: PeopleIcon,
} as const;

export default function TrustBar({ items }: { items: LandingContent["trust"] }) {
  return (
    <section className="trust" aria-label="At a glance">
      <ul className="wrap trust-list">
        {items.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <li key={item.title}>
              <Icon className="trust-icon" />
              <div>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
