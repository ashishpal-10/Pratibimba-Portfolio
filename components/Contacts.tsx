"use client";
import { socials } from "@/data";
import { Icon } from "./Icons";
import { useLang } from "./LanguageProvider";
import { Circle, Reveal } from "./Ui";
export default function Contacts() {
  const { t } = useLang();
  const c = t.contacts;
  const links = [
    socials[0],
    socials[1],
    { key: "email" as const, href: "mailto:hello@example.com" },
    // { key: "whatsapp" as const, href: "https://wa.me/910000000000" },
    socials[2],
    socials[3],
  ];
  return (
    <footer id="contacts" className="relative mt-24 pb-12 md:mt-32">
      <Circle className="border-[111111]%95 rounded-sm-full  h-30 mt- w-[400px] md:-right-[10%] " />
      <div className="inner">
        <Reveal>
          <h2 className="label">... {c.label} ...</h2>
          
          {/* <nav aria-label="Footer" className="mt-6 flex gap-5 text-[12px]">
            {(
              [
                ["top", "main"],
                ["about", "about"],
                ["projects", "projects"],
              ] as const
            ).map(([id, k]) => (
              <a key={id} href={`#${id}`} className="hover:text-white/70">
                {t.nav[k]}
              </a>
            ))}
          </nav> */}
          {/* <span className="label pb-3 font-sans text-[11px] font-light leading-tight text-mute">want to build something, or just say hi?</span> */}

            
          <div className="flex items-start justify-evenly  gap-4 scale-x-10">
            <div className="card mt-5 inline-block min-w-[210px] p-5">
              <p className="text-[16px]">{c.site}</p>
              <p className="mt-3 font-mono text-[11px] leading-[1.9] tracking-wider">
                {c.crafted} /<br />
                {c.designed} /<br />
                {c.powered}
              </p>
            </div>
          </div>

          <div className="relative mt-10 grid grid-cols-[auto_1fr] items-end gap-x-4 font-mono text-giant font-semibold">
            <span className="col-span-2">Ashish</span>
            <span className="pb-3 font-sans text-[11px] font-light leading-tight text-mute">
              {c.role}
            </span>
            <span className="text-right">Pal</span>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
            {links.map((s) => (
              <li key={s.key}>
                <a href={s.href} className="pill w-full justify-center">
                  <Icon name={s.key} />
                  {t.social[s.key]}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

      </div>

     <div className="inner mt-10 border-t border-white/10 pt-6 text-center">
        <p className="font-mono text-[11px] tracking-wider text-mute">
          © {new Date().getFullYear()} Ashish Pal. All rights reserved.
        </p>
      </div>

    
    </footer>
  );
}
