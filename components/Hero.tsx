"use client";
import { useLang } from "./LanguageProvider";
import { Reveal } from "./Ui";
import Rich from "./Rich";
import SocialLinks from "./SocialLinks";
import { RoundArrow } from "./Ui";
export default function Hero() {
  const { t } = useLang();
  return (
    <section id="top" aria-labelledby="hero-h" className="inner pt-12 md:pt-20">
      <div className="relative">
        <h1 id="hero-h" className="font-mono text-hero font-bold md:py-4">
          <span className="block">{t.hero.t1}</span>
          <span className="block text-right md:-mt-1">{t.hero.t2}</span>
        </h1>
        <div className="mt-6 flex items-center gap-2 md:absolute md:right-0  md:top-3 md:mt-0 md:w-[min(34%,264px)]">
          <a
            href="#projects"
            className="btn-white flex-1 md:flex-1 max-md:max-w-[140px] "
          >
            {t.hero.cta}
          </a>
          <RoundArrow href="#projects" label={t.hero.cta} />
        </div>
        <p className="body-copy mt-6 max-w-[270px] md:absolute md:bottom-3 md:left-0 md:mt-12">
          <Rich text={t.hero.goal} />
        </p>
      </div>
      <div className="mt-8 md:mt-14">
        <SocialLinks />
      </div>
    
    </section>
  );
}
