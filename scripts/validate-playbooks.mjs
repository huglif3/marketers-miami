#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dir = join(root, 'src/content/playbooks');
const required = ['title', 'summary', 'date', 'author', 'handle', 'sourceUrl'];
const dateRe = /^\d{4}-\d{2}-\d{2}$/;
const handleRe = /^@?[A-Za-z0-9_]{1,15}$/;
const sourceRe = /^https:\/\/(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+\/?$/;

function parseFrontmatter(text, file) {
  if (!text.startsWith('---\n')) {
    throw new Error(`${file} is missing YAML frontmatter`);
  }
  const end = text.indexOf('\n---\n', 4);
  if (end < 0) throw new Error(`${file} has unclosed YAML frontmatter`);
  const block = text.slice(4, end);
  const data = {};
  for (const raw of block.split('\n')) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const split = line.indexOf(':');
    if (split < 1) throw new Error(`${file} has an invalid frontmatter line: ${raw}`);
    const key = line.slice(0, split).trim();
    let value = line.slice(split + 1).trim();
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }
    data[key] = value;
  }
  return data;
}

export function normalizeSourceUrl(url) {
  return url.trim().replace(/\/$/, '').replace('https://twitter.com/', 'https://x.com/').toLowerCase();
}

export function validatePlaybooks() {
  const files = readdirSync(dir).filter((name) => name.endsWith('.md'));
  const seen = new Map();
  const errors = [];

  for (const file of files) {
    const data = parseFrontmatter(readFileSync(join(dir, file), 'utf8'), file);
    for (const key of required) {
      if (!data[key]) errors.push(`${file} is missing ${key}`);
    }
    if (data.date && !dateRe.test(data.date)) errors.push(`${file} date must be YYYY-MM-DD`);
    if (data.handle && !handleRe.test(data.handle)) errors.push(`${file} handle must be an X handle`);
    if (data.sourceUrl && !sourceRe.test(data.sourceUrl)) {
      errors.push(`${file} sourceUrl must be the original X post URL`);
    }
    if (data.sourceUrl) {
      const key = normalizeSourceUrl(data.sourceUrl);
      if (seen.has(key)) {
        errors.push(`duplicate sourceUrl ${data.sourceUrl} in ${file} and ${seen.get(key)}`);
      } else {
        seen.set(key, file);
      }
    }
  }

  if (errors.length) {
    const message = `playbook validation failed:\n- ${errors.join('\n- ')}`;
    throw new Error(message);
  }

  return files.length;
}

const isDirect = process.argv[1] && fileURLToPathSafe(process.argv[1]) === fileURLToPathSafe(new URL(import.meta.url).pathname);

function fileURLToPathSafe(path) {
  return path.replace(/\\/g, '/');
}

if (isDirect) {
  try {
    const count = validatePlaybooks();
    console.log(`playbook validation passed (${count} files)`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
