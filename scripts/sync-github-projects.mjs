import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const OWNER = 'junpuii';
const REQUIRED_TOPIC = 'portfolio';
const EXCLUDED_REPOS = new Set([
  'junpuii.github.io',
  'grand-hotel-booking',
  '9meal9life-store',
  'fb-room-poster',
]);

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.resolve(__dirname, '..', 'assets', 'projects-github.json');
const IMAGE_EXT_RE = /\.(webp|png|jpe?g)$/i;

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'junpuii-portfolio-sync',
  'X-GitHub-Api-Version': '2022-11-28',
};

if (process.env.GITHUB_TOKEN) {
  headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
}

function safeHttpsUrl(raw) {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : '';
  } catch {
    return '';
  }
}

function formatRepoTitle(name) {
  return String(name || '')
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) return null;
  return res.json();
}

async function fetchOptionalManifest(repoName, branch) {
  const rawUrl = `https://raw.githubusercontent.com/${OWNER}/${encodeURIComponent(repoName)}/${encodeURIComponent(branch)}/portfolio.json`;
  try {
    const res = await fetch(rawUrl, { headers: { 'User-Agent': headers['User-Agent'] } });
    if (!res.ok) return null;
    const data = await res.json();
    return data && typeof data === 'object' ? data : null;
  } catch {
    return null;
  }
}

async function fetchFirstScreenshot(repoName, branch) {
  const items = await fetchJson(
    `https://api.github.com/repos/${OWNER}/${encodeURIComponent(repoName)}/contents/docs/screenshots?ref=${encodeURIComponent(branch)}`
  );
  if (!Array.isArray(items)) return '';
  const img = items
    .filter((f) => f && f.type === 'file' && IMAGE_EXT_RE.test(f.name))
    .sort((a, b) => a.name.localeCompare(b.name))[0];
  return img ? safeHttpsUrl(img.download_url) : '';
}

async function main() {
  const repos = await fetchJson(
    `https://api.github.com/users/${OWNER}/repos?per_page=100&sort=updated&type=owner`
  );
  if (!Array.isArray(repos)) {
    throw new Error('Failed to fetch repository list from GitHub API.');
  }

  const matched = repos.filter((r) => {
    if (!r || r.private || r.fork || r.archived || r.disabled) return false;
    if (EXCLUDED_REPOS.has(String(r.name || '').toLowerCase())) return false;
    const topics = Array.isArray(r.topics) ? r.topics.map((t) => String(t).toLowerCase()) : [];
    return topics.includes(REQUIRED_TOPIC);
  });

  const projects = [];
  for (const repo of matched) {
    const branch = repo.default_branch || 'main';
    const manifest = await fetchOptionalManifest(repo.name, branch);
    let image = '';
    if (manifest && typeof manifest.image === 'string') {
      image = safeHttpsUrl(manifest.image);
      if (!image && !manifest.image.startsWith('..')) {
        const cleanRel = manifest.image.replace(/^\/+/, '');
        image = `https://raw.githubusercontent.com/${OWNER}/${encodeURIComponent(repo.name)}/${encodeURIComponent(branch)}/${cleanRel}`;
      }
    }
    if (!image) {
      image = await fetchFirstScreenshot(repo.name, branch);
    }

    const topics = Array.isArray(repo.topics)
      ? repo.topics.filter((t) => String(t).toLowerCase() !== REQUIRED_TOPIC).slice(0, 5)
      : [];
    const stack = Array.isArray(manifest?.stack) && manifest.stack.length
      ? manifest.stack.map((s) => String(s).slice(0, 28)).slice(0, 6)
      : (topics.length ? topics : (repo.language ? [repo.language] : []));

    const fallbackDesc = (repo.description || '').trim();
    projects.push({
      id: repo.name,
      title: (manifest?.title || formatRepoTitle(repo.name)).slice(0, 80),
      kind: {
        vi: (manifest?.kind?.vi || '').slice(0, 60),
        en: (manifest?.kind?.en || '').slice(0, 60),
      },
      summary: {
        vi: (manifest?.summary?.vi || fallbackDesc).slice(0, 220),
        en: (manifest?.summary?.en || fallbackDesc).slice(0, 220),
      },
      service: ['ecommerce', 'booking', 'automation', 'maintenance', 'other'].includes(manifest?.service)
        ? manifest.service
        : 'other',
      stack,
      image,
      repoUrl: safeHttpsUrl(repo.html_url),
      demoUrl: safeHttpsUrl(manifest?.demoUrl || repo.homepage || ''),
      updatedAt: repo.pushed_at || repo.updated_at || '',
    });
  }

  let prevProjectsJson = null;
  try {
    const rawPrev = await readFile(OUT_FILE, 'utf8');
    const parsedPrev = JSON.parse(rawPrev);
    prevProjectsJson = JSON.stringify(parsedPrev.projects || []);
  } catch {
    prevProjectsJson = null;
  }

  const nextProjectsJson = JSON.stringify(projects);
  if (prevProjectsJson === nextProjectsJson) {
    console.log(`No GitHub portfolio project changes (${projects.length} synced).`);
    return;
  }

  const payload = {
    owner: OWNER,
    topic: REQUIRED_TOPIC,
    updatedAt: new Date().toISOString(),
    projects,
  };

  await writeFile(OUT_FILE, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`Updated assets/projects-github.json with ${projects.length} project(s).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
