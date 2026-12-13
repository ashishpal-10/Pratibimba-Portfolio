export const socials = [
  { key: "github", href: "https://github.com/ashishpal-10" },
  { key: "linkedin", href: "https://linkedin.com/" },
  { key: "instagram", href: "https://instagram.com/" },
  { key: "x", href: "https://x.com/" },
  { key: "resume", href: "#" },
] as const;

export type SocialKey =
  | "github"
  | "linkedin"
  | "instagram"
  | "x"
  | "whatsapp"
  | "email"
  | "resume";

export const skills = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "GSAP",
    "Responsive Design",
    "Vite",
  ],
  styles: [
    // "Figma",
    "Git",
    "GitHub",
    "VS Code",
    "Postman",
    "Cloudinary",
  ],
  backend: [
    "Node.js",
    "Express.js",
    "REST APIs",
    "MongoDB",
    "Mongoose",
    "MySQL",
    "JWT",
    "Java",
    "Python",
    "C",
    // "C++",
  ],
  devops: ["Git", "GitHub", "MongoDB Atlas", "Render", "Netlify", "Cloudinary"],

  curLearn: ["AI / ML", "Generative AI","DSA"],

  Hobbies: ["Playing Chess", "Reading Books", "Streaming Anime"],
};
