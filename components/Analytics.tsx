"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const OWNER_FLAG = "hi_owner";

/** True when this browser has been marked as the site owner's.
 *  Open the site once with ?me=1 to stop this browser being counted.
 *  Open it with ?me=0 to count it again. */
function isOwner(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    const me = params.get("me");
    if (me === "1") window.localStorage.setItem(OWNER_FLAG, "1");
    if (me === "0") window.localStorage.removeItem(OWNER_FLAG);
    return window.localStorage.getItem(OWNER_FLAG) === "1";
  } catch {
    return false;
  }
}

/** Visits that look automated are kept but labelled, so they can be
 *  separated from people in reports instead of being thrown away.
 *  An AI agent browsing for a user would show up here. */
function looksAutomated(): boolean {
  try {
    const tiny = window.screen.width <= 800 && window.screen.height <= 600;
    return Boolean(navigator.webdriver) || tiny;
  } catch {
    return false;
  }
}

/** Loads PostHog only when a key is set. Uses no cookies, so no consent banner is needed.
 *  PostHog records the utm_source of each visit, which is how the short links
 *  (/li, /dm, /p, /sig, /c, /t, /hn, /dev) show up as separate sources. */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!key) return;
    if (isOwner()) return;
    let cancelled = false;
    import("posthog-js").then(({ default: posthog }) => {
      if (cancelled) return;
      if (!posthog.__loaded) {
        posthog.init(key, {
          api_host: "https://us.i.posthog.com",
          persistence: "memory",
          person_profiles: "identified_only",
          capture_pageview: false,
        });
        posthog.register({ visitor_type: looksAutomated() ? "suspected_bot" : "person" });
      }
      posthog.capture("$pageview");
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
