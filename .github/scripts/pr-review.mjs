/* global process, fetch, console */

const MARKER = '<!-- pr-notes -->';
const MAX_DIFF_CHARS = 60_000;
const SKIP_PATTERNS = [
  /^diff --git a\/.*pnpm-lock\.yaml /,
  /^diff --git a\/.*uv\.lock /,
  /^diff --git a\/.*\.pdf /,
  /^diff --git a\/.*\.woff2? /,
  /^diff --git a\/packages\/shared\/src\/database\.types\.ts /,
];

const SYSTEM_INSTRUCTION = `You are a teammate reviewing a pull request on the Singularity repository (React + Vite + TypeScript PWA, Supabase Postgres/RLS/RPC, Python FastAPI + SymPy).

Write like a real developer leaving a quick, helpful PR comment:
- Natural, concise human tone. No robotic headings ("Summary of Changes", "Strengths", "Weaknesses", "Overall"), no filler praise, no sign-off.
- NEVER mention AI, LLM, bot, automated, model, assistant, or anything implying this comment was generated.
- Focus on things that actually matter: bugs, edge cases, missing validation, security/RLS leaks (answer keys must never reach the client; Elo/XP/coins/passes are RPC-only), hardcoded hex colors instead of CSS tokens, mobile 375px overflow, or unsafe Python parsing.
- Reference exact file names and symbols when pointing something out.
- If the diff is clean and nothing stands out, keep it to 1-2 short natural sentences (for example noting what looks good or one quick thing to double-check). Do not invent nitpicks.`;

function filterDiff(rawDiff) {
  const chunks = rawDiff.split(/(?=^diff --git )/m);
  const kept = chunks.filter((chunk) => !SKIP_PATTERNS.some((re) => re.test(chunk)));
  const joined = kept.join('');
  if (joined.length <= MAX_DIFF_CHARS) return joined;
  return `${joined.slice(0, MAX_DIFF_CHARS)}\n\n[diff truncated for length]`;
}

function extractText(data) {
  if (typeof data?.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }
  const outputs = Array.isArray(data?.outputs) ? data.outputs : [];
  const textParts = outputs
    .filter((item) => item?.type === 'text' && typeof item?.text === 'string')
    .map((item) => item.text);
  if (textParts.length > 0) return textParts.join('\n').trim();

  const steps = Array.isArray(data?.steps) ? data.steps : [];
  for (let i = steps.length - 1; i >= 0; i -= 1) {
    const stepOutputs = Array.isArray(steps[i]?.outputs) ? steps[i].outputs : [];
    const texts = stepOutputs
      .filter((item) => item?.type === 'text' && typeof item?.text === 'string')
      .map((item) => item.text);
    if (texts.length > 0) return texts.join('\n').trim();
  }
  return '';
}

async function githubFetch(url, token, options = {}) {
  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      Accept: 'application/vnd.github+json',
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`GitHub API ${res.status} on ${url}: ${body.slice(0, 300)}`);
  }
  return res;
}

async function main() {
  const token = process.env.GITHUB_TOKEN;
  const apiKey = process.env.GEMINI_API_KEY;
  const repo = process.env.GITHUB_REPOSITORY;
  const prNumber = process.env.PR_NUMBER;
  const model = process.env.GEMINI_MODEL || 'gemini-3.8-flash';

  if (!apiKey) {
    console.log('GEMINI_API_KEY is not set; skipping PR review comment.');
    return;
  }
  if (!token || !repo || !prNumber) {
    throw new Error('Missing required GitHub environment variables.');
  }

  const diffRes = await githubFetch(
    `https://api.github.com/repos/${repo}/pulls/${prNumber}`,
    token,
    { headers: { Accept: 'application/vnd.github.v3.diff' } },
  );
  const diff = filterDiff(await diffRes.text());
  if (!diff.trim()) {
    console.log('No reviewable code changes in diff; skipping.');
    return;
  }

  const prompt = [
    `PR #${prNumber}: ${process.env.PR_TITLE || ''}`,
    process.env.PR_BODY ? `Description:\n${process.env.PR_BODY}` : '',
    `Diff:\n${diff}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  const geminiRes = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      model,
      system_instruction: SYSTEM_INSTRUCTION,
      input: prompt,
    }),
  });

  if (!geminiRes.ok) {
    const errText = await geminiRes.text();
    throw new Error(`Gemini API ${geminiRes.status}: ${errText.slice(0, 300)}`);
  }

  const reviewText = extractText(await geminiRes.json());
  if (!reviewText) {
    console.log('Empty review response; skipping comment.');
    return;
  }

  const body = `${reviewText}\n\n${MARKER}`;
  const commentsUrl = `https://api.github.com/repos/${repo}/issues/${prNumber}/comments`;
  const existingComments = await (await githubFetch(commentsUrl, token)).json();
  const existing = existingComments.find(
    (comment) => typeof comment?.body === 'string' && comment.body.includes(MARKER),
  );

  if (existing) {
    await githubFetch(
      `https://api.github.com/repos/${repo}/issues/comments/${existing.id}`,
      token,
      {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ body }),
      },
    );
    console.log(`Updated PR comment #${existing.id}`);
  } else {
    await githubFetch(commentsUrl, token, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ body }),
    });
    console.log(`Posted new PR comment on #${prNumber}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
