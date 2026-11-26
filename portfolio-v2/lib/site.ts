export const site = {
  name: "Swastik Jha",
  title: "Full Stack Developer",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://hey-swastik.vercel.app",
  location: "Lucknow, India",
  headline: "I build systems that turn ambitious ideas into reality.",
  description:
    "Full Stack Developer exploring cloud infrastructure, AI-powered products, and decentralized technologies.",
  email: "swastikjha008@gmail.com",
  github: "https://github.com/swastikjha008-jpg",
  linkedin: "https://www.linkedin.com/in/swastik-jha-2779a7314",
  x: "https://x.com/SWASTIKJHA32878",
  portrait: "/images/swastik-portrait.jpg",
} as const;

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Tech Stack", href: "#tech-stack" },
  { label: "Contact", href: "#contact" },
] as const;
