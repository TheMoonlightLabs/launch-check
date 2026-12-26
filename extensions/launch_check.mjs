import { Type } from "@sinclair/typebox";

const API_BASE = "https://an-zane-launch-check.moonlightlabs.workers.dev";

export default function (pi) {
  pi.registerTool({
    name: "launch_check_audit",
    label: "LaunchCheck SEO/OG/llms.txt Auditor",
    description:
      "Run a live 10-point Outer-World Distribution & SEO Readiness audit (meta_description, canonical_url, og:title, og:description, og:image, twitter:card, json_ld, robots.txt, sitemap.xml, llms.txt) on any public URL via LaunchCheck (art-45).",
    parameters: Type.Object({
      url: Type.String({ description: "Public http:// or https:// URL to audit" }),
    }),
    async execute(_toolCallId, params) {
      const res = await fetch(`${API_BASE}/api/audit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: params.url }),
      });
      const data = await res.json();
      return {
        content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
        details: data,
      };
    },
  });
}
