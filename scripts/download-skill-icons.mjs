import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '../src/assets/skill-icons');
const skillIconsBase =
  'https://raw.githubusercontent.com/tandpfun/skill-icons/main/icons';
const deviconBase =
  'https://raw.githubusercontent.com/devicons/devicon/master/icons';

/** slug -> { url, filename } */
const icons = {
  java: { url: `${skillIconsBase}/Java-Dark.svg`, file: 'java.png' },
  csharp: { url: `${skillIconsBase}/CS.svg`, file: 'csharp.png' },
  python: { url: `${skillIconsBase}/Python-Dark.svg`, file: 'python.png' },
  sql: { url: `${skillIconsBase}/PostgreSQL-Dark.svg`, file: 'sql.png' },
  javascript: {
    url: `${skillIconsBase}/JavaScript.svg`,
    file: 'javascript.png',
  },
  dotnet: { url: `${skillIconsBase}/DotNet.svg`, file: 'dotnet.png' },
  aspnetcore: { url: `${skillIconsBase}/DotNet.svg`, file: 'aspnetcore.png' },
  selenium: { url: `${skillIconsBase}/Selenium.svg`, file: 'selenium.png' },
  playwright: {
    url: `${deviconBase}/playwright/playwright-original.svg`,
    file: 'playwright.png',
  },
  streamlit: {
    url: `${deviconBase}/streamlit/streamlit-original.svg`,
    file: 'streamlit.png',
  },
  appium: {
    url: `${deviconBase}/android/android-plain.svg`,
    file: 'appium.png',
  },
  postman: { url: `${skillIconsBase}/Postman.svg`, file: 'postman.png' },
  langchain: {
    url: `${deviconBase}/python/python-original.svg`,
    file: 'langchain.png',
  },
  nltk: { url: `${skillIconsBase}/Python-Dark.svg`, file: 'nltk.png' },
  'generative-ai': {
    url: `${skillIconsBase}/TensorFlow-Dark.svg`,
    file: 'generative-ai.png',
  },
  llms: { url: `${skillIconsBase}/PyTorch-Dark.svg`, file: 'llms.png' },
  rag: {
    url: `${skillIconsBase}/Elasticsearch-Dark.svg`,
    file: 'rag.png',
  },
  'prompt-engineering': {
    url: `${skillIconsBase}/ScikitLearn-Dark.svg`,
    file: 'prompt-engineering.png',
  },
  'ai-agents': {
    url: `${skillIconsBase}/TensorFlow-Dark.svg`,
    file: 'ai-agents.png',
  },
  nlp: {
    url: `${skillIconsBase}/ScikitLearn-Dark.svg`,
    file: 'nlp.png',
  },
  'sentiment-analysis': {
    url: `${skillIconsBase}/ScikitLearn-Dark.svg`,
    file: 'sentiment-analysis.png',
  },
  'fine-tuning': {
    url: `${skillIconsBase}/PyTorch-Dark.svg`,
    file: 'fine-tuning.png',
  },
  'vector-databases': {
    url: `${skillIconsBase}/Redis-Dark.svg`,
    file: 'vector-databases.png',
  },
  azure: { url: `${skillIconsBase}/Azure-Dark.svg`, file: 'azure.png' },
  aws: { url: `${skillIconsBase}/AWS-Dark.svg`, file: 'aws.png' },
  docker: { url: `${skillIconsBase}/Docker.svg`, file: 'docker.png' },
  git: { url: `${skillIconsBase}/Git.svg`, file: 'git.png' },
  github: { url: `${skillIconsBase}/Github-Dark.svg`, file: 'github.png' },
  cicd: {
    url: `${skillIconsBase}/GithubActions-Dark.svg`,
    file: 'cicd.png',
  },
  'sql-server': {
    url: `${deviconBase}/microsoftsqlserver/microsoftsqlserver-plain.svg`,
    file: 'sql-server.png',
  },
  postgresql: {
    url: `${skillIconsBase}/PostgreSQL-Dark.svg`,
    file: 'postgresql.png',
  },
  mysql: { url: `${skillIconsBase}/MySQL-Dark.svg`, file: 'mysql.png' },
  mongodb: { url: `${skillIconsBase}/MongoDB.svg`, file: 'mongodb.png' },
};

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed ${url}: ${res.status}`);
  }
  return Buffer.from(await res.arrayBuffer());
}

await fs.mkdir(outDir, { recursive: true });

for (const [slug, { url, file }] of Object.entries(icons)) {
  try {
    const svg = await download(url);
    const pngPath = path.join(outDir, file);
    await sharp(svg, { density: 300 })
      .resize(64, 64, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toFile(pngPath);
    console.log(`OK ${slug} -> ${file}`);
  } catch (err) {
    console.error(`FAIL ${slug}: ${err.message}`);
  }
}
