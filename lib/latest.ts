import type { Post } from "./content";

/** Articles added after launch. Newest first. */
export const latestPosts: Post[] = [
  {
    "slug": "two-way-calendar-sync-without-duplicates",
    "title": "Two-way calendar sync without duplicate events: mark what you created",
    "description": "Your app adds an event to Google Calendar, the calendar's webhook reports it back, and your app adds it again. How one marker on the event stops the loop.",
    "date": "2026-12-06",
    "blocks": [
      {
        "p": "Two-way sync sounds simple. Things added in your app appear in the user's calendar. Things added in the calendar appear in your app. Then you build it and every event shows up twice."
      },
      {
        "p": "I hit this on Chronicler, an AI assistant that keeps your notes and to-dos. This is the problem and the fix."
      },
      {
        "h": "The setup"
      },
      {
        "p": "In Chronicler, every to-do the user added was also added to their Google Calendar. That was direction one."
      },
      {
        "p": "Direction two: the app listened for changes from the calendar. If the user added an event straight into Google Calendar, a webhook told the app, and the app pulled the event in."
      },
      {
        "h": "The loop"
      },
      {
        "p": "The calendar does not know who created an event. It reports every change."
      },
      {
        "ul": [
          "The user adds a to-do in the app.",
          "The app creates the event in the calendar.",
          "The calendar sends a webhook: there is a new event.",
          "The app sees a new event and adds it as a to-do."
        ]
      },
      {
        "p": "Now the user has the same to-do twice. If step 4 writes to the calendar again, it does not stop at twice."
      },
      {
        "h": "The fix"
      },
      {
        "p": "When the app created an event, it tagged that event as created by Chronicler. The tag was a hidden property on the event itself. The user never sees it, and it travels with the event wherever the event goes."
      },
      {
        "p": "When a webhook came in, the app checked for the tag first:"
      },
      {
        "ul": [
          "Tag present: the app made this event itself. It already has it. Skip.",
          "No tag: the user added this directly in their calendar. Sync it in."
        ]
      },
      {
        "p": "One check, and both directions keep working. Events from the app are not added twice, and events added in the calendar still arrive."
      },
      {
        "h": "Edits and deletes"
      },
      {
        "p": "New events are only a third of the problem. The same echo happens when the app edits an event or deletes one: the calendar reports the change back, and a careless sync applies it a second time or fights with itself."
      },
      {
        "p": "The same tag handled those too. If the change was on an event the app owned and the app had just made that change, there was nothing to do. If the user had edited or deleted the event in their calendar, the change was real and the to-do was updated to match."
      },
      {
        "h": "Why I prefer a marker to guessing"
      },
      {
        "p": "The tempting alternative is to compare incoming events to what you already have by title and time. That breaks the first time a user has two real meetings with the same name, or edits a title."
      },
      {
        "p": "A marker does not guess. The event itself says where it came from."
      },
      {
        "h": "If you are building this"
      },
      {
        "ul": [
          "Decide where the marker lives before writing any sync code. Google Calendar events can carry private properties that only your app sees, which is what I used.",
          "Set the marker in the same request that creates the event. If it is added in a second step, the webhook can arrive before the marker does.",
          "Check the marker on every kind of change the webhook reports, not only new events.",
          "Test with two accounts and real webhooks. This bug does not show up when you test one direction at a time."
        ]
      }
    ]
  },
  {
    "slug": "onboarding-videos-instead-of-text-guide",
    "title": "Nobody read our onboarding guide, so the assistant started sending one short video a day",
    "description": "A WhatsApp AI assistant sent every new user a full text guide. They still could not add a note. What replaced the guide, and how videos became answers.",
    "date": "2026-12-06",
    "blocks": [
      {
        "p": "Chronicler is an AI assistant you talk to in WhatsApp. You send it notes, to-dos and ideas, and it keeps them organised and searchable. When I worked on it, we had an onboarding problem that I think most chat products have."
      },
      {
        "h": "What we did first"
      },
      {
        "p": "When someone messaged the assistant for the first time, it replied with a complete guide. Everything the product could do, written out clearly, in one message."
      },
      {
        "p": "It felt thorough. It did not work."
      },
      {
        "h": "What we saw"
      },
      {
        "p": "People who had received the full guide still did not know how to add a note. They did not know how to add a to-do. They did not know what the reactions on their messages meant."
      },
      {
        "p": "All of that was in the guide. The guide arrived at the one moment the user had no reason to read it. They had not tried anything yet, so none of it meant anything to them."
      },
      {
        "h": "What I changed"
      },
      {
        "p": "Two things."
      },
      {
        "p": "One feature video a day. There were about 11 videos, each under a minute, each showing a single feature being used. The assistant sent one per day. One thing to try today, another tomorrow."
      },
      {
        "p": "The same videos on demand. When a user asked something like \"how do I even add this to my calendar\", the assistant sent the video for that feature right then, at the moment they wanted it."
      },
      {
        "h": "Pointing the search at the videos"
      },
      {
        "p": "The assistant already answered questions by searching over stored content. I pointed that search at the videos too, and told it to use a video whenever one fitted the question."
      },
      {
        "p": "So the videos stopped being a drip campaign and became the assistant's own help library. A \"how do I\" question got a short video of the thing being done, in the same chat where the user would then do it."
      },
      {
        "h": "What happened"
      },
      {
        "p": "The \"how do I\" questions dropped. People were shown a feature before they had to ask about it, and when they did ask, the answer was a video under a minute long instead of a paragraph."
      },
      {
        "h": "What I took from it"
      },
      {
        "ul": [
          "A guide sent before the first action is read by almost nobody. Teach one thing at a time.",
          "In a chat product there are no menus to explore. Users only discover what you show them, so showing has to be part of the product.",
          "The best time to explain a feature is when someone asks for it. Build for that moment first.",
          "If your product has an AI that answers questions, your help content should be something it can search and send. Otherwise you are keeping two help systems."
        ]
      },
      {
        "p": "If you are building an assistant and people sign up but do not stick, look at what happens in their first week before you add features."
      }
    ]
  },
  {
    "slug": "how-i-work-with-founders",
    "title": "How I work with founders: plan first, explain in plain words, send small wins",
    "description": "The working habits behind two Exceeds Expectations ratings in six months at an a16z-backed startup, and clients who keep coming back for more work.",
    "date": "2026-12-06",
    "blocks": [
      {
        "p": "At Chronicler, an a16z-backed startup, I was reviewed by engineers who had come from Meta and WhatsApp. I got two Exceeds Expectations ratings in six months. As a freelancer, more than 95% of my clients have come back for at least one more piece of work: an addition, a feature, something."
      },
      {
        "p": "I do not think either comes from being the best programmer in the room. They come from a handful of habits that are about the product, not the code."
      },
      {
        "h": "Start from what it does for the company"
      },
      {
        "p": "Before I start any piece of work, I ask what it does for the business. Not \"what does the ticket say\" but \"what changes for the product when this is done\"."
      },
      {
        "p": "An engineer who closes tickets is replaceable. One who understands why the feature exists will catch the cases the ticket missed."
      },
      {
        "h": "Plan it out and send the plan"
      },
      {
        "p": "Before building, I write a summary and send it:"
      },
      {
        "ul": [
          "How the feature will work",
          "What impact it has on the product",
          "What I would suggest changing in the request, and why",
          "Where it should sit in priority against the other open work"
        ]
      },
      {
        "p": "Then I wait for feedback. This takes an hour and regularly saves a week. Most rework comes from building exactly what was asked when something slightly different was needed."
      },
      {
        "h": "Then work hard and test properly"
      },
      {
        "p": "No trick here. Once the plan is agreed, I put in the work, and nothing is called done until it has been tested properly. A feature that half works costs the founder more than a feature that is a day late."
      },
      {
        "h": "Explain what you did without the jargon"
      },
      {
        "p": "When the work is finished, I explain it in plain language: what changed, what the user will now see, what to watch for. A founder should never have to ask a second developer to translate the first one."
      },
      {
        "h": "Send small wins, and keep outcomes separate"
      },
      {
        "p": "Two habits founders seem to value more than I expected:"
      },
      {
        "ul": [
          "Small wins go to the founder group as they happen. Progress that is visible builds trust faster than a big reveal.",
          "Final outcomes get their own channel, apart from the daily updates. When a founder wants to know what has shipped, they should not have to scroll through a week of chatter to find it."
        ]
      },
      {
        "h": "Why this works"
      },
      {
        "p": "A founder cannot judge your code. They can judge whether you understood the product, whether you told them the truth about priorities, and whether they always knew where things stood. Those are the things that decide whether they bring you the next project."
      }
    ]
  },
  {
    "slug": "design-wanted-pages-engineering-had-bugs",
    "title": "Design wanted fancy FAQ and blog pages. The product was giving wrong answers. I was in the middle.",
    "description": "At a startup, design marked marketing pages as urgent while real product bugs waited. How I got both sides unstuck without building either one badly.",
    "date": "2026-12-06",
    "blocks": [
      {
        "p": "At a startup I worked at, I was the primary frontend engineer. That put me directly in sync with the design team, and it also put me in the middle of a disagreement that I think every small team has at some point."
      },
      {
        "h": "The two pulls"
      },
      {
        "p": "The design team and its head wanted polished pages for the FAQ and the blog. Custom layouts, the full treatment. They marked that work as urgent."
      },
      {
        "p": "On the engineering side there was a lot of backend work left that mattered to the product itself. The assistant was sometimes giving wrong answers. It was sometimes doing the wrong thing with a message. Those are the bugs users notice and leave over."
      },
      {
        "p": "The design work was ranked above those fixes. And because I sat between both teams, both kept pulling me in their direction."
      },
      {
        "h": "Why neither side was wrong"
      },
      {
        "p": "Design was right that a product with no FAQ and no blog looks unfinished, and that those pages help people trust it."
      },
      {
        "p": "Engineering was right that a beautiful FAQ page does not help a user whose question just got a wrong answer."
      },
      {
        "p": "The real question was not which team mattered more. It was what each thing needed to be right now."
      },
      {
        "h": "What I did"
      },
      {
        "p": "I sat down with the head of design and separated the need from the build."
      },
      {
        "p": "The need was real: the product should have a blog and an FAQ that people can reach. The build was optional: those pages did not have to be custom-designed and coded by us this month."
      },
      {
        "p": "So I proposed this:"
      },
      {
        "ul": [
          "Put the blog and the FAQ on a hosted tool that already does both well.",
          "Link to them from the product, so users find them where they expect to.",
          "Keep the fancy custom pages on the list for version two."
        ]
      },
      {
        "p": "Design gets the pages live sooner than a custom build would have delivered them. Engineering time goes to the product fixes."
      },
      {
        "p": "They agreed. The blog and FAQ went up on a hosted tool, and the product fixes shipped first."
      },
      {
        "h": "What I took from it"
      },
      {
        "ul": [
          "When two teams fight over priority, look for the version of one request that costs almost nothing. There usually is one.",
          "\"Urgent\" from one team is a claim, not a fact. Ask what breaks for the user if it waits a month.",
          "Say it in person, to the person who owns the decision. A ticket comment would have turned this into a longer argument.",
          "Offer a date for the thing you are postponing. \"Version two\" is easier to accept than \"no\"."
        ]
      },
      {
        "p": "If you are a founder, this is worth watching for. Your engineers will rarely tell you that the roadmap is being pulled toward what looks good. Ask them what they would fix first if it were their product."
      }
    ]
  }
];
