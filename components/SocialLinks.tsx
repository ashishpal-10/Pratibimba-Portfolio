"use client";
import { socials } from "@/data";
import { Icon } from "./Icons";
import { useLang } from "./LanguageProvider";
export default function SocialLinks() {
  const { t } = useLang();
  return (
    <ul className="flex flex-wrap gap-x-2 gap-y-3 md:justify-between">
      {socials.filter((s) => s.key !== "telegram" && s.key !== "facebook").map((s) => (
        <li key={s.key}>
          <a href={s.href} target="_blank" rel="noreferrer" className="pill">
            <Icon name={s.key} />
            {t.social[s.key]}
          </a>
        </li>
      ))}
    </ul>
  );
}
