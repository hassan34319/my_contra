import type { Service } from "./content";

/** The Launch Readiness Audit: a fixed-price, one-week review of an AI-built app.
 *  This is the front door for rebuild work. Change the price in one place: AUDIT_PRICE. */
export const AUDIT_PRICE = "$1,500";

export const auditService: Service = {
  slug: "ai-app-audit",
  nav: "Audit",
  title: "AI-Built App Audit | Launch Readiness Review in One Week",
  description: `Fixed-price audit of an app built with Bolt, Replit or Lovable. Security, data separation and payments checked in one week. Written report, ${AUDIT_PRICE}.`,
  h1: "Find out what will break before your customers do.",
  intro: [
    "You built it with Bolt, Replit or Lovable, and it works. Before you take real users or real payments, you need to know what is underneath.",
    `The Launch Readiness Audit is one week of work for a fixed ${AUDIT_PRICE}. I read the code, trace every key flow, and give you a written report you can act on, whether or not you hire me to do the fixing.`,
  ],
  listHeading: "What you get in one week",
  list: [
    { t: "Every key flow traced", d: "Sign-up, the main things your users do, and payment, each followed from the button to the database and back." },
    { t: "Security checked", d: "Keys that are visible in the browser, server routes that answer anyone, and routes that check for a login but not for the right role." },
    { t: "Data separation tested", d: "Two real accounts, and every route and query checked to see whether one can reach the other's records." },
    { t: "Payments and money logic", d: "What happens when a payment fails, is sent twice, or arrives out of order." },
    { t: "A written report", d: "Plain language, findings ranked by urgency, each with a screenshot and the reason it matters." },
    { t: "A verdict on each part", d: "Keep, repair or replace, so you know whether you are looking at a week of fixes or a rebuild." },
    { t: "A 30-minute call", d: "I walk you through the report and answer your questions." },
  ],
  proof: [
    {
      slug: "procursea",
      line: "Procursea was a Replit build of about 69,000 lines. I audited all of it and gave the founder a report ranked by urgency. The fixes that followed took it through Google's CASA Tier 2 security assessment.",
    },
  ],
  note: `The audit is ${AUDIT_PRICE}, fixed. If you hire me for the fixes afterwards, the full audit fee comes off that bill.`,
  faq: [
    {
      q: "What does it cost?",
      a: `${AUDIT_PRICE}, fixed, for one week of work. If you go on to hire me for the fixes, the full fee is credited against that work.`,
    },
    {
      q: "What do you need from me?",
      a: "Read access to the code, either the GitHub repository or the project on Replit, Bolt or Lovable. Read access to the database, so I can check the tables and who is allowed to read what. And two test accounts, so I can test whether one customer can reach another's data. I do not change anything in your app during the audit.",
    },
    {
      q: "Do I have to hire you for the fixes?",
      a: "No. The report is written so that any competent developer can work from it. It is yours to use however you like.",
    },
    {
      q: "What if you find it needs a rebuild?",
      a: "Then I say so, with the reasons. I have done both. NestLink, a Bolt app, was rebuilt. Procursea, a Replit build, was fixed in place.",
    },
    {
      q: "How do I start?",
      a: "Email me your app link and one line on what it does. I confirm the start date, and the report reaches you a week later.",
    },
  ],
};
