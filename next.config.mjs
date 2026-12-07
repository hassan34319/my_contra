/** Short links for tracking where visitors come from.
 *  Share these instead of the bare domain. Each one lands on the home page
 *  with a source tag that analytics records. Edit or add lines freely. */
const tracked = [
  ["/li", "linkedin", "profile"],
  ["/dm", "linkedin", "message"],
  ["/p", "proposal", "link"],
  ["/sig", "email", "signature"],
  ["/c", "contra", "profile"],
  ["/t", "toptal", "profile"],
  ["/hn", "hackernews", "thread"],
  ["/dev", "devto", "profile"],
];

const nextConfig = {
  async redirects() {
    const home = tracked.map(([source, src, medium]) => ({
      source,
      destination: `/?utm_source=${src}&utm_medium=${medium}`,
      permanent: false,
    }));
    // Same short links, but landing on one portfolio: /p/rebuild, /dm/ai-agents, /t/full-stack, /dm/ai-app-audit ...
    const deep = tracked.map(([source, src, medium]) => ({
      source: `${source}/:page(rebuild|ai-agents|full-stack|ai-app-audit)`,
      destination: `/:page?utm_source=${src}&utm_medium=${medium}`,
      permanent: false,
    }));
    // The old address forwards to the real domain, so there is one site and one set of numbers.
    const oldHost = [
      {
        source: "/:path*",
        has: [{ type: "host", value: "my-contra.vercel.app" }],
        destination: "https://www.hassaniqbal.dev/:path*",
        permanent: true,
      },
    ];
    const moved = [{ source: "/ai-agent-developer", destination: "/ai-agents", permanent: true }];
    return [...oldHost, ...deep, ...home, ...moved];
  },
};

export default nextConfig;
