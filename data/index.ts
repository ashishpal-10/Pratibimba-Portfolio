export const socials = [
  { key: "github", href: "https://github.com/" },
  { key: "linkedin", href: "https://linkedin.com/" },
  { key: "telegram", href: "https://t.me/" },
  { key: "facebook", href: "https://facebook.com/" },
  { key: "instagram", href: "https://instagram.com/" },
  { key: "x", href: "https://x.com/" },
] as const;
export type SocialKey =
  | "github"
  | "linkedin"
  | "telegram"
  | "facebook"
  | "instagram"
  | "x"
  | "whatsapp"
  | "email";
export const skills = {
  frontend: [
    "TypeScript",
    "React",
    "Vue",
    "Vuex",
    "Redux Toolkit",
    "NextJs",
    "Nuxt",
    "Jest",
    "GraphQL",
    "React Native",
    "Puppeteer",
    "Enzyme",
  ],
  styles: ["SCSS", "SASS", "PostCSS", "Ant.d", "MUI", "Material UI"],
  backend: [
    "Golang",
    "Gin",
    "GORM",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "gRPC",
    "Redis",
    "Kafka",
    "Node",
    "Nest",
    "TypeORM",
    "Microservices",
  ],
  devops: ["Nginx", "Brotli", "Docker", "(CI/CD)", "k8s", "Bash"],
};
