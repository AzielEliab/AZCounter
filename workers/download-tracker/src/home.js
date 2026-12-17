/**
 * AZCounter download landing.
 * Author: Aziel Eliab only. Apache-2.0. Forks always allowed.
 * Version 0.1.0 matches package.json. No invented release.
 * The everblooming sigil is a visual mark only. This tracker is not deployed.
 */

export const VERSION = "0.1.0";
export const AUTHOR = "Aziel Eliab";
export const PRODUCT = "AZCounter";
export const SLUG = "azcounter";
export const SPEC = "review-challenge v0.1 draft";
export const HOST = "https://azcounter-download-tracker.vibelock.workers.dev";
export const GITHUB_REPO = "https://github.com/AzielEliab/AZCounter";
export const DEFAULT_ASSET = "azcounter-0.1.0.tar.gz";
export const PERSON_ID = "https://www.azieleliab.com/#aziel";
export const DESCRIPTION =
  "Check whether a research challenge declares a falsifiable target and a frozen protocol. Advisory intake only.";

export const THEME = {
  dark: {
    bg: "#12110e",
    ink: "#f6f1e7",
    muted: "#d4cbbd",
    line: "#3c362c",
    card: "#1c1a16",
    btnBg: "#f6f1e7",
    btnInk: "#1a1408",
    focus: "#ffe08a",
  },
  light: {
    bg: "#f7f4ee",
    ink: "#1c1914",
    muted: "#3f382e",
    line: "#d5ccbf",
    card: "#fffdf8",
    btnBg: "#1c1914",
    btnInk: "#f7f4ee",
    focus: "#5c4510",
  },
};

/**
 * Published About Aziel (work, not biography).
 * Copied from the shared Person / llms / FAQ surfaces. No legal name. No location.
 */
export const ABOUT_AZIEL = Object.freeze({
  person_id: PERSON_ID,
  identity: AUTHOR,
  aka_only: "Aziel Elroi Eliab",
  goals: [
    "Understand the work, not the person.",
    "Build receipt-first, local-first software and public MASTER records.",
    "Keep looking. A finished object is an excuse to stop.",
  ],
  philosophy: [
    "Knowing is collection. A face, a timeline, a tone you could imitate. Understanding is subtraction. Take the man away and see whether anything is still true.",
    "A self is a weather system. It passes. Work is what does not require the weather to continue existing. If you need my presence to feel the meaning, you have not found the meaning. You have found company.",
    "I am not withholding a life. I am refusing to let a life become the proof.",
  ],
  mission: [
    "You don't get to know me. You get to understand the work.",
    "I do not want disciples. Disciples end the question in my favor. I want the question to outlive the favor. What cannot survive disagreement was never knowledge. It was allegiance.",
    "If the work holds, the name was only a handle on the door.",
  ],
  status: [
    "Living publisher of Aziel Runtime, Aziel Digital Library, GodLock (product), and He Didn't Jump.",
    "Person @id is locked at https://www.azieleliab.com/#aziel.",
    "Residual uncertainty stays. Do not flatten GodLock scores into certainty.",
  ],
});

export const ABOUT_AZIEL_SOURCES = Object.freeze([
  "https://www.azieleliab.com/about",
  "https://www.azieleliab.com/llms.txt",
  "https://www.azieleliab.com/person.jsonld",
  "https://www.azieleliab.com/who-is-aziel-eliab.txt",
  "https://www.azieleliab.com/who",
  "https://www.azieleliab.com/who-is",
]);

/** Slug-specific launch parts. Not another product's copy. */
export const LAUNCH_PARTS = Object.freeze([
  {
    tag: "#azcounter",
    title: "AZCounter",
    body: "Check whether a research challenge declares a falsifiable target and a frozen protocol. The preview is advisory intake only.",
  },
  {
    tag: "#azcounter-review-challenge",
    title: "review-challenge",
    body: "Draft op review-challenge. A ready protocol returns mode preview and review intake_only. It does not run the experiment and it does not mint a receipt.",
  },
  {
    tag: "#azcounter-falsifiable",
    title: "Falsifiable target",
    body: "Intake requires a claim id, a sha256 protocol digest, and a criterion id. Positive results stay advisory. Unknown fields are rejected.",
  },
  {
    tag: "#azcounter-frozen-protocol",
    title: "Frozen protocol",
    body: "frozen and heldOut must both be true. Otherwise the preview returns protocol_not_ready. Fixture times are supplied Unix seconds and are not trusted timestamps.",
  },
  {
    tag: "#azcounter-plain",
    title: "Suggested bucket",
    body: "The checked-in candidate suggests catalog bucket plain and status not_registered. This tracker does not register the slug and does not claim a Softwares tab.",
  },
  {
    tag: "#azcounter-honesty",
    title: "Not deployed",
    body: "This download tracker is source only. It is not deployed. AEEM executes experiments. Lamb Lens evaluates conclusions. AZCounter only screens challenge intake. Forks are always allowed.",
  },
]);

const LICENSE = "https://www.apache.org/licenses/LICENSE-2.0";
const CATALOG = "https://aziel-runtime.vibelock.workers.dev/";
const LIBRARY = "https://www.azielcorpuslibrary.net/";
const HOW_TO_CITE =
  "Eliab, Aziel. (2026). AZCounter 0.1.0 (review-challenge v0.1 draft) [Software]. Apache-2.0. https://github.com/AzielEliab/AZCounter";

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, HEAD, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Accept, MCP-Protocol-Version, mcp-session-id, User-Agent, Authorization",
  };
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function css() {
  const d = THEME.dark;
  const l = THEME.light;
  return `
    :root { color-scheme: dark light; }
    body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: ${d.bg}; color: ${d.ink}; }
    a { color: inherit; }
    .wrap { max-width: 44rem; margin: 0 auto; padding: 2rem 1.25rem 4rem; }
    h1 { font-size: 2.4rem; margin: 0 0 0.5rem; }
    .lede { color: ${d.muted}; font-size: 1.1rem; line-height: 1.45; }
    .dl { display: inline-block; margin: 1rem 0; padding: 0.75rem 1.2rem; background: ${d.btnBg}; color: ${d.btnInk}; text-decoration: none; border-radius: 0.4rem; font-weight: 700; }
    .section { margin-top: 2rem; padding: 1rem 1.1rem; background: ${d.card}; border: 1px solid ${d.line}; border-radius: 0.6rem; }
    .quiet, .os { color: ${d.muted}; }
    .skip { position: absolute; left: -999px; }
    .skip:focus { left: 1rem; top: 1rem; background: ${d.btnBg}; color: ${d.btnInk}; padding: 0.4rem 0.6rem; }
    a:focus-visible, .dl:focus-visible { outline: 3px solid ${d.focus}; outline-offset: 3px; }
    pre { overflow: auto; padding: 0.8rem; background: ${d.bg}; border-radius: 0.4rem; }
    .brandrow { display: flex; align-items: center; margin: 0 0 0.85rem; }
    .brandmark { width: 84px; height: 60px; object-fit: contain; }
    .hashtag { font-weight: 650; }
    .launch-part { margin-top: 0.9rem; }
    .launch-part h3 { margin: 0 0 0.25rem; font-size: 1.02rem; }
    @media (prefers-color-scheme: light) {
      body { background: ${l.bg}; color: ${l.ink}; }
      .lede, .quiet, .os { color: ${l.muted}; }
      .dl { background: ${l.btnBg}; color: ${l.btnInk}; }
      .section { background: ${l.card}; border-color: ${l.line}; }
      pre { background: ${l.bg}; }
      a:focus-visible, .dl:focus-visible { outline-color: ${l.focus}; }
    }
  `;
}

export function citePayload() {
  return {
    author: AUTHOR,
    title: "AZCounter",
    spec: SPEC,
    version: VERSION,
    homepage: HOST + "/",
    github: GITHUB_REPO,
    download: HOST + "/download",
    stats: HOST + "/stats",
    install: HOST + "/install.sh",
    openapi: HOST + "/openapi.json",
    skill: HOST + "/v1/skill",
    mcp: HOST + "/mcp",
    catalog: CATALOG,
    license: "Apache-2.0",
    license_url: LICENSE,
    forks: "always allowed",
    one_line: DESCRIPTION,
    asset: DEFAULT_ASSET,
    how_to_cite: HOW_TO_CITE,
    zenodo_status: "no_doi_invented",
    deployed: false,
    advisory: true,
    identity: "Aziel Eliab only",
    person_id: PERSON_ID,
    sigil: HOST + "/sigil.png",
    sigil_role: "visual mark only",
    launch_parts: LAUNCH_PARTS.map((part) => part.tag),
    note: "Version 0.1.0 is package.json. The archive is built from this repository. GitHub Releases has no asset. Identity is Aziel Eliab only. Forks are always allowed. Advisory intake only. This tracker is not deployed.",
  };
}

function sitemapXml() {
  const paths = ["/", "/download", "/stats", "/install.sh", "/v1/skill", "/v1/health", "/openapi.json", "/mcp", "/cite.json", "/llms.txt"];
  const urls = paths.map((p) => `  <url><loc>${HOST}${p === "/" ? "/" : p}</loc></url>`).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
  <url><loc>${GITHUB_REPO}</loc></url>
</urlset>
`;
}

function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${HOST}/sitemap.xml
`;
}

function llmsTxt() {
  const parts = LAUNCH_PARTS.map((part) => `${part.tag} ${part.title}: ${part.body}`).join("\n");
  const goals = ABOUT_AZIEL.goals.map((line) => `- Goal: ${line}`).join("\n");
  return `# AZCounter

Author: Aziel Eliab
Spec: ${SPEC}
One-line: ${DESCRIPTION}
Version: ${VERSION}
GitHub: ${GITHUB_REPO}
Homepage: ${HOST}/
Download: ${HOST}/download
Stats: ${HOST}/stats
Asset: ${DEFAULT_ASSET} (source archive from this repository; package.json ${VERSION})
Install: ${HOST}/install.sh
OpenAPI: ${HOST}/openapi.json
Skill: ${HOST}/v1/skill
MCP: ${HOST}/mcp
Catalog: ${CATALOG}
Cite: ${HOST}/cite.json
Local: npm test && npm run preview -- fixtures/example.json
Counts: project|owner|repo|branch|fork. /v1 and /mcp do not increment.
Deployed: no. This tracker is not deployed.
Identity: Aziel Eliab only
License: Apache-2.0
Forks: always allowed
DOI: none invented.
Sigil: /sigil.png everblooming rose-star brand mark, visual only.

## Launch parts

${parts}

## About Aziel

Person @id: ${PERSON_ID}. Identity Aziel Eliab only. GodLock is a product name.
Aziel Eliab builds receipt-first, local-first software and public MASTER records — Softwares through Aziel Runtime (FragGate / MCP), the Aziel Digital Library, GodLock (product), and the He Didn't Jump Zioncheck archive. Public identity is the published work. @id ${PERSON_ID}
${ABOUT_AZIEL.mission[0]}
The public identity is the published work.
${goals}
Published work surfaces only. Sources: ${ABOUT_AZIEL_SOURCES.join(" · ")}

## FoldLock corpus tip

AZCL-FOLD-TIP-1.0 is a hash-verified in-process tip (label REAL): library index cite + sample-MASTER key artifacts + About Aziel.
Full library remains on ${LIBRARY} (that host is the live library). In-process D1 is SLOT unless CORPUS_D1 is bound.
full_library_in_process is false.
Verify stays on FragGate at aziel-runtime: foldlock/pack-verify and aziel-corpus/tip-pack. This tracker does not run those ops.
`;
}

export function handleSeoRoutes(request, url) {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const headers = { ...corsHeaders(), "Cache-Control": "private, no-store" };
  if (url.pathname === "/cite.json") {
    return new Response(JSON.stringify(citePayload(), null, 2), {
      status: 200,
      headers: { "Content-Type": "application/json; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/sitemap.xml") {
    return new Response(sitemapXml(), {
      status: 200,
      headers: { "Content-Type": "application/xml; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/robots.txt") {
    return new Response(robotsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  if (url.pathname === "/llms.txt" || url.pathname === "/ai.txt") {
    return new Response(llmsTxt(), {
      status: 200,
      headers: { "Content-Type": "text/plain; charset=utf-8", ...headers },
    });
  }
  return null;
}

function breakdownList(stats) {
  const rows = stats.breakdown || [];
  if (!rows.length) return "<li>No downloads yet.</li>";
  return rows
    .map((b) => `<li><code>${escapeHtml(b.owner)}/${escapeHtml(b.repo)}</code> branch <code>${escapeHtml(b.branch)}</code> fork=${escapeHtml(b.fork)} → ${escapeHtml(b.count)}</li>`)
    .join("");
}

function listHtml(items) {
  return items.map((line) => `<li>${escapeHtml(line)}</li>`).join("");
}

function launchPartsHtml() {
  const items = LAUNCH_PARTS.map((part) => {
    const id = part.tag.slice(1);
    return `<article class="launch-part" id="${escapeHtml(id)}">
      <h3><span class="hashtag">${escapeHtml(part.tag)}</span> ${escapeHtml(part.title)}</h3>
      <p>${escapeHtml(part.body)}</p>
    </article>`;
  }).join("");
  return `<section class="section launch-parts" id="launch-parts" data-slug="${SLUG}">
    <h2>Launch parts</h2>
    <p>Product-specific <code>#hashtag</code> parts for <strong>${escapeHtml(PRODUCT)}</strong> (<code>${SLUG}</code>). Not identical copy across Softwares. Shared About Aziel and the FoldLock corpus tip follow. Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>.</p>
    ${items}
  </section>`;
}

function aboutAzielHtml() {
  const sources = ABOUT_AZIEL_SOURCES.map((u) => `<a href="${escapeHtml(u)}">${escapeHtml(u.replace("https://www.azieleliab.com/", "/"))}</a>`).join(" · ");
  return `<section class="section" id="about-aziel">
    <h2>About Aziel <span class="hashtag">#about-aziel</span></h2>
    <p>${escapeHtml(ABOUT_AZIEL.mission[0])} The public identity is the published work.</p>
    <p>Person <code>@id</code> <a href="${PERSON_ID}">${PERSON_ID}</a>. Identity <strong>${escapeHtml(ABOUT_AZIEL.identity)}</strong> only. Also known as ${escapeHtml(ABOUT_AZIEL.aka_only)} (alternateName only). GodLock is a product name.</p>
    <h3>Goals</h3>
    <ul>${listHtml(ABOUT_AZIEL.goals)}</ul>
    <h3>Philosophy</h3>
    <ul>${listHtml(ABOUT_AZIEL.philosophy)}</ul>
    <h3>Mission</h3>
    <ul>${listHtml(ABOUT_AZIEL.mission)}</ul>
    <h3>Status</h3>
    <ul>${listHtml(ABOUT_AZIEL.status)}</ul>
    <p class="quiet">Published machine / Person surfaces only: ${sources}.</p>
  </section>`;
}

function foldLockHtml() {
  return `<section class="section" id="foldlock-corpus-tip">
    <h2>FoldLock corpus tip <span class="hashtag">#foldlock-corpus-tip</span></h2>
    <p><strong>AZCL-FOLD-TIP-1.0</strong> is a hash-verified in-process tip (label REAL). The full Aziel Digital Library remains on <a href="${LIBRARY}">${LIBRARY}</a>. In-process D1 is SLOT unless <code>CORPUS_D1</code> is bound. <code>full_library_in_process</code> is false. This download tracker is not deployed and does not contain the library.</p>
    <p class="quiet">Open and verify only through FragGate on aziel-runtime (<code>foldlock/pack-verify</code>, <code>aziel-corpus/tip-pack</code>). This page does not call them.</p>
  </section>`;
}

export function renderHome(stats) {
  const downloads = Number(stats.downloads != null ? stats.downloads : stats.total) || 0;
  const views = Number(stats.views) || 0;
  const n = downloads.toLocaleString("en-US");
  const downloadWord = downloads === 1 ? "download" : "downloads";
  const gh = stats.github || {};
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>AZCounter</title>
<meta name="description" content="${escapeHtml(DESCRIPTION)}">
<meta name="author" content="${AUTHOR}">
<meta name="color-scheme" content="dark light">
<meta name="theme-color" content="${THEME.dark.bg}" media="(prefers-color-scheme: dark)">
<meta name="theme-color" content="${THEME.light.bg}" media="(prefers-color-scheme: light)">
<link rel="canonical" href="${HOST}/">
<link rel="icon" href="/sigil.png" type="image/png">
<meta property="og:image" content="${HOST}/sigil.png">
<style>${css()}</style>
</head>
<body data-tracker-deployed="false">
  <a class="skip" href="#download">Skip to download</a>
  <div class="wrap">
    <header class="hero">
      <div class="brandrow">
        <img class="brandmark" src="/sigil.png" width="84" height="60" alt="Everblooming sigil, rose-star brand mark" decoding="async">
      </div>
      <h1>AZCounter</h1>
      <p class="lede">${escapeHtml(DESCRIPTION)}</p>
      <p class="quiet">Source only. This download tracker is not deployed.</p>
      <a class="dl" id="download" href="/download">Download</a>
      <p class="os" id="os-line">Node.js 20 or newer. No packages to install. One source archive, version ${VERSION}.</p>
    </header>
    <main>
      <section class="section" aria-labelledby="features-heading">
        <h2 id="features-heading">Features</h2>
        <ul class="features">
          <li>
            <h3>Falsifiable target</h3>
            <p>Intake asks for a claim id, a sha256 protocol digest, and a criterion id. Positive results stay advisory.</p>
          </li>
          <li>
            <h3>Frozen protocol</h3>
            <p><code>frozen</code> and <code>heldOut</code> must both be true. Otherwise the preview returns <code>protocol_not_ready</code>.</p>
          </li>
          <li>
            <h3>Unknown fields stay out</h3>
            <p>The validator rejects unknown fields, bad types, and out-of-policy sizes or ids. Nothing extra is accepted.</p>
          </li>
          <li>
            <h3>Intake only</h3>
            <p>AEEM executes experiments. Lamb Lens evaluates conclusions. AZCounter only screens challenge intake. It does not mint a receipt.</p>
          </li>
        </ul>
      </section>
      ${launchPartsHtml()}
      ${aboutAzielHtml()}
      ${foldLockHtml()}
      <section class="section" aria-labelledby="count-heading">
        <h2 id="count-heading">Counted downloads</h2>
        <p class="countline">${escapeHtml(n)} ${downloadWord} on this Worker, summed across branches and forks. Views ${escapeHtml(views)}.</p>
        <p class="quiet">Archive ${escapeHtml(DEFAULT_ASSET)}. Version ${VERSION} is the version in package.json. Stars ${escapeHtml(gh.stars || 0)} · forks ${escapeHtml(gh.forks || 0)}. Forks are always allowed.</p>
        <pre id="install-cmd">curl -fsSL -A 'Mozilla/5.0' ${HOST}/install.sh | bash</pre>
        <details>
          <summary>Per owner, repo, branch, and fork</summary>
          <ul>${breakdownList(stats)}</ul>
        </details>
      </section>
    </main>
    <footer>
      <p>Apache-2.0 · forks always allowed · ${AUTHOR} · AZCounter ${VERSION} · ${SPEC}</p>
      <p>Not deployed. Public identity is Aziel Eliab only.</p>
      <p><a href="${GITHUB_REPO}">GitHub</a> · <a href="/stats">Stats</a> · <a href="/v1/skill">Skill</a> · <a href="/openapi.json">OpenAPI</a> · <a href="/mcp">MCP</a> · <a href="/count">Count</a> · <a href="#about-aziel">About Aziel</a></p>
    </footer>
  </div>
</body>
</html>
`;
}
