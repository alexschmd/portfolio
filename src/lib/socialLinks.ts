export type SocialLink = {
  href: string;
  label: string;
  icon: "mail" | "github" | "linkedin";
};

export const socialLinks: SocialLink[] = [
  { href: "mailto:mail@schmidalex.de", label: "Mail", icon: "mail" },
  { href: "https://github.com/alexschmd", label: "GitHub", icon: "github" },
  {
    href: "https://www.linkedin.com/in/alexanderschmd",
    label: "LinkedIn",
    icon: "linkedin",
  },
];
