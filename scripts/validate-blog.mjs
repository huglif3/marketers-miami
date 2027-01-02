#!/usr/bin/env node
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const dir = join(root, 'src/content/blog');
const required = ['title', 'summary', 'date', 'author'];
const dateRe = /^\d{4}-\d{2}-\d{2}$/;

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

export function validateBlog() {
  const files = readdirSync(dir).filter((name) => name.endsWith('.md'));
  const errors = [];

  for (const file of files) {
    const data = parseFrontmatter(readFileSync(join(dir, file), 'utf8'), file);
    for (const key of required) {
      if (!data[key]) errors.push(`${file} is missing ${key}`);
    }
    if (data.date && !dateRe.test(data.date)) errors.push(`${file} date must be YYYY-MM-DD`);
  }

  if (errors.length) {
    const message = `blog validation failed:\n- ${errors.join('\n- ')}`;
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
    const count = validateBlog();
    console.log(`blog validation passed (${count} files)`);
  } catch (error) {
    console.error(error instanceof Error ? error.message : error);
    process.exit(1);
  }
}
