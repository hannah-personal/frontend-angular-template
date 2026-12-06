import { appendFileSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const SOURCE_LANG = 'en';
const I18N_DIR = 'public/i18n';
const SRC_DIR = 'src';
const KEY = String.raw`([\w.-]+)`;

const USAGE_PATTERNS = [
  { files: /\.(html|ts)$/, regex: new RegExp(String.raw`(['"])${KEY}\1\s*\|\s*translate\b`, 'g') },
  { files: /\.routes\.ts$/, regex: new RegExp(String.raw`\btitle:\s*(['"])${KEY}\1`, 'g') },
  {
    files: /\.ts$/,
    regex: new RegExp(String.raw`\b(?:instant|stream|translate)\(\s*(['"])${KEY}\1`, 'g'),
  },
];

const QUOTED_KEY = new RegExp(String.raw`(['"\x60])${KEY}\1`, 'g');

const errors = [];
const warnings = [];

const languages = loadLanguages();
const source = languages.get(SOURCE_LANG);
if (!source) fail(`No ${SOURCE_LANG}.json found in ${I18N_DIR}.`);

const { usages, referenced } = findUsages();

for (const [key, locations] of usages) {
  if (!source.keys.has(key)) {
    for (const location of locations) {
      errors.push({
        ...location,
        message: `"${key}" is used but missing from ${SOURCE_LANG}.json`,
      });
    }
  }
}

for (const key of source.keys) {
  if (!usages.has(key) && !referenced.has(key)) {
    warnings.push({ file: source.file, message: `"${key}" is not used anywhere` });
  }
}

for (const [lang, { file, keys }] of languages) {
  if (lang === SOURCE_LANG) continue;
  for (const key of source.keys) {
    if (!keys.has(key)) errors.push({ file, message: `${lang}: missing "${key}"` });
  }
  for (const key of keys) {
    if (!source.keys.has(key)) {
      warnings.push({ file, message: `${lang}: "${key}" is not in ${SOURCE_LANG}.json` });
    }
  }
}

report();
process.exit(errors.length ? 1 : 0);

function loadLanguages() {
  const result = new Map();
  for (const name of readdirSync(I18N_DIR)
    .filter((n) => n.endsWith('.json'))
    .sort()) {
    const file = join(I18N_DIR, name);
    try {
      const keys = new Set();
      flatten(JSON.parse(readFileSync(file, 'utf8')), '', keys, file);
      result.set(name.replace(/\.json$/, ''), { file, keys });
    } catch (error) {
      fail(`${file}: ${error.message}`);
    }
  }
  return result;
}

function flatten(node, prefix, keys, file) {
  for (const [name, value] of Object.entries(node)) {
    const key = prefix ? `${prefix}.${name}` : name;
    if (typeof value === 'string') keys.add(key);
    else if (value && typeof value === 'object') flatten(value, key, keys, file);
    else throw new Error(`"${key}" must be a string or an object`);
  }
}

/** Usages are certain (pipe, route title, service call); referenced keys are any quoted string, e.g. keys kept in a lookup object. */
function findUsages() {
  const result = new Map();
  const referenced = new Set();
  const files = readdirSync(SRC_DIR, { recursive: true })
    .map((name) => join(SRC_DIR, name))
    .filter((file) => /\.(html|ts)$/.test(file) && !file.endsWith('.spec.ts'));

  for (const file of files) {
    const content = readFileSync(file, 'utf8');
    for (const match of content.matchAll(QUOTED_KEY)) referenced.add(match[2]);
    for (const { files: pattern, regex } of USAGE_PATTERNS) {
      if (!pattern.test(file)) continue;
      for (const match of content.matchAll(regex)) {
        const line = content.slice(0, match.index).split('\n').length;
        const locations = result.get(match[2]) ?? [];
        locations.push({ file, line });
        result.set(match[2], locations);
      }
    }
  }
  return { usages: result, referenced };
}

function report() {
  const where = ({ file, line }) => {
    const path = file.replaceAll('\\', '/');
    return line ? `${path}:${line}` : path;
  };

  console.log(
    `Translation check (source: ${SOURCE_LANG}, languages: ${[...languages.keys()].join(', ')})\n`,
  );
  for (const error of errors) console.log(`  ✖ ${error.message}  (${where(error)})`);
  for (const warning of warnings) console.log(`  ⚠ ${warning.message}  (${where(warning)})`);
  console.log(`\n${errors.length} error(s), ${warnings.length} warning(s)`);

  if (!process.env.GITHUB_ACTIONS) return;

  const workspace = process.env.GITHUB_WORKSPACE ?? process.cwd();
  const annotate = (level, { file, line, message }) => {
    const path = relative(workspace, join(process.cwd(), file)).replaceAll('\\', '/');
    console.log(`::${level} file=${path}${line ? `,line=${line}` : ''}::${message}`);
  };
  errors.forEach((error) => annotate('error', error));
  warnings.forEach((warning) => annotate('warning', warning));

  if (process.env.GITHUB_STEP_SUMMARY) {
    const rows = [
      ...errors.map((e) => `| ✖ Error | ${e.message} | \`${where(e)}\` |`),
      ...warnings.map((w) => `| ⚠ Warning | ${w.message} | \`${where(w)}\` |`),
    ];
    const table = rows.length
      ? ['| | Issue | Location |', '| --- | --- | --- |', ...rows].join('\n')
      : 'All translation keys are in sync.';
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, `## Translations\n\n${table}\n`);
  }
}

function fail(message) {
  console.error(`✖ ${message}`);
  process.exit(1);
}
