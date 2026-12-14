"use client";
import Image from "next/image";
import { skills } from "@/data";
import { useLang } from "./LanguageProvider";
import { Reveal, RepoLink } from "./Ui";
import Rich from "./Rich";
import SkillCard from "./SkillCard";
export default function About() {
  const { t } = useLang();
  return (
    <section
      id="about"
      aria-labelledby="about-h"
      className="relative mt-32 md:mt-40"
    >
      <div className="inner">
        <Reveal className="grid gap-6 md:grid-cols-2 md:gap-0">
          <h2 id="about-h" className="label md:pt-1">
            ... {t.about.label} ...
          </h2>
          <p className="body-copy max-w-[300px] md:text-[14px]">
            <Rich text={t.about.intro} />
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 md:mt-20 md:grid-cols-[1.5fr_1fr] md:gap-10">
          <div className="relative order-2 grid grid-cols-2 gap-3 md:order-1 md:gap-4">
            <SkillCard
              highlight
              title="Front-end"
              items={skills.frontend}
              className="col-span-2"
            />
            <SkillCard
              title="Styles"
              items={skills.styles}
              className="md:col-span-1 col-span-1"
            />
            <div className="flex items-center justify-center">
              <RepoLink href="https://github.com/ashishpal-10" label="GitHub" />
            </div>
            <SkillCard
              title="Back-end"
              items={skills.backend}
              className="col-span-2"
            />
            <p className="body-copy flex items-end pb-2 text-[11px] md:text-[11px]">
              <span>
                <Rich text={t.about.caption} />
              </span>
            </p>
            <SkillCard title="DevOps" items={skills.devops} />
            
           
          </div>
          
          <Reveal className="order-1 md:order-2 md:justify-self-end">
            <div className="relative aspect-[270/325] w-full overflow-hidden rounded-card md:w-[370px]">
              <Image
                src="/img/image.png"
                alt={t.about.photo}
                fill
                sizes="(max-width:768px) 100vw, 270px"
                className="object-cover grayscale"
              />
            </div>
          </Reveal>

        </div>

         <div className=" flex items-center justify-evenly gap-10 mt-10 w-[80%]">
             <SkillCard title="Hobbies" items={skills.Hobbies} className="col-span-2 " />
             <SkillCard title="Exploring" items={skills.curLearn} />
              </div>
      </div>
    </section>
  );
}
