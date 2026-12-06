"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

/** Loads PostHog only when a key is set. Uses no cookies, so no consent banner is needed.
 *  PostHog records the utm_source of each visit, which is how the short links
 *  (/li, /dm, /p, /sig, /c, /t) show up as separate sources. */
export default function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!key) return;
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
      }
      posthog.capture("$pageview");
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return null;
}
