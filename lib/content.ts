export type Img = { src: string; w: number; h: number; alt: string };
export type Quote = { text: string; name: string; org: string };

export type Work = {
  slug: string;
  name: string;
  title: string;
  seoTitle: string;
  description: string;
  was: string;
  now: string;
  role: string;
  stack: string[];
  cover: Img;
  shots: Img[];
  quote?: Quote;
  sections: { h: string; p?: string[]; ul?: string[] }[];
  links: { label: string; href: string }[];
};

const img = (file: string, w: number, h: number, alt: string): Img => ({ src: `/work/${file}`, w, h, alt });

export const work: Work[] = [
  {
    slug: "nestlink",
    name: "NestLink",
    title: "NestLink: a Bolt prototype rebuilt into a production real estate platform",
    seoTitle: "NestLink Case Study: Bolt Prototype Rebuilt for Production",
    description:
      "A founder's Bolt prototype rebuilt in Next.js and Supabase over 15 weeks. Now live on web, iOS and Android with paying customers. How the rebuild was done.",
    was: "A founder's Bolt prototype",
    now: "A real estate platform live on web, iOS and Android, with paying customers",
    role: "Lead developer of a three-person team",
    stack: ["Next.js", "TypeScript", "Tailwind", "Supabase", "PostgreSQL", "Stripe", "Gmail and Google Calendar", "Linear"],
    cover: img("nestlink-1.webp", 1400, 1050, "NestLink dashboard, transaction detail and mobile screens"),
    shots: [img("nestlink-cover.webp", 1400, 1050, "NestLink admin dashboard on a laptop")],
    quote: {
      text: "Hassan has been Nestlink's lead engineer on retainer for over a year. Itemized scoping, no surprise scope creep, clear communication, and shipped the platform to App Store and Google Play. Operates like a partner, not a contractor.",
      name: "Janae Dunn",
      org: "Founder, NestLink",
    },
    sections: [
      {
        h: "Where it started",
        p: [
          "Janae had built her real estate platform on Bolt to validate the idea. The prototype proved the market. It could not carry it: logins were wide open, and the way the data was organised could not keep one agency's records apart from another's.",
          "Agents were starting to ask when they could run their whole transaction pipeline on it. She could keep patching, or rebuild for production. She chose to rebuild.",
        ],
      },
      {
        h: "The decision",
        p: ["I read the existing code and laid out three paths with the trade-offs of each:"],
        ul: [
          "Patch it. Cheap now, expensive every month after.",
          "Rewrite only the parts that were failing. Faster, but it still ships with old problems inside.",
          "Rebuild fully, using the Bolt prototype as the specification. The most work upfront and the cleanest result.",
        ],
      },
      {
        h: "What I built",
        p: [
          "We agreed on the full rebuild: 15 weeks, delivered in milestones. I led a three-person team, with a second developer on features and a QA specialist testing every milestone.",
          "The result is a platform with three kinds of user: admins, agents and their clients. Each agency's data is separated inside the database itself.",
        ],
        ul: [
          "Agent dashboard with active deals, upcoming tasks and performance",
          "A page for each transaction: financials, closing and possession dates, key contacts and messaging",
          "Document workflows for purchase agreements, disclosure statements and HOA documents",
          "Notifications when a deal passes a milestone date",
          "Gmail and Google Calendar connected for each user",
          "Subscription billing through Stripe",
          "Mobile apps on the App Store and Google Play",
        ],
      },
      {
        h: "Where it is now",
        p: ["NestLink is live on the web, on iOS and on Android, and has paying customers. I have stayed on as its lead engineer."],
      },
      {
        h: "What I would do differently",
        p: [
          "I wrote the user roles directly into the code. Adding another role later was harder than it should have been. On the next product I set roles up so new ones can be added without touching the code.",
        ],
      },
    ],
    links: [
      { label: "mynestlink.com", href: "https://mynestlink.com" },
      { label: "NestLink on Google Play", href: "https://play.google.com/store/apps/details?id=com.mynestlinkapp.app" },
    ],
  },
  {
    slug: "prsoo",
    name: "Prsoo",
    title: "Prsoo: an AI coaching app from idea to launch in four weeks",
    seoTitle: "Prsoo Case Study: AI Coaching App Launched in 4 Weeks",
    description:
      "An AI coaching app built with Next.js and Claude for a non-technical founder. First scoping call to launch in four weeks, now live with paying users.",
    was: "A founder's idea and a four-week runway",
    now: "An AI coaching app, launched in four weeks and live with paying users",
    role: "Developer, working directly with the founder",
    stack: ["Next.js", "TypeScript", "Tailwind", "Claude Sonnet", "Server actions", "Streaming responses"],
    cover: img("prsoo-1.webp", 1400, 1050, "Prsoo weekly progress screens on phone and desktop"),
    shots: [
      img("prsoo-cover.webp", 1400, 788, "Prsoo weekly view on a phone and a tablet"),
      img("prsoo-2.webp", 1400, 1050, "Prsoo week view with progress and daily sessions"),
      img("prsoo-3.webp", 1400, 1050, "Prsoo onboarding and pursuit planning screens"),
    ],
    quote: {
      text: "Hard to overstate how valuable it was working with Hassan. He's professional, responsive, and detail-oriented. He doesn't just execute. He thinks through issues and offers smart suggestions that improve the outcome. A pleasure to work with.",
      name: "Mitch Kick",
      org: "Founder, Prsoo",
    },
    sections: [
      {
        h: "Where it started",
        p: [
          "Mitch had an idea for a coaching product that helps people set a goal for the next three to six months and stay consistent through a weekly review. He was clear on the concept and short on time. What he did not have was a technical co-founder.",
        ],
      },
      {
        h: "Why I took it on",
        p: [
          "I take on new builds when three things line up: the founder knows what they want, the timeline is honest, and the product can grow later without being rewritten. Prsoo had all three. It was a focused product with one clear loop at its centre.",
        ],
      },
      {
        h: "What I built",
        p: [
          "The heart of Prsoo is a guided coaching conversation. The user defines what they are pursuing, the AI helps break it into weekly anchors, and short daily sessions plan the work and reflect on it.",
        ],
        ul: [
          "Coaching conversations powered by Claude, with answers that appear as they are written",
          "A library that writes up plans, weekly reviews and notes automatically as the user moves through the programme",
          "Each conversation rebuilt from saved history on every turn, which keeps the system simple and avoids lost-session bugs",
          "Messages that appear the moment they are sent, so the chat feels fast",
          "The coach can add session times straight to the user's calendar",
        ],
      },
      {
        h: "Where it is now",
        p: ["The full product launched four weeks after the first scoping call. It is live with paying users."],
      },
    ],
    links: [{ label: "app.prsoo.com", href: "https://app.prsoo.com/" }],
  },
  {
    slug: "procursea",
    name: "Procursea",
    title: "Procursea: a stalled Replit build taken to production",
    seoTitle: "Procursea Case Study: Replit Build Taken to Production",
    description:
      "A stalled 69,000-line Replit build audited, secured and launched: Gmail and Outlook quote reading, Google's CASA security assessment passed, Stripe billing.",
    was: "A stalled Replit build",
    now: "Secure, verified by Google, reading supplier quotes from Gmail and Outlook, with orders and payments",
    role: "Engineering lead",
    stack: ["TypeScript", "Supabase", "Gmail API", "Microsoft Graph", "Stripe", "Cloudinary"],
    cover: img("procursea-cover.jpg", 1280, 720, "Procursea, procurement for superyacht crews"),
    shots: [],
    sections: [
      {
        h: "Where it started",
        p: [
          "Jake, a founder in the superyacht industry, had built his product on Replit: one place to run a yacht's purchasing and inventory. The idea was sound and the product was real. But features kept breaking, and every fix seemed to cause two new problems.",
        ],
      },
      {
        h: "A full audit first",
        p: [
          "Before writing any new code I read the whole app, about 69,000 lines. I mapped every flow and gave Jake a clear account of what was solid, what was fragile and what needed rebuilding. That report became the plan.",
        ],
      },
      {
        h: "The inbox at the centre",
        p: [
          "Yacht crews live in their email, and suppliers will not log into a new portal. So Procursea works through the crew's own inbox. Users connect Gmail or Outlook, and the app sends quote requests and purchase orders from their real mailbox.",
          "When suppliers reply, Procursea reads the inbox, matches each reply to the right request, and uses AI to pull quotes and invoices out of emails and PDF attachments.",
          "Reading someone's Gmail means meeting Google's highest security bar. I took the platform through Google's CASA Tier 2 security assessment and it passed.",
        ],
      },
      {
        h: "Everything connected to it",
        ul: [
          "Purchasing: quote requests to several suppliers, side-by-side comparison, approvals, and order and invoice PDFs",
          "Inventory: crew photograph an item, AI identifies it, and it is pinned to its place on the yacht's deck plans",
          "Budgets that update as orders are approved and paid",
          "Roles for captains, heads of department, crew and management companies",
          "Subscription billing through Stripe, including failed payments",
        ],
      },
      {
        h: "Where it is now",
        p: ["Procursea went from a product that kept breaking to a platform that is secure, verified by Google and ready for real yachts."],
      },
    ],
    links: [
      { label: "procursea.com", href: "https://procursea.com/" },
      { label: "procursea.app", href: "https://procursea.app/" },
    ],
  },
  {
    slug: "syndri",
    name: "Syndri",
    title: "Syndri: an AI agent that designs jewellery with customers",
    seoTitle: "Syndri Case Study: AI Agent That Designs Jewellery",
    description:
      "An AI agent that designs fine jewellery with customers in a chat, with payments and tests that score every change. How the agent and product were built.",
    was: "An idea: design fine jewellery by chatting",
    now: "An AI agent that designs with customers, in private beta with payments",
    role: "Developer of the agent and the product around it",
    stack: ["Next.js", "TypeScript", "Supabase", "Language and image models", "Stripe", "Resend"],
    cover: img("syndri-cover.webp", 1400, 1050, "Syndri: a ring designed from a typed description"),
    shots: [],
    quote: {
      text: "Hassan has been incredible to work with. He is thoughtful, fast, collaborative and wildly organized. He helped turn an ambitious idea into a real product and felt like a true partner throughout. I'd recommend him to any early-stage founder.",
      name: "Madisen Bathish",
      org: "Founder, SYNDRI",
    },
    sections: [
      {
        h: "Where it started",
        p: [
          "The founder wanted customers to design a piece of fine jewellery the way they would with a jeweller: start with an idea or a reference image, talk it through, see a version, and ask for changes. Artisans then make the finished piece by hand.",
        ],
      },
      {
        h: "What I built",
        p: [
          "I built the agent and the product around it. A customer describes what they want, the agent produces a design, and the two go back and forth until it is right.",
          "The customer can combine two versions, ask what a change would cost, and see a spec sheet for the piece. Buttons in the chat cover the common requests, so nobody has to type everything.",
          "The hard part was keeping a design consistent from one edit to the next. Every design the agent produces is checked against the customer's request before it is shown, and redone if it has drifted.",
          "I also wrote a set of test conversations that run on every change to the agent. Each run is scored, so I know right away whether a change made the agent better or worse.",
        ],
      },
      {
        h: "Where it is now",
        p: ["Syndri is in private beta with real customers and working payments."],
      },
    ],
    links: [{ label: "syndri.ai", href: "https://syndri.ai" }],
  },
  {
    slug: "chronicler",
    name: "Chronicler",
    title: "Chronicler: a WhatsApp AI agent for an a16z-backed startup",
    seoTitle: "Chronicler Case Study: WhatsApp AI Agent, a16z-Backed",
    description:
      "A WhatsApp AI assistant for an a16z-backed startup: Temporal, Supabase, Claude, GPT and Gemini. Onboarded 1,000+ users when the launch went viral overnight.",
    was: "An a16z-backed startup's WhatsApp assistant, before launch",
    now: "Onboarded 1,000+ users during a launch that went viral overnight",
    role: "Frontend lead, later full-stack and AI",
    stack: ["Next.js", "TypeScript", "Temporal", "Supabase", "Claude, GPT and Gemini", "Vector search", "WhatsApp Business API"],
    cover: img("chronicler-cover.webp", 1400, 1050, "A Chronicler conversation in WhatsApp"),
    shots: [],
    quote: {
      text: "Hassan is an efficient engineer capable of independently carrying out projects with little oversight. Would definitely recommend again for future projects!",
      name: "David Tsui",
      org: "Chronicler",
    },
    sections: [
      {
        h: "What it was",
        p: [
          "Chronicler is an AI assistant that lives inside your messaging apps. You send it notes, reminders and ideas, and it turns them into a searchable second brain while handling tasks, scheduling and follow-ups.",
          "The company was backed by a16z, and I worked alongside engineers who had come from Meta and WhatsApp.",
        ],
      },
      {
        h: "What I did",
        p: ["I started as frontend lead and my role grew to cover the backend and the AI."],
        ul: [
          "The complete website and web app, from Figma designs to Next.js",
          "Message processing on Temporal workflows, so no message is lost",
          "AI across Claude, GPT and Gemini, with search over each user's own notes",
          "WhatsApp features: voice notes turned into text, image captions, quick replies and reading shared links",
          "Database design in Supabase, with each user's data kept separate",
          "Two-way sync with Google Calendar",
        ],
      },
      {
        h: "The launch",
        p: [
          "The assistant went viral: more than 300,000 impressions overnight. Everything I had built was tested at once. Bugs appeared, and I fixed them the same day they were reported, with no downtime.",
          "Chronicler onboarded more than 1,000 users through that launch.",
        ],
      },
    ],
    links: [{ label: "chronicler.io", href: "https://chronicler.io" }],
  },
];

export type Service = {
  slug: string;
  group?: "rebuild" | "ai-agents" | "full-stack";
  nav: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  listHeading: string;
  list: { t: string; d: string }[];
  proof: { slug: string; line: string }[];
  note?: string;
  faq: { q: string; a: string }[];
};

const sharedFaq = [
  {
    q: "Will I own the code?",
    a: "Yes. The code, the hosting and the database sit in accounts that belong to you.",
  },
  {
    q: "Where are you, and when can we talk?",
    a: "I work from Karachi, Pakistan. My evenings overlap with the US working day, so calls happen in your morning or early afternoon.",
  },
  {
    q: "Do you build mobile apps?",
    a: "I wrap web apps for the App Store and Google Play, which is how NestLink runs on iOS and Android. I do not build native apps in Swift or React Native.",
  },
];

export const services: Service[] = [
  {
    slug: "fix-bolt-app",
    nav: "Bolt",
    title: "Hire a Bolt.new Developer: Fix or Rebuild Your App",
    description:
      "Bolt app breaking as real users arrive? I rebuilt a Bolt prototype into a platform live on web, iOS and Android with paying customers. Audit in one week.",
    h1: "Your Bolt app works in the demo. I make it work for paying customers.",
    intro: [
      "Bolt is a good way to find out whether people want your product. It is a poor place to run a business from. Somewhere between the first test users and the first invoice, things start breaking faster than you can prompt them fixed.",
      "I take over at that point. I read the code, tell you plainly whether it should be fixed or rebuilt, and then ship the version customers can rely on.",
    ],
    listHeading: "What usually needs work in a Bolt app",
    list: [
      { t: "Logins and permissions", d: "Pages that check whether someone is signed in, but not whether they are allowed to see that record." },
      { t: "Data separation", d: "One customer's data needs to be invisible to every other customer, enforced by the database and not only by the screen." },
      { t: "Payments", d: "Stripe set up so a failed or repeated payment never leaves an account in the wrong state." },
      { t: "A safe place to test", d: "A separate test copy of the app and database, so new work never touches live customer data." },
      { t: "Code you can keep changing", d: "Generated code tends to repeat itself. I restructure it so a change in one place does not break three others." },
    ],
    proof: [
      {
        slug: "nestlink",
        line: "NestLink began as a founder's Bolt prototype. I led its rebuild in Next.js and Supabase over 15 weeks. It is now live on web, iOS and Android with paying customers.",
      },
    ],
    faq: [
      {
        q: "Do I have to rebuild from scratch?",
        a: "Not always. I have done both. NestLink was rebuilt completely. Procursea, a Replit build, was fixed in place. I tell you which I recommend after reading the code, and why.",
      },
      {
        q: "Can I keep my Supabase project?",
        a: "Usually yes. Supabase is the database I work with most. I keep what is sound and correct the tables and access rules that are not.",
      },
      ...sharedFaq,
    ],
  },
  {
    slug: "replit-to-production",
    nav: "Replit",
    title: "Take Your Replit App to Production | Hire a Developer",
    description:
      "Replit build stalled before launch? I audited a 69,000-line Replit app, fixed its security and took it to production with payments. Audit in one week.",
    h1: "Your Replit build stalled before launch. I get it to production.",
    intro: [
      "Replit gets a product most of the way there quickly. The last part is the slow part: security, customer data, payments, and the bugs that only show up when real people use it.",
      "I start with a full review of the code and give you a written report, ordered by urgency. Then I fix it in that order.",
    ],
    listHeading: "What I check first in a Replit build",
    list: [
      { t: "Secret keys", d: "Keys for your database or AI provider that are visible to anyone who opens the browser tools." },
      { t: "Open endpoints", d: "Server routes that answer anyone, or that check for a login but not for the right role." },
      { t: "Unscoped data", d: "Queries that return every customer's rows when they should return one customer's." },
      { t: "One database for everything", d: "Testing and live use sharing a single database, where one bad test can damage real records." },
      { t: "Where it runs", d: "Whether the app should stay on Replit or move to hosting built for production traffic." },
    ],
    proof: [
      {
        slug: "procursea",
        line: "Procursea was a stalled Replit build of about 69,000 lines. I audited all of it, fixed security, added Gmail and Outlook quote reading, orders and payments, and took it through Google's security assessment.",
      },
    ],
    faq: [
      {
        q: "Fix it or rebuild it?",
        a: "It depends on how sound the data model is and how soon you need to launch. On Procursea we fixed and extended the existing build. On NestLink, a Bolt app, we rebuilt. I give you my recommendation and the reasons after the review.",
      },
      {
        q: "Can you get us through Google's security review for Gmail access?",
        a: "Yes. I took Procursea through Google's CASA Tier 2 security assessment, which is required to read users' Gmail, and it passed.",
      },
      ...sharedFaq,
    ],
  },
  {
    slug: "lovable-to-production",
    nav: "Lovable",
    title: "Take Your Lovable App to Production | Supabase Developer",
    description:
      "Take your Lovable app to production: Supabase access rules, server-side checks, payments, and code you own. From a developer who has done it for Bolt and Replit.",
    h1: "Your Lovable app proved the idea. I build the version customers can depend on.",
    intro: [
      "Lovable apps run on Supabase, which is the database I work with every day. The problems that stop them at launch are the same ones I have fixed in apps built with Bolt and Replit: who can see what, what happens when a payment fails, and code that breaks when you change it.",
      "I read your code, tell you what I found, and recommend whether to fix or rebuild.",
    ],
    listHeading: "What usually stands between a Lovable app and launch",
    list: [
      { t: "Access rules in Supabase", d: "Tables that any signed-in user can read, when each customer should only reach their own rows." },
      { t: "Logic in the browser", d: "Checks that run on the user's device and can be skipped. They belong on the server." },
      { t: "Payments", d: "Subscriptions and one-off payments that stay correct when a card fails or a webhook arrives twice." },
      { t: "Email and integrations", d: "Sign-up emails, calendar connections and other services your customers expect to just work." },
      { t: "Owning the code", d: "Moving the project into your own GitHub and hosting so you are not tied to one tool." },
    ],
    proof: [
      { slug: "nestlink", line: "NestLink: a Bolt prototype rebuilt into a platform live on web, iOS and Android with paying customers." },
      { slug: "procursea", line: "Procursea: a stalled Replit build audited, fixed and taken to production." },
    ],
    note: "A plain fact before you write to me: the two apps above were built with Bolt and Replit. I have not yet taken a Lovable app to production. The work is the same kind, on the same database, and I would rather you know that now.",
    faq: [
      {
        q: "Do I have to leave Lovable?",
        a: "Not necessarily on day one. Some founders keep prototyping new screens there while the production app lives in its own codebase. I will tell you what I think fits your product.",
      },
      {
        q: "Can I keep my Supabase project?",
        a: "Usually yes. I keep what is sound and correct the tables and access rules that are not.",
      },
      ...sharedFaq,
    ],
  },
];

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  close?: { heading: string; text: string };
  related?: string[];
  blocks: ({ h: string } | { p: string } | { ul: string[] } | { code: string })[];
};

export const posts: Post[] = [
  {
    slug: "rebuild-or-fix-ai-built-app",
    title: "Two AI-built prototypes came to me. I rebuilt one and kept the other.",
    description:
      "Two founders, two AI-built apps, two opposite decisions. The four questions I ask before recommending a rebuild or a repair.",
    date: "2026-12-06",
    blocks: [
      { p: "Two founders came to me with apps built by AI tools. One had used Bolt, the other Replit. Both apps worked in a demo and neither could launch. I rebuilt the first from scratch and repaired the second where it stood. Both were the right call." },
      { p: "Founders usually ask me \"should I rebuild?\" as if there were one answer. There isn't. These are the four questions I use." },
      { h: "1. Do you know people want it?" },
      { p: "The Bolt app was NestLink. Its founder had used the prototype to validate the idea, and agents were already asking to run their work on it. That made a rebuild a safe investment." },
      { p: "The Replit app was Procursea. It had not been tested with customers yet. Spending months on a rebuild before knowing that would have been money spent on a guess. We fixed what was there so it could reach customers sooner." },
      { h: "2. Is the data model sound?" },
      { p: "Screens are cheap to redo. The shape of the database is not. If the tables are organised sensibly, most problems can be fixed in place. If customers, accounts and records are tangled together, every fix fights the structure, and a rebuild ends up cheaper. NestLink's data could not keep one agency apart from another, and that decided it." },
      { h: "3. Can security be fixed without starting over?" },
      { p: "Exposed keys and missing permission checks sound alarming, but they can usually be repaired in an existing app. What cannot be patched easily is an app with no concept of separate customers at all." },
      { h: "4. What do you need in the next six weeks?" },
      { p: "A founder with a customer waiting needs a working product soon. A repair gets there faster. A founder who has time before launch can afford the cleaner foundation." },
      { h: "A mistake of my own" },
      { p: "Rebuilding does not make an app perfect. On NestLink I wrote the user roles straight into the code, and adding another later took more work than it should have. A rebuild gives you a fresh set of decisions, and some of those will be wrong too." },
      { p: "If you are unsure which side your app is on, send me the link and tell me where it is stuck. I will tell you what I would look at first." },
    ],
  },
  {
    slug: "five-checks-ai-built-app",
    title: "Five things I check first in an app built with Bolt, Replit or Lovable",
    description:
      "The five problems I look for first when a founder hands me an AI-built app, and how to spot each one yourself without reading code.",
    date: "2026-12-06",
    blocks: [
      { p: "When a founder hands me an app built with an AI tool, I check the same five things before anything else. All five are problems I have found in real apps I took over. None of them show up in a demo." },
      { h: "1. Secret keys in the browser" },
      { p: "Your app holds keys for its database, its AI provider and its payment system. Some are safe to show the public. Others give full control. AI tools sometimes put the powerful ones in code that every visitor's browser downloads." },
      { p: "How to check: open your app, open the browser's developer tools, and search the loaded files for words like \"secret\" or \"service_role\". If you find one, treat it as stolen and replace it." },
      { h: "2. Doors with no lock, or the wrong lock" },
      { p: "Every action in your app calls an address on your server. Some of those addresses answer anyone, signed in or not. Others check that you are signed in but not that you are the right person, so a regular user can do what only an admin should." },
      { h: "3. Queries that return everyone's data" },
      { p: "The screen shows a customer only their own orders. But the request behind it may fetch all orders and hide the rest on the page. Anyone curious can see the full list." },
      { p: "How to check: sign in as one test customer and try opening a record that belongs to another by changing the ID in the address bar." },
      { h: "4. One database for testing and for customers" },
      { p: "If you test new features against the same database your customers use, one bad test can delete or corrupt real records. A production app needs a separate copy for testing." },
      { h: "5. No real idea of separate customers" },
      { p: "If you sell to companies, each company's data has to be walled off from the others. That wall belongs in the database, where it cannot be skipped. Adding it late is possible, but it is the most work of the five." },
      { h: "What to do with the answers" },
      { ul: [
        "One or two of these: fix them in place. It is usually days of work, not months.",
        "Four or five: get the code reviewed properly before you take a single payment.",
        "Number five on its own: talk to a developer before adding more features, because every feature built on top makes it harder.",
      ] },
      { p: "If you want a second pair of eyes, send me your app link and tell me what it does." },
    ],
  },
  {
    slug: "ai-image-and-spec-sheet-mismatch",
    title: "The image and the spec sheet disagreed, and customers were approving the image",
    description:
      "An AI product generated a design image and a build spec that did not match. How splitting the spec into stated facts and facts read from the image fixed it.",
    date: "2026-12-06",
    blocks: [
      { p: "I work on a product where a customer designs a custom-made piece by chatting with an AI. Every design has two outputs. One is an image the customer looks at. The other is a build spec sheet: the written list of what will actually be made, which is also what the price is calculated from." },
      { p: "For a while those two outputs did not agree, and nobody could see it." },
      { h: "What was going wrong" },
      { p: "The spec sheet was written first. Whatever the customer had not said yet, the model filled in with a guess. That spec was then passed into the prompt for the image." },
      { p: "An image model does not follow a written spec line by line. It produces something close. So the image showed one design and the spec sheet behind it described a slightly different one." },
      { p: "The customer only looked at the image. They would say yes to it, and in doing so agree to a spec sheet that did not match what they were looking at. The price came from the spec, so the price went off too." },
      { h: "What we changed" },
      { p: "We stopped treating the spec as one thing written in one go. It now has two kinds of facts, and each comes from a different place." },
      { ul: [
        "Hard facts the customer stated. These are filled in from the customer's own messages before any image is generated. Nothing here is guessed.",
        "Details of the design itself, such as materials, layout and structure. These are no longer written in advance. After the image is generated, a second model reads the image and writes down what is actually in it.",
      ] },
      { p: "The customer's words decide what was asked for. The image decides what the design looks like. The spec sheet is assembled from both, so it describes the design the customer approved." },
      { h: "Why the order matters" },
      { p: "The old flow went from guess to spec to image, and trusted the image to obey. The new flow goes from stated facts to image, then from image to the rest of the spec. The step that cannot be controlled exactly, the image, now comes before the details that depend on it." },
      { h: "If you are building something similar" },
      { ul: [
        "When your product shows the customer one thing and bills or builds from another, check that the second is derived from the first and not written separately.",
        "Keep what the customer said apart from what the model assumed. Only the first should be fixed before generation.",
        "Whatever the customer approves is the source of truth. Read the details back from it.",
      ] },
    ],
  },
];

export type Small = { name: string; what: string; stack: string; cover: Img; href?: string };

export const clientWork: Small[] = [
  {
    name: "Chairlaxed",
    what: "An online store for massage chairs, built from the client's designs, with a content system the owner updates himself.",
    stack: "Next.js, Tailwind, Sanity, Stripe",
    cover: img("chairlaxed.webp", 1000, 750, "Chairlaxed online store on a laptop"),
    href: "https://chairlaxed.com",
  },
  {
    name: "Podle",
    what: "A podcast marketplace with real-time chat between buyers and sellers, and payments.",
    stack: "Next.js, Sanity, Stripe, Socket.IO",
    cover: img("podle.webp", 1000, 750, "Podle marketplace screens on phones"),
  },
  {
    name: "CLD",
    what: "A website for a corporate leadership training company, built from Figma designs, with payments.",
    stack: "Next.js, React, Sanity, Stripe",
    cover: img("cld.webp", 1000, 750, "CLD leadership training website on a laptop"),
  },
  {
    name: "Court forms assistant",
    what: "A chatbot for a court that tells people which forms they need and helps fill them in, answering from the court's own documents.",
    stack: "Python, retrieval over documents",
    cover: img("courtforms.webp", 1000, 750, "Illustration of a chat between a person and an assistant"),
  },
];

export const ownWork: Small[] = [
  {
    name: "ProposalGuard",
    what: "A pipeline that drafts a proposal, then checks every claim in it against real source material and holds it for human approval before it goes out.",
    stack: "Python, FastAPI, LangChain, LangGraph",
    cover: img("proposalguard.webp", 1000, 750, "ProposalGuard pipeline diagram"),
  },
  {
    name: "Drug Alert",
    what: "A checker for US medicine shortages and recalls. It works as a website, as daily email alerts, and as a tool that Claude can call directly.",
    stack: "AWS Lambda, DynamoDB, Terraform, MCP server, Next.js",
    cover: img("drugalert.webp", 1000, 750, "Drug Alert website and phone view"),
  },
];
