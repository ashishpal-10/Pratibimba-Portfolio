import type { SocialKey } from "@/data";
import {
  ArrowLeft, ArrowRight, ArrowUpRight,
  Download,
   Github, Instagram, Linkedin, Mail, Twitter,
} from "lucide-react";

const iconProps = { size: 16, "aria-hidden": true } as const;

export const Icon = ({ name }: { name: SocialKey }) => {
  switch (name) {
    case "github":    return <Github {...iconProps} />;
    case "linkedin":  return <Linkedin {...iconProps} />;
    case "instagram": return <Instagram {...iconProps} />;
    case "x":         return <Twitter {...iconProps} />;
    case "resume":    return <Download {...iconProps} />;
    case "email":
    default:          return <Mail {...iconProps} />;
  }
};

export const Arrow = ({
  dir = "right",
  className = "",
}: {
  dir?: "right" | "left" | "ne";
  className?: string;
}) => {
  const Cmp = dir === "ne" ? ArrowUpRight : dir === "left" ? ArrowLeft : ArrowRight;
  return <Cmp size={16} strokeWidth={1.5} aria-hidden className={className} />;
};


