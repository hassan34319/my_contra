import type { Post, Service } from "./content";

const own = {
  q: "Will I own the code?",
  a: "Yes. The code, the hosting and the database sit in accounts that belong to you.",
};
const where = {
  q: "Where are you, and when can we talk?",
  a: "I work from Karachi, Pakistan. My evenings overlap with the US working day, so calls happen in your morning or early afternoon.",
};

/** Narrow pages. Each one answers a single search and points at one real project. */
export const focus: Service[] = [
  {
    slug: "whatsapp-ai-agent-development",
    group: "ai-agents",
    nav: "WhatsApp AI agents",
    title: "WhatsApp AI Agent Development | Built for 1,000+ Users",
    description:
      "WhatsApp AI agent development by the developer behind Chronicler, an a16z-backed assistant that onboarded 1,000+ users. Voice notes, links, images, calendar.",
    h1: "WhatsApp AI agent development, from someone who has shipped one.",
    intro: [
      "I built the WhatsApp assistant for Chronicler, an a16z-backed startup, alongside engineers who came from Meta and WhatsApp. It onboarded more than 1,000 users when its launch went viral overnight.",
      "A WhatsApp agent is harder than a chat window on your own site. Messages arrive as voice notes, photos and links. People expect an answer in seconds, and a lost message is a lost customer.",
    ],
    listHeading: "What a WhatsApp agent has to handle",
    list: [
      { t: "Voice notes", d: "Turned into text and acted on, so people can talk instead of type." },
      { t: "Photos and links", d: "Images get described and links get read, so the agent knows what was sent." },
      { t: "Quick replies", d: "Buttons for the common answers, using WhatsApp's own reply format." },
      { t: "No lost messages", d: "Every message is queued and retried until it is processed, even under a traffic spike." },
      { t: "Search over what was said", d: "The agent finds the right note or task when someone asks in plain words, weeks later." },
      { t: "Calendar and reminders", d: "Two-way sync with Google Calendar, plus scheduled follow-ups." },
    ],
    proof: [
      {
        slug: "chronicler",
        line: "Chronicler: a WhatsApp assistant that turns notes, voice messages and links into a searchable second brain.",
      },
    ],
    faq: [
      {
        q: "Do you work with the official WhatsApp Business API?",
        a: "Yes. Chronicler ran on the WhatsApp Business API, including voice transcription, image captions, quick replies and link reading.",
      },
      {
        q: "Which AI models do you use?",
        a: "Claude, GPT and Gemini. Chronicler used all three. I choose per task on quality, speed and cost.",
      },
      {
        q: "What happens if thousands of people message at once?",
        a: "Messages are queued and processed reliably. Chronicler's launch drew more than 300,000 impressions overnight and stayed up.",
      },
      {
        q: "Can the agent connect to our own system?",
        a: "Yes. An agent is most useful when it can read and write your real data: bookings, orders, notes or a calendar.",
      },
      own,
      where,
    ],
  },
  {
    slug: "hire-claude-ai-developer",
    group: "ai-agents",
    nav: "Claude developer",
    title: "Hire a Claude and Anthropic API Developer | Apps in Production",
    description:
      "Hire a Claude and Anthropic API developer with products in production: an AI coaching app on Claude Sonnet launched in 4 weeks, plus an MCP server Claude can call.",
    h1: "Hire a Claude and Anthropic API developer with a Claude product in production.",
    intro: [
      "Prsoo, an AI coaching app I built on Claude Sonnet, went from the first scoping call to launch in four weeks and is live with paying users.",
      "Calling the Claude API is the easy part. The work is everything around it: keeping context across a long conversation, getting answers in a shape your app can use, showing replies as they are written, and knowing when a prompt change made things worse.",
    ],
    listHeading: "What I build with Claude",
    list: [
      { t: "Long conversations that keep context", d: "Each turn is rebuilt from saved history, so nothing is lost and there are no session bugs." },
      { t: "Answers as they are written", d: "Streaming replies, so the user sees the response forming instead of waiting." },
      { t: "Structured answers", d: "Output in a fixed shape that your app can store, display and act on." },
      { t: "Tools Claude can call", d: "I built an MCP server so Claude can look up live data directly, and tools inside agents that save, search and update records." },
      { t: "Documents written by the model", d: "Plans, reviews and notes generated as the user works, and kept in a library." },
      { t: "More than one model", d: "Claude alongside GPT and Gemini where each does a job better." },
    ],
    proof: [
      { slug: "prsoo", line: "Prsoo: an AI coaching app on Claude Sonnet, launched in four weeks and live with paying users." },
      { slug: "chronicler", line: "Chronicler: a WhatsApp assistant that used Claude, GPT and Gemini together." },
    ],
    faq: [
      {
        q: "Do you use Claude Code?",
        a: "Yes, on my recent projects. I plan first and read every line that ships, so the speed does not cost you quality.",
      },
      {
        q: "Have you built an MCP server?",
        a: "Yes. Drug Alert, a project of my own, includes an MCP server on AWS that Claude can call to check medicine shortages and recalls.",
      },
      {
        q: "What can you build with the Claude API?",
        a: "Chat products that keep context over long conversations, agents that call tools to read and update your data, document writing and review, and search over your own content. Prsoo is a coaching app; Chronicler was a WhatsApp assistant.",
      },
      {
        q: "How long does a Claude MVP take?",
        a: "Prsoo went from the first scoping call to launch in four weeks. Most first versions take four to eight weeks, depending on how many integrations they need.",
      },
      {
        q: "Do you work with non-technical founders?",
        a: "Most of my clients are. Updates come in plain language, with small wins shared as they ship and every decision explained before it is made.",
      },
      {
        q: "Can you add Claude to a product we already have?",
        a: "Yes. Most of my work is in Next.js and Supabase, and Claude can be added to an existing product on that stack without rebuilding it.",
      },
      own,
      where,
    ],
  },
  {
    slug: "build-ai-coaching-app",
    group: "ai-agents",
    nav: "AI coaching apps",
    title: "Build an AI Coaching App | Launched in 4 Weeks",
    description:
      "Want to build an AI coaching app? I built Prsoo for a coach with no technical co-founder: first call to launch in four weeks, live with paying users.",
    h1: "Build your AI coaching app with the developer who launched one in four weeks.",
    intro: [
      "Mitch had a coaching method and no technical co-founder. Four weeks after our first scoping call, Prsoo was live: an AI coach that helps people set a three to six month goal and stay consistent through weekly reviews.",
      "If you have a coaching method that works with people one to one, the question is how to put it into a product without losing what makes it yours.",
    ],
    listHeading: "What goes into an AI coaching app",
    list: [
      { t: "Your method as the script", d: "The AI follows your structure: how you set a goal, how you break it down, what you ask each week." },
      { t: "A coach that remembers", d: "It knows what the user committed to last week and picks up from there." },
      { t: "Daily and weekly sessions", d: "Short sessions to plan the work and reflect on it, with a review at the end of each week." },
      { t: "A record of the work", d: "Plans, reviews and notes written up automatically and kept in a library." },
      { t: "Calendar", d: "The coach can put session times straight into the user's calendar." },
      { t: "Sign-up and payment", d: "Accounts and billing, so the app earns from the first user." },
    ],
    proof: [
      { slug: "prsoo", line: "Prsoo: an AI coaching app built with Next.js and Claude, launched in four weeks and live with paying users." },
    ],
    faq: [
      {
        q: "How long does it take?",
        a: "Prsoo took four weeks from the first scoping call to launch. Yours depends on scope, which we fix before any work starts.",
      },
      {
        q: "I am a coach, not a technical person. Is that a problem?",
        a: "No. Prsoo's founder was not technical either. You bring the method, I turn it into the product, and you see working software at every milestone.",
      },
      {
        q: "Will the AI sound like me?",
        a: "It follows the structure and questions you give it. We test it on real conversations before launch and adjust until it coaches the way you would.",
      },
      own,
      where,
    ],
  },
  {
    slug: "ai-image-generation-app-development",
    group: "ai-agents",
    nav: "AI image generation apps",
    title: "AI Image Generation App Development | Design by Chat",
    description:
      "AI image generation app development for products people buy from: consistent designs across edits, specs that match the image, pricing and payments.",
    h1: "AI image generation apps where the image, the spec and the price all agree.",
    intro: [
      "I built Syndri, where customers design fine jewellery by chatting with an AI and artisans then make the piece by hand. It is in private beta with real customers and working payments.",
      "Generating one good image is easy. A product needs more: the second image must still be the same design as the first, and what the customer sees must be what gets made and what they are charged for.",
    ],
    listHeading: "What a generative design product needs",
    list: [
      { t: "The same design across edits", d: "When a customer asks for one change, everything else stays put. Each new image is checked against the request and redone if it has drifted." },
      { t: "A spec that matches the picture", d: "The written description of what will be made is tied to the image the customer approved." },
      { t: "Combining versions", d: "Customers can take what they like from two versions and merge them." },
      { t: "The cost of a change", d: "Customers can ask what a change would cost before they commit to it." },
      { t: "Fast pages", d: "Images stored in a lighter format so galleries load quickly." },
      { t: "Tests on every change", d: "A fixed set of test conversations runs each time the agent changes, and each run is scored." },
    ],
    proof: [
      { slug: "syndri", line: "Syndri: an AI agent that designs jewellery with customers in a chat, with payments and scored tests on every change." },
    ],
    faq: [
      {
        q: "Which image models do you use?",
        a: "I choose per product, and I use a second model to read each generated image and check it. The checking matters more than which model drew the picture.",
      },
      {
        q: "Can it work from a photo or reference the customer uploads?",
        a: "Yes. Syndri customers can start from an idea, an image or a reference.",
      },
      {
        q: "Can this work for products other than jewellery?",
        a: "Yes. The same approach fits anything made to order from a customer's description: furniture, clothing, signage, interiors.",
      },
      own,
      where,
    ],
  },
  {
    slug: "technical-co-founder-alternative",
    group: "full-stack",
    nav: "No technical co-founder",
    title: "Can't Find a Technical Co-Founder? Hire One Developer",
    description:
      "Still trying to find a technical co-founder? Three founders launched with me instead: Prsoo in four weeks, NestLink on web and app stores, Syndri in beta.",
    h1: "Can't find a technical co-founder? You may not need one to launch.",
    intro: [
      "Three non-technical founders launched products with me as their developer. Prsoo went live in four weeks. NestLink is on the web and both app stores with paying customers, and I have been its engineer for over a year. Syndri is in private beta.",
      "A co-founder search can take months and costs you equity. For a first version, what you need is one person who makes the technical decisions, ships the product, and stays after launch.",
    ],
    listHeading: "What you get that a co-founder would give you",
    list: [
      { t: "Someone who makes the technical calls", d: "I choose the stack and the structure and explain each choice in plain language." },
      { t: "A scope you can read", d: "What is being built, written down and split into milestones, before any work starts." },
      { t: "Honest advice", d: "If something should be cut, delayed or done differently, I say so before you pay for it." },
      { t: "The whole product", d: "Screens, database, payments, emails and mobile apps, not just one layer." },
      { t: "Continuity after launch", d: "I stay on for the changes real users bring, as I have with NestLink." },
      { t: "Everything in your name", d: "Code, hosting and data sit in your accounts, and you keep all of your equity." },
    ],
    proof: [
      { slug: "prsoo", line: "Prsoo: a founder with an idea and no technical co-founder. Launched in four weeks, live with paying users." },
      { slug: "nestlink", line: "NestLink: a founder's prototype rebuilt for production. Live on web, iOS and Android with paying customers." },
    ],
    faq: [
      {
        q: "Should I still look for a co-founder later?",
        a: "Maybe. Once the product has customers, you will know what kind of technical partner you need, and you will be hiring from a stronger position.",
      },
      {
        q: "What happens if I hire a team later?",
        a: "I write documentation as I build, so whoever comes next can pick the code up without me.",
      },
      {
        q: "How do we work together day to day?",
        a: "A fixed scope in milestones, working software at each one, and calls in your morning or early afternoon.",
      },
      own,
      where,
    ],
  },
  {
    slug: "mvp-development-for-startups",
    group: "full-stack",
    nav: "MVP development",
    title: "MVP Development for Startups | Launched in 4 to 15 Weeks",
    description:
      "MVP development for startups by one developer, not an agency. Prsoo: idea to launch in 4 weeks. NestLink: full platform in 15. Next.js, Supabase, Stripe.",
    h1: "MVP development for startups, by the person who writes the code.",
    intro: [
      "Prsoo went from the first call to launch in four weeks. NestLink, a full real estate platform with three kinds of user and mobile apps, took fifteen. Both have paying users.",
      "With an agency, you talk to a salesperson and a project manager, and the developer changes mid-project. With me, the person on the call is the person building it.",
    ],
    listHeading: "What your MVP includes",
    list: [
      { t: "Only what proves the idea", d: "We cut the scope to the one loop your customers will pay for, and build that properly." },
      { t: "Sign-up, roles and payments", d: "Real accounts and real billing through Stripe from the first version." },
      { t: "A database that can grow", d: "Supabase and PostgreSQL, with each customer's data separated, so success does not force a rewrite." },
      { t: "AI where it earns its place", d: "Claude, GPT or Gemini built in when the product needs it, with tests around it." },
      { t: "Web and mobile", d: "One codebase on the web, the App Store and Google Play." },
      { t: "A fixed scope in milestones", d: "You know what each stage delivers before it starts. New builds run 4 to 12 weeks." },
    ],
    proof: [
      { slug: "prsoo", line: "Prsoo: an AI coaching app, first scoping call to launch in four weeks." },
      { slug: "nestlink", line: "NestLink: a real estate platform built in 15 weeks, live on web, iOS and Android." },
    ],
    faq: [
      {
        q: "What will you build it with?",
        a: "Next.js and TypeScript for the product, Supabase and PostgreSQL for data, Stripe for payments, hosted on Vercel.",
      },
      {
        q: "I already have a prototype from Bolt, Replit or Lovable. Does that help?",
        a: "Yes. It works as a specification. On NestLink the Bolt prototype told us exactly what to build, and we rebuilt it properly.",
      },
      {
        q: "Do you work alone?",
        a: "Alone or with a small team, depending on the size of the work. NestLink was a three-person team that I led.",
      },
      own,
      where,
    ],
  },
];

export const morePosts: Post[] = [
  {
    slug: "supabase-rls-disabled-in-public",
    title: "Supabase says RLS is disabled in public. What that means and how to fix it",
    description:
      "The Supabase warning 'RLS disabled in public' means anyone with your public key can read the table. How to check your app and what a correct policy looks like.",
    date: "2026-12-06",
    blocks: [
      { p: "If you built your app with Lovable, Bolt or another AI tool, there is a good chance Supabase is showing you a warning that says row level security is disabled on a table in the public schema. It is the most common serious problem I find in AI-built apps, and it is the one founders most often ignore, because the app works fine." },
      { h: "What the warning means" },
      { p: "Your app talks to Supabase using a public key. That key is in the code every visitor downloads. It is meant to be public. What protects your data is a set of rules on each table that say who may read or change which rows. Those rules are called row level security, or RLS." },
      { p: "When RLS is disabled on a table, there are no rules. Anyone who has your public key, which is everyone, can read every row in that table and often change it too. They do not need to log in." },
      { h: "The second version of the same mistake" },
      { p: "Sometimes RLS is switched on but the rule says, in effect, yes to everyone. AI tools write this when you ask them to make an error go away. The warning disappears and the table is just as open as before." },
      { code: "-- Looks protected. Is not.\ncreate policy \"allow all\" on orders\n  for select using (true);" },
      { h: "What a correct rule looks like" },
      { p: "A real rule ties each row to its owner. For a table where every row belongs to one user:" },
      { code: "alter table orders enable row level security;\n\ncreate policy \"owners read their orders\" on orders\n  for select using (auth.uid() = user_id);" },
      { p: "If you sell to companies, the rule checks that the user belongs to the company that owns the row. On NestLink, each agency's records are kept apart this way, inside the database, so no mistake in the screens can leak one agency's deals to another." },
      { h: "How to check your own app in ten minutes" },
      { ul: [
        "Open the Supabase dashboard and look at the security warnings. Every table listed there is open.",
        "For each table that has RLS on, read the policies. If one says using (true), treat that table as open.",
        "Create two test accounts. Sign in as the first and try to load a record that belongs to the second.",
      ] },
      { h: "Do not just switch it on" },
      { p: "Turning RLS on with no policies blocks everyone, including your own app, and the screens go blank. Each table needs its policies written and tested first. For a small app that is a day or two of work. It is the first thing I fix when I take over an AI-built app." },
    ],
  },
  {
    slug: "google-casa-tier-2-assessment",
    title: "Google CASA Tier 2 assessment: what it involved for an app that reads Gmail",
    description:
      "If your app reads users' Gmail, Google requires a CASA security assessment. What the Tier 2 assessment involved on a real product, and how to prepare.",
    date: "2026-12-06",
    close: {
      heading: "Facing a CASA assessment?",
      text: "Send me your app's link. I'll tell you what the scan is likely to flag and what to fix before you pay a lab.",
    },
    related: ["casa-al1-tier-2-assessment", "casa-scan-findings-ai-built-app", "casa-saq-evidence-questions"],
    blocks: [
      { p: "Procursea reads supplier replies from its users' Gmail inboxes. That is the heart of the product, and it meant passing Google's security assessment, known as CASA. I took the app through the Tier 2 assessment and it passed. This is what it involved, for founders who are about to face it." },
      { h: "Why Google asks for it" },
      { p: "Reading someone's email is about as sensitive as access gets. Before Google lets your app request that permission from the public, it wants evidence that your app handles the data safely. Until you pass, users see a warning screen that scares most of them away." },
      { h: "What I had to do" },
      { ul: [
        "Run a security scan of the application and collect the results.",
        "Fix what the scan found. This was the bulk of the work.",
        "Show how users' Google tokens are stored. On Procursea they are encrypted before they are saved.",
        "Complete the assessment questionnaire about how the app handles data.",
      ] },
      { h: "What made it harder than it needed to be" },
      { p: "Procursea began as a Replit build. Before the assessment could start, the basics had to be fixed: keys that were visible, routes with no permission checks, and data that was not separated between customers. An assessor finds those in minutes. If your app was built with an AI tool, expect to do this clean-up first." },
      { h: "How to prepare" },
      { ul: [
        "Ask only for the Gmail permissions you really use. Fewer permissions means less to defend.",
        "Encrypt stored tokens from day one. Adding it later means migrating every user.",
        "Keep a separate test environment. You will need to change things during the assessment without touching live users.",
        "Fix the open doors before you apply: exposed keys, unprotected routes, unscoped queries.",
      ] },
      { h: "Was it worth it" },
      { p: "Yes. Yacht crews live in their email, and suppliers will not log into a new portal. Working through the crew's own inbox is what makes Procursea usable, and that is only possible with Google's approval." },
    ],
  },
  {
    slug: "bolt-app-to-nextjs-supabase",
    title: "Moving a Bolt app to Next.js and Supabase: what carries over and what does not",
    description:
      "What survives when a Bolt.new prototype is rebuilt in Next.js and Supabase, what gets thrown away, and the decisions that mattered on a real 15-week rebuild.",
    date: "2026-12-06",
    blocks: [
      { p: "NestLink started as a prototype its founder built in Bolt. I led the rebuild in Next.js and Supabase over 15 weeks. It is now live on the web, iOS and Android with paying customers. Founders planning the same move usually ask what they get to keep. Here is the honest list." },
      { h: "What carries over" },
      { ul: [
        "The product itself. Every screen and flow in the prototype is a decision already made and already tested with users. We used the Bolt app as the specification.",
        "The proof. The prototype is why the founder knew the rebuild was worth paying for.",
        "The vocabulary. The names for things in the product, which the founder and her users already shared.",
      ] },
      { h: "What does not" },
      { ul: [
        "The code. Generated code repeats itself and is hard to change safely. We wrote it again.",
        "The data model. The prototype could not keep one agency's records apart from another's. That had to be designed properly from the start.",
        "The login system. It was wide open and was replaced.",
      ] },
      { h: "The decisions that mattered" },
      { p: "One shared database, with rules inside the database that separate each agency's data. The alternative is a separate database per customer, which is more work to run and was not needed at this size." },
      { p: "Pages rendered on the server for the screens agents use most. An agent opening a deal in the middle of a phone call needs it on screen at once." },
      { p: "A second developer and a QA specialist, with every milestone tested before it was called done. Slower than pushing changes straight to live, and the reason the launch was quiet." },
      { h: "What I got wrong" },
      { p: "I wrote the user roles directly into the code. Adding another role later took more work than it should have. Next time, roles are data, not code." },
      { h: "Should you rebuild at all" },
      { p: "Not always. I repaired a Replit app in place because its idea had not been tested with customers yet. Rebuild when you know people want the product and the foundations cannot carry them." },
    ],
  },
  {
    slug: "ai-code-audit-69000-lines",
    title: "AI code audit: how I audited 69,000 lines of AI-generated code",
    description:
      "How a full audit of a 69,000-line AI-generated codebase was run: mapping flows, ranking findings by urgency, and turning the report into a launch plan.",
    date: "2026-12-06",
    blocks: [
      { p: "A founder came to me with a product he had built on Replit. It was ambitious and it kept breaking: every fix caused two new problems. Before changing anything, I read the whole thing, about 69,000 lines. This is how that audit ran and what the founder got at the end of it." },
      { h: "Start with flows, not files" },
      { p: "Reading files in order tells you little. I started from what a user does: sign up, request a quote, approve an order, pay. For each one I traced the path through the code from the button to the database and back. A broken product is usually a handful of broken paths." },
      { h: "Sort everything into three piles" },
      { ul: [
        "Solid. Works, and can be left alone.",
        "Fragile. Works today, will break when something near it changes.",
        "Needs rebuilding. Wrong at the foundation, and patching would cost more than replacing.",
      ] },
      { h: "Rank by urgency, not by size" },
      { p: "Security findings came first: keys that were exposed, routes with no permission checks, queries that returned every customer's data, and testing happening on the live database. These are quick to describe and dangerous to leave." },
      { p: "Then the things blocking launch, then everything else. A small security hole outranks a large missing feature." },
      { h: "Write it for the founder" },
      { p: "The report was a PDF with findings grouped under plain headings like security and functionality. Each finding said what was wrong, why it mattered, and showed a screenshot. A founder who does not read code should be able to follow every page." },
      { h: "What happened next" },
      { p: "The audit became the plan. Security fixes first, then the broken flows, then a QA tester working through the product screen by screen. A one-off review turned into an ongoing engagement, and the product is now launching." },
      { h: "If you are about to commission one" },
      { ul: [
        "Ask for findings ranked by urgency, with the reason for each ranking.",
        "Ask for a verdict on each major part: keep, repair or replace.",
        "Ask for it in language you can read without a developer beside you.",
      ] },
    ],
  },
];
