export type Portfolio = {
  slug: string;
  nav: string;
  door: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  cases: string[];
  listHeading: string;
  list: { t: string; d: string }[];
  steps: { t: string; d: string }[];
  offer: { h: string; p: string; cta: string };
  more: "own" | "client" | "guides";
  faq: { q: string; a: string }[];
};

const shared = [
  {
    q: "Will I own the code?",
    a: "Yes. The code, the hosting and the database sit in accounts that belong to you.",
  },
  {
    q: "Where are you, and when can we talk?",
    a: "I work from Karachi, Pakistan. My evenings overlap with the US working day, so calls happen in your morning or early afternoon.",
  },
  {
    q: "Do you work alone?",
    a: "Alone or with a small team, depending on the size of the work. NestLink was a three-person team that I led. Prsoo I built on my own.",
  },
];

export const portfolios: Portfolio[] = [
  {
    slug: "rebuild",
    nav: "Rebuilds",
    door: "Your AI-built app can't launch",
    title: "Bolt, Replit & Lovable App to Production | Hire a Developer",
    description:
      "AI-built app works in the demo but can't launch? I audit it, then fix or rebuild it for production. NestLink and Procursea shipped. Audit in one week.",
    h1: "Your Bolt or Replit app works in the demo. I make it work for paying customers.",
    lede: "I take apps built with AI tools and ship the version you can sell: secure logins, customer data kept apart, payments that never get stuck, and code that survives the next change.",
    cases: ["nestlink", "procursea"],
    listHeading: "What breaks first when real customers arrive",
    list: [
      { t: "Logins and permissions", d: "Pages check that someone is signed in, but not that they are allowed to see that record." },
      { t: "Customer data", d: "One customer can reach another's records, because the separation lives on the screen and not in the database." },
      { t: "Secret keys", d: "Keys for the database or the AI provider sit in code that every visitor's browser downloads." },
      { t: "Payments", d: "A failed card or a repeated notification from Stripe leaves an account in the wrong state." },
      { t: "No safe place to test", d: "Testing happens on the live database, so one bad test damages real records." },
      { t: "Every fix breaks something else", d: "Generated code repeats itself, so a change in one place quietly breaks three others." },
    ],
    steps: [
      { t: "A fixed-price audit", d: "One week, $1,500. I trace every key flow, check security, data separation and payments, and give you a written report ranked by urgency." },
      { t: "A full audit", d: "I read all of the code and write you a report, ordered by urgency. On Procursea that was 69,000 lines." },
      { t: "Fix or rebuild, in milestones", d: "A fixed scope, delivered in stages. NestLink was a full rebuild in 15 weeks. A repair is shorter." },
      { t: "Launch, and I stay on", d: "The first weeks with real customers always surface changes. I have been NestLink's engineer for over a year." },
    ],
    offer: {
      h: "Start with a Launch Readiness Audit",
      p: "One week, $1,500, fixed. I read the code, trace every key flow, and check security, data separation and payments. You get a written report ranked by urgency, with a verdict on each part: keep, repair or replace. If you hire me for the fixes, the audit fee comes off that bill. To start, email me your app link.",
      cta: "Book the audit",
    },
    more: "guides",
    faq: [
      {
        q: "Do I have to rebuild from scratch?",
        a: "Not always. I have done both. NestLink was rebuilt completely. Procursea was fixed and extended where it stood. I tell you which I recommend after reading the code, and why.",
      },
      {
        q: "Have you done this for Lovable apps?",
        a: "Not yet. The two apps on this page were built with Bolt and Replit. Lovable apps run on Supabase, which is the database I work with every day, and the problems are the same kind.",
      },
      {
        q: "Can I keep my Supabase project?",
        a: "Usually yes. I keep what is sound and correct the tables and access rules that are not.",
      },
      {
        q: "Can you get us through Google's security review for Gmail access?",
        a: "Yes. I took Procursea through Google's CASA Tier 2 security assessment and it passed.",
      },
      {
        q: "Do you build mobile apps?",
        a: "I wrap web apps for the App Store and Google Play, which is how NestLink runs on iOS and Android. I do not build native apps in Swift or React Native.",
      },
      ...shared,
    ],
  },
  {
    slug: "ai-agents",
    nav: "AI agents",
    door: "You want an AI agent in your product",
    title: "AI Agent Developer for Startups | Claude, GPT, Gemini",
    description:
      "Hire an AI agent developer who ships: a coaching app launched in 4 weeks and a WhatsApp agent that onboarded 1,000+ users. Claude, GPT, Gemini. Book a call.",
    h1: "AI agents that still work when real customers start typing.",
    lede: "I build the agent and the product around it: the conversation, memory, payments, and tests that tell you when a change made it worse. With Claude, GPT and Gemini.",
    cases: ["prsoo", "syndri", "chronicler"],
    listHeading: "What I build into every agent",
    list: [
      { t: "A conversation that keeps its place", d: "The agent remembers what was said earlier and picks up from there, however long the conversation runs." },
      { t: "Checks on its own output", d: "The agent's work is compared against what the customer asked for before the customer sees it." },
      { t: "Outputs that agree with each other", d: "When an agent produces an image and a written spec, both describe the same thing, so the price matches what was approved." },
      { t: "Tests that score each change", d: "A fixed set of conversations runs on every change, so you know whether the agent improved or slipped." },
      { t: "Search over the customer's own material", d: "Finding the right note, file or past message when someone asks in plain words." },
      { t: "The product around it", d: "Sign-up, payments, emails and an interface, so the agent is something people can buy and use." },
    ],
    steps: [
      { t: "A 20-minute call", d: "Tell me what the agent should do. I tell you how big the job is and what is most likely to go wrong." },
      { t: "Scope the one conversation that matters", d: "We pick the single thing the agent must get right and build that first." },
      { t: "Build in milestones", d: "A fixed scope with a test set from the start. Prsoo went from first call to launch in four weeks." },
      { t: "Launch and improve", d: "Real conversations show what to change. Each change runs against the tests before it ships." },
    ],
    offer: {
      h: "Start with a 20-minute call",
      p: "Tell me what you want the agent to do. You will leave knowing whether it is a few weeks of work or a few months, which model fits, and the part most likely to cause trouble.",
      cta: "Book a 20-minute call",
    },
    more: "own",
    faq: [
      {
        q: "Which models do you work with?",
        a: "Claude, GPT and Gemini. Chronicler used all three. I choose per task on quality, speed and cost.",
      },
      {
        q: "Can the agent work over WhatsApp or voice?",
        a: "Yes. Chronicler ran entirely over WhatsApp, including voice messages. I have also built a turn-based voice assistant.",
      },
      {
        q: "Do you fine-tune models?",
        a: "No. I build with existing models, good retrieval and careful testing, which is what most products need.",
      },
      {
        q: "Can you add an agent to a product we already have?",
        a: "Yes. Most of my work is in Next.js and Supabase, and an agent can be added to an existing product on that stack without rebuilding it.",
      },
      ...shared,
    ],
  },
  {
    slug: "full-stack",
    nav: "Full-stack",
    door: "You have an idea and no developer",
    title: "Full-Stack Developer for Non-Technical Founders | Next.js",
    description:
      "From idea to paying users. Next.js, Supabase and Stripe developer for founders without a technical co-founder. Prsoo launched in 4 weeks. Book a 20-minute call.",
    h1: "You have the idea. I build the product and launch it with you.",
    lede: "For founders without a technical co-founder. I take a product from the first scoping call to paying users: screens, database, payments, emails, and apps on the App Store and Google Play.",
    cases: ["prsoo", "nestlink", "syndri"],
    listHeading: "What a first version includes",
    list: [
      { t: "Sign-up and roles", d: "Accounts for each kind of user, each seeing only what they should." },
      { t: "Your data, kept safe", d: "A PostgreSQL database in Supabase, with each customer's records separated inside the database itself." },
      { t: "Payments", d: "Subscriptions or one-off payments through Stripe, including what happens when a card fails." },
      { t: "Email and calendar", d: "Automatic emails at each step, and Gmail or Google Calendar connected where the product needs it." },
      { t: "Mobile apps", d: "The same product wrapped for the App Store and Google Play, so there is one codebase to maintain." },
      { t: "An admin view for you", d: "A dashboard to see users, activity and what needs your attention." },
    ],
    steps: [
      { t: "A 20-minute call", d: "Bring the idea. I tell you what a first version would include and what it would leave out." },
      { t: "A fixed scope", d: "Written down and split into milestones, so there is no surprise about what you are getting." },
      { t: "Build, milestone by milestone", d: "You see working software at each stage. New builds run 4 to 12 weeks. Prsoo took four." },
      { t: "Launch, and I stay on", d: "Real users change the plan. I have stayed with NestLink for over a year after launch." },
    ],
    offer: {
      h: "Start with a 20-minute call",
      p: "Bring the idea, however rough. You will leave knowing what a first version would include, what it would leave out, and roughly how many weeks it would take.",
      cta: "Book a 20-minute call",
    },
    more: "client",
    faq: [
      {
        q: "I am not technical. How do we work together?",
        a: "Most founders I work with are not. You describe what the product should do, I write the scope in plain language, and you see working software at every milestone.",
      },
      {
        q: "Do you build mobile apps?",
        a: "I wrap web apps for the App Store and Google Play, which is how NestLink runs on iOS and Android. I do not build native apps in Swift or React Native.",
      },
      {
        q: "Can you work from my Figma designs?",
        a: "Yes. Chairlaxed and CLD were both built from the client's Figma files.",
      },
      {
        q: "What do you build with?",
        a: "Next.js and TypeScript for the product, Supabase and PostgreSQL for data, Stripe for payments, and Claude, GPT or Gemini where the product needs AI.",
      },
      ...shared,
    ],
  },
];
