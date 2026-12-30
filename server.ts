import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import {
  buildImportedComponentId,
  parseGitHubRepoUrl,
  sanitizeImportedComponent,
  type ImportedComponentRecord,
  type RepoImportApiResponse,
} from './showcase/web/src/repoImporter/repoImporterModel';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SHOWCASE_ROOT = path.resolve(__dirname, 'showcase/web');
const SHOWCASE_DIST = path.resolve(SHOWCASE_ROOT, 'dist');
const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const GITHUB_API_ORIGIN = 'https://api.github.com';
const GITHUB_RAW_ORIGIN = 'https://raw.githubusercontent.com';
const MAX_ANALYZED_FILES = 12;
const MAX_FILE_BYTES = 45_000;
const MAX_EXCERPT_CHARS = 4_500;
const MAX_TOTAL_EXCERPT_CHARS = 38_000;
const REQUEST_TIMEOUT_MS = 10_000;

interface GitHubRepoInfo {
  full_name?: string;
  description?: string | null;
  default_branch?: string;
  stargazers_count?: number;
  license?: { spdx_id?: string | null; name?: string | null } | null;
  private?: boolean;
}

interface GitHubTreeEntry {
  path?: string;
  type?: string;
  size?: number;
}

interface GitHubTreeResponse {
  sha?: string;
  tree?: GitHubTreeEntry[];
}

interface FetchedRepoFile {
  path: string;
  excerpt: string;
  fileUrl: string;
}

const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const windowMs = 60_000;
  const maxRequests = 12;
  const existing = rateBuckets.get(clientKey);
  if (!existing || now > existing.resetAt) {
    rateBuckets.set(clientKey, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= maxRequests) return false;
  existing.count += 1;
  return true;
}

function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'kayan-ui-repo-importer',
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchWithTimeout(
  url: string,
  expectedOrigin: string,
  headers: Record<string, string>,
): Promise<globalThis.Response> {
  const parsed = new URL(url);
  if (parsed.origin !== expectedOrigin) {
    throw new Error('Blocked unexpected upstream origin.');
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch(parsed.toString(), {
      headers,
      redirect: 'error',
      signal: controller.signal,
    });
    return response;
  } finally {
    clearTimeout(timer);
  }
}

function encodeRepoPath(repoPath: string): string {
  return repoPath
    .split('/')
    .map((segment) => encodeURIComponent(segment))
    .join('/');
}

const IGNORED_PATH_SEGMENTS =
  /(^|\/)(node_modules|dist|build|out|\.next|\.nuxt|\.git|coverage|__tests__|__mocks__|fixtures|e2e|cypress|playwright|storybook-static|docs\/assets)(\/|$)/i;
const IGNORED_FILE_PATTERNS =
  /(\.d\.ts$|\.(test|spec|stories|story)\.[a-z]+$|^(vite|next|tailwind|postcss|eslint|jest|vitest|rollup|tsup|webpack|babel|prettier)\.config\.|^index\.[a-z]+$)/i;
const ALLOWED_EXTENSIONS = /\.(tsx|jsx|vue|svelte)$/i;
const FALLBACK_EXTENSIONS = /\.(ts|js)$/i;

function scoreComponentCandidate(filePath: string): number {
  const baseName = filePath.split('/').pop() ?? filePath;
  let score = 0;

  if (ALLOWED_EXTENSIONS.test(baseName)) score += 30;
  else if (FALLBACK_EXTENSIONS.test(baseName)) score += 10;

  if (/^[A-Z][A-Za-z0-9_-]*\.(tsx|jsx|vue|svelte)$/.test(baseName)) score += 20;
  if (/(^|\/)(components|registry|primitives|ui|motion-primitives|blocks)(\/|$)/i.test(filePath)) {
    score += 25;
  }
  if (/(^|\/)(packages|src)(\/|$)/i.test(filePath)) score += 10;
  if (/(button|card|dialog|modal|tabs|menu|switch|slider|badge|avatar|input|tooltip|popover|toast|morph|spotlight|carousel|nav|header|hero|pricing|chart)/i.test(baseName)) {
    score += 12;
  }
  if (filePath.split('/').length <= 5) score += 6;
  return score;
}

function selectComponentFiles(tree: GitHubTreeEntry[]): GitHubTreeEntry[] {
  const valid = tree.filter((entry) => {
    if (entry.type !== 'blob' || typeof entry.path !== 'string') return false;
    const p = entry.path;
    if (p.length === 0 || p.length > 240 || p.includes('..')) return false;
    if (IGNORED_PATH_SEGMENTS.test(p)) return false;
    const baseName = p.split('/').pop() ?? '';
    if (IGNORED_FILE_PATTERNS.test(baseName)) return false;
    if (typeof entry.size === 'number' && (entry.size < 80 || entry.size > MAX_FILE_BYTES)) {
      return false;
    }
    return ALLOWED_EXTENSIONS.test(baseName) || (FALLBACK_EXTENSIONS.test(baseName) && /(components|ui|registry|primitives)/i.test(p));
  });

  const uiFirst = valid.filter((e) => ALLOWED_EXTENSIONS.test(e.path ?? ''));
  const pool = uiFirst.length >= 2 ? uiFirst : valid;

  return pool
    .sort((a, b) => scoreComponentCandidate(b.path ?? '') - scoreComponentCandidate(a.path ?? ''))
    .slice(0, MAX_ANALYZED_FILES);
}

const IMPORT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    components: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          titleAr: { type: 'string' },
          descriptionAr: { type: 'string' },
          kind: { type: 'string', enum: ['component', 'effect', 'pattern'] },
          category: {
            type: 'string',
            enum: [
              'primitives',
              'forms',
              'feedback',
              'navigation',
              'overlay',
              'data-display',
              'layout',
              'motion',
              'effects',
              'media-assets',
              'patterns',
            ],
          },
          section: {
            type: 'string',
            enum: [
              'components',
              'tabs-cards',
              'states-loading',
              'icons',
              'fonts',
              'motion',
              'shapes-effects',
              'three-d',
              'agents',
              'sections-templates',
              'design-systems',
            ],
          },
          filePath: { type: 'string' },
          dependencies: { type: 'array', items: { type: 'string' } },
          props: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                type: { type: 'string' },
                defaultValue: { type: 'string' },
                descriptionAr: { type: 'string' },
              },
              required: ['name', 'type', 'descriptionAr'],
            },
          },
          codeSnippet: { type: 'string' },
          synonymsAr: { type: 'array', items: { type: 'string' } },
        },
        required: [
          'name',
          'titleAr',
          'descriptionAr',
          'kind',
          'category',
          'section',
          'filePath',
          'codeSnippet',
        ],
      },
    },
  },
  required: ['components'],
};

async function handleRepoImport(req: Request, res: Response): Promise<void> {
  const clientIp = req.ip || 'unknown';
  if (!checkRateLimit(clientIp)) {
    res.status(429).json({
      error: 'تم تجاوز الحد المؤقت لطلبات الاستيراد. انتظر دقيقة ثم حاول مجددًا.',
    });
    return;
  }

  const rawUrl = typeof req.body?.repoUrl === 'string' ? req.body.repoUrl : '';
  const parsedRepo = parseGitHubRepoUrl(rawUrl);
  if (!parsedRepo) {
    res.status(400).json({
      error:
        'الرابط غير صالح. يرجى إدخال رابط مستودع GitHub عام يبدأ بـ https://github.com/owner/repo',
    });
    return;
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      error:
        'مفتاح GEMINI_API_KEY غير مُعدّ على الخادم حاليًا. أضف المفتاح في متغيرات البيئة لتشغيل وكيل تحليل واستيراد المستودعات.',
    });
    return;
  }

  const { owner, repo, fullName, canonicalUrl } = parsedRepo;
  const ghHeaders = buildGitHubHeaders();

  try {
    const repoResp = await fetchWithTimeout(
      `${GITHUB_API_ORIGIN}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
      GITHUB_API_ORIGIN,
      ghHeaders,
    );

    if (repoResp.status === 404) {
      res.status(404).json({
        error: `المستودع ${fullName} غير موجود أو خاص (يجب أن يكون مستودع GitHub عامًا).`,
      });
      return;
    }
    if (repoResp.status === 403 || repoResp.status === 429) {
      res.status(429).json({
        error:
          'تم بلوغ حد طلبات GitHub API المؤقت. أضف GITHUB_TOKEN على الخادم أو أعد المحاولة لاحقًا.',
      });
      return;
    }
    if (!repoResp.ok) {
      res.status(502).json({
        error: `تعذّر الوصول إلى بيانات المستودع من GitHub (رمز ${repoResp.status}).`,
      });
      return;
    }

    const repoInfo = (await repoResp.json()) as GitHubRepoInfo;
    if (repoInfo.private) {
      res.status(403).json({
        error: 'المستودع خاص ولا يمكن قراءته عبر الوكيل. يرجى استخدام رابط مستودع عام.',
      });
      return;
    }

    const defaultBranch = repoInfo.default_branch?.trim() || 'main';
    const license =
      repoInfo.license?.spdx_id && repoInfo.license.spdx_id !== 'NOASSERTION'
        ? repoInfo.license.spdx_id
        : repoInfo.license?.name || 'غير محدد';

    const treeResp = await fetchWithTimeout(
      `${GITHUB_API_ORIGIN}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/git/trees/${encodeURIComponent(defaultBranch)}?recursive=1`,
      GITHUB_API_ORIGIN,
      ghHeaders,
    );

    if (!treeResp.ok) {
      res.status(502).json({
        error: `تعذّر قراءة شجرة ملفات المستودع (رمز ${treeResp.status}).`,
      });
      return;
    }

    const treeData = (await treeResp.json()) as GitHubTreeResponse;
    const commitSha = treeData.sha?.trim() || defaultBranch;
    const selectedEntries = selectComponentFiles(treeData.tree ?? []);

    if (selectedEntries.length === 0) {
      res.status(422).json({
        error:
          'لم يُعثر على ملفات مكوّنات واجهة (TSX / JSX / Vue / Svelte) داخل هذا المستودع.',
      });
      return;
    }

    const fetchedFiles: FetchedRepoFile[] = [];
    let totalChars = 0;

    for (const entry of selectedEntries) {
      if (!entry.path || totalChars >= MAX_TOTAL_EXCERPT_CHARS) break;
      const encodedPath = encodeRepoPath(entry.path);
      const rawUrlToFetch = `${GITHUB_RAW_ORIGIN}/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/${encodeURIComponent(commitSha)}/${encodedPath}`;
      try {
        const fileResp = await fetchWithTimeout(rawUrlToFetch, GITHUB_RAW_ORIGIN, {
          'User-Agent': 'kayan-ui-repo-importer',
        });
        if (!fileResp.ok) continue;
        const text = await fileResp.text();
        const remaining = MAX_TOTAL_EXCERPT_CHARS - totalChars;
        const excerpt = text.slice(0, Math.min(MAX_EXCERPT_CHARS, remaining));
        totalChars += excerpt.length;
        fetchedFiles.push({
          path: entry.path,
          excerpt,
          fileUrl: `${canonicalUrl}/blob/${encodeURIComponent(commitSha)}/${encodedPath}`,
        });
      } catch {
        // Skip unreachable individual files without failing the whole import
      }
    }

    if (fetchedFiles.length === 0) {
      res.status(502).json({
        error: 'تعذّر قراءة محتوى ملفات المكوّنات من GitHub.',
      });
      return;
    }

    const fetchedByPath = new Map<string, FetchedRepoFile>(
      fetchedFiles.map((f) => [f.path, f]),
    );

    const filesPrompt = fetchedFiles
      .map(
        (file, idx) =>
          `### File ${idx + 1}: ${file.path}\n\`\`\`\n${file.excerpt}\n\`\`\``,
      )
      .join('\n\n');

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: { 'User-Agent': 'aistudio-build' },
      },
    });

    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      store: false,
      system_instruction:
        'You are a careful frontend component catalog extractor for Kayan UI (an Arabic RTL React component showcase). Analyze ONLY the provided GitHub repository source files. Never invent files, components, props, or APIs that do not appear in the files. Return strict JSON matching the schema with accurate Arabic titles, clear Arabic descriptions, Arabic prop descriptions, appropriate gallery section assignments, real external dependencies referenced in imports, and concise usage snippets grounded strictly in the provided code. Each component.filePath must match one of the provided File paths verbatim.',
      input: [
        `Repository: ${fullName}`,
        `Description: ${repoInfo.description ?? 'None'}`,
        `License: ${license}`,
        `Default Branch: ${defaultBranch}`,
        `Commit SHA: ${commitSha}`,
        '',
        'Extract up to 10 distinct, reusable UI components/effects/patterns from the real source files below:',
        '',
        filesPrompt,
      ].join('\n'),
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: IMPORT_RESPONSE_SCHEMA,
      },
    });

    const outputText = interaction.output_text;
    if (!outputText) {
      res.status(502).json({
        error: 'لم يُرجع وكيل الذكاء الاصطناعي بيانات قابلة للقراءة. حاول مجددًا.',
      });
      return;
    }

    let parsedOutput: { components?: unknown[] };
    try {
      parsedOutput = JSON.parse(outputText) as { components?: unknown[] };
    } catch {
      res.status(502).json({
        error: 'تعذّر تحليل مخرجات وكيل الذكاء الاصطناعي (تنسيق JSON غير مكتمل).',
      });
      return;
    }

    const rawList = Array.isArray(parsedOutput.components)
      ? parsedOutput.components
      : [];
    const seenIds = new Set<string>();
    const components: ImportedComponentRecord[] = [];
    const nowIso = new Date().toISOString();

    for (const candidate of rawList) {
      if (!candidate || typeof candidate !== 'object') continue;
      const obj = candidate as Record<string, unknown>;
      const filePath = typeof obj.filePath === 'string' ? obj.filePath.trim() : '';
      const verifiedFile = fetchedByPath.get(filePath);
      if (!verifiedFile) continue; // Reject hallucinated paths

      const name = typeof obj.name === 'string' ? obj.name.trim() : '';
      const id = buildImportedComponentId(fullName, name || filePath);
      if (seenIds.has(id)) continue;

      const clean = sanitizeImportedComponent({
        ...obj,
        id,
        filePath: verifiedFile.path,
        fileUrl: verifiedFile.fileUrl,
        repoFullName: fullName,
        repoUrl: canonicalUrl,
        commitSha,
        license,
        importedAt: nowIso,
      });

      if (clean) {
        seenIds.add(clean.id);
        components.push(clean);
      }
    }

    if (components.length === 0) {
      res.status(422).json({
        error:
          'لم يستخرج الوكيل أي مكوّنات واجهة قابلة للاستخدام من ملفات هذا المستودع.',
      });
      return;
    }

    const payload: RepoImportApiResponse = {
      repo: {
        fullName,
        url: canonicalUrl,
        description: repoInfo.description ?? '',
        defaultBranch,
        commitSha,
        license,
        analyzedFiles: fetchedFiles.length,
        stars: repoInfo.stargazers_count ?? 0,
      },
      components,
    };

    res.status(200).json(payload);
  } catch (error) {
    const errMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('[repo-import] failed:', errMessage);
    if (error instanceof Error && error.name === 'AbortError') {
      res.status(504).json({
        error: 'انتهت مهلة الاتصال بمستودع GitHub. يرجى المحاولة مجددًا.',
      });
      return;
    }
    res.status(502).json({
      error: `حدث خطأ أثناء تحليل المستودع: ${errMessage}`,
    });
  }
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true });
  });

  app.post('/api/repo-import', (req, res) => {
    void handleRepoImport(req, res);
  });

  if (!IS_PROD) {
    const workspaceRequire = createRequire(path.resolve(SHOWCASE_ROOT, 'package.json'));
    const viteEntryPath = workspaceRequire.resolve('vite');
    const viteModule = (await import(pathToFileURL(viteEntryPath).href)) as {
      createServer: (config: Record<string, unknown>) => Promise<{
        middlewares: express.RequestHandler;
      }>;
    };
    const vite = await viteModule.createServer({
      root: SHOWCASE_ROOT,
      configFile: path.resolve(SHOWCASE_ROOT, 'vite.config.ts'),
      server: {
        middlewareMode: true,
        allowedHosts: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'spa',
    });
    const reactBitsRoot = path.resolve(SHOWCASE_ROOT, '../react-bits');
    if (fs.existsSync(path.join(reactBitsRoot, 'node_modules/vite'))) {
      const reactBitsRequire = createRequire(path.join(reactBitsRoot, 'package.json'));
      const reactBitsViteModule = await import(pathToFileURL(reactBitsRequire.resolve('vite')).href);
      const reactBitsVite = await reactBitsViteModule.createServer({
        root: reactBitsRoot,
        configFile: path.join(reactBitsRoot, 'vite.config.js'),
        server: { middlewareMode: true, allowedHosts: true, hmr: false },
        appType: 'spa',
      });
      app.use((req, res, next) => {
        if (req.path.startsWith('/react-bits/')) return reactBitsVite.middlewares(req, res, next);
        return next();
      });
    }
    app.use(vite.middlewares);
  } else {
    if (fs.existsSync(SHOWCASE_DIST)) {
      app.use(express.static(SHOWCASE_DIST));
      app.use((req, res) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ error: 'API route not found.' });
          return;
        }
        res.sendFile(path.resolve(SHOWCASE_DIST, 'index.html'));
      });
    } else {
      app.use((_req, res) => {
        res.status(500).send('Build output not found. Run npm run build first.');
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Kayan UI server listening on http://localhost:${PORT} (${IS_PROD ? 'production' : 'development'})`);
  });
}

void startServer();
