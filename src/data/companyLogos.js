/**
 * Drop company logo JPG/PNG files in src/assets/company-logos/
 *
 * Files are matched by slug in the filename, or by an explicit `file` name below.
 */

import accentureLogo from '../assets/company-logos/download.png';

const logoFiles = import.meta.glob(
  '../assets/company-logos/*.{jpg,jpeg,png,JPG,JPEG,PNG}',
  { eager: true, import: 'default' },
);

const companyLogoConfig = [
  {
    slug: 'reaisol',
    name: 'ReAiSol Technologies Pvt. Ltd.',
    size: 'lg',
    x: '74%',
    y: '2%',
    delay: '0s',
  },
  {
    slug: 'granicus',
    name: 'Granicus',
    size: 'sm',
    x: '80%',
    y: '32%',
    delay: '1.1s',
  },
  {
    slug: 'carrier',
    name: 'Carrier Global',
    size: 'sm',
    x: '0%',
    y: '56%',
    delay: '0.5s',
  },
  {
    slug: 'accenture',
    name: 'Accenture',
    file: 'download.png',
    size: 'md',
    x: '-2%',
    y: '14%',
    delay: '1.7s',
  },
];

function getBasename(path) {
  return path.split(/[/\\]/).pop()?.toLowerCase() ?? '';
}

function findLogoSrc(logo) {
  if (logo.file) {
    const byFile = Object.entries(logoFiles).find(
      ([path]) => getBasename(path) === logo.file.toLowerCase(),
    );
    if (byFile) return byFile[1];
  }

  const bySlug = Object.entries(logoFiles).find(([path]) =>
    path.toLowerCase().includes(logo.slug.toLowerCase()),
  );
  return bySlug?.[1] ?? null;
}

export const companyLogos = companyLogoConfig
  .map((logo) => ({
    ...logo,
    src:
      findLogoSrc(logo) ??
      (logo.slug === 'accenture' ? accentureLogo : null),
  }))
  .filter((logo) => logo.src);
