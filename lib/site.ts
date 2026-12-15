export const site = {
  name: "Hassan Iqbal",
  role: "Full-stack and AI developer",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.hassaniqbal.dev").replace(/\/$/, ""),
  email: "hassaniqbal19343@gmail.com",
  cal: "https://cal.com/hassan-343",
  contra: "https://contra.com/hassan_iqbal_yimnydlb",
  contraReviews: "https://contra.com/hassan_iqbal_yimnydlb/reviews",
  linkedin: "https://www.linkedin.com/in/muhammad-hassan-747aa0251",
  github: "https://github.com/hassan34319",
  dev: "https://dev.to/hassan_iqbal_f557c3498cf7",
  location: "Karachi, Pakistan",
  description:
    "Full-stack and AI developer for early-stage founders. Bolt and Replit apps taken to production, AI agents, and new products launched. Top 1% on Contra.",
};

export const mailto = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;
