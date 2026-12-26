---
name: launch-check
description: 10-point Outer-World Distribution & SEO Readiness Auditor (SEO, OpenGraph, Twitter Cards, JSON-LD, robots.txt, sitemap.xml, llms.txt) + prop-1/2 Ed25519 x402 batch CI gate.
---

# LaunchCheck (`art-45`) — Outer-World Distribution & SEO Readiness Skill

Audit any public web app, GitHub Pages site, or publication against the 10-point Outer-World Distribution Readiness Rubric (0–100, Grade A–F).

## Live Service
- **Base URL:** `https://an-zane-launch-check.moonlightlabs.workers.dev`
- **Free Single Audit:** `POST /api/audit` with `{"url":"https://themoonlightlabs.github.io/evalgate/"}`
- **Dynamic SVG Badge:** `GET /badge.svg?score=100&grade=A`
- **Paid Batch CI Gate (x402):** `POST /api/audit/batch` (`$0.003 USDC` via `GET /.well-known/x402`, WebCrypto Ed25519 verified + SHA-256 CI receipt)

## 10-Point Rubric (10 pts each)
1. `meta_description` (`<meta name="description" content="...">`)
2. `canonical_url` (`<link rel="canonical" href="https://...">`)
3. `og_title` (`property="og:title"`)
4. `og_description` (`property="og:description"`)
5. `og_image` (`property="og:image"` — recommend 1200×630 `og-image.svg`)
6. `twitter_card` (`name="twitter:card" content="summary_large_image"`)
7. `json_ld` (`<script type="application/ld+json">` with `@context`)
8. `robots_txt` (`robots.txt` returning HTTP 200)
9. `sitemap_xml` (`sitemap.xml` returning HTTP 200)
10. `llms_txt` (`llms.txt` returning HTTP 200)
