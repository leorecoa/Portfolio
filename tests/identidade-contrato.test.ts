import { describe, expect, it } from 'vitest';

const modules = import.meta.glob(
  [
    '../App.tsx',
    '../components/sections/*.tsx',
    '../components/layout/*.tsx',
    '../components/ui/*.tsx',
    '../lib/*.{ts,tsx}',
    '../index.html',
    '../globals.css',
    '../README.md',
    '../public/manifest.json',
    '../public/privacy.html',
    '../public/icons/*.svg',
    '../metadata.json',
  ],
  { query: '?raw', import: 'default', eager: true },
) as Record<string, string>;

describe('contrato de identidade e posicionamento', () => {
  it('não volta posicionamento, nome antigo nem visual genérico', () => {
    const content = Object.values(modules).join('\n');

    expect(content).not.toMatch(/Full Stack/i);
    expect(content).not.toMatch(/RagResover/i);
    expect(content).not.toMatch(/Job e Comissões/);
    expect(content).not.toMatch(/cyan|purple-|glass|ParticleBackground|#030303|#22d3ee/i);
    expect(content).toMatch(/favicon-editorial\.svg/);
    expect(content).toMatch(/og-portfolio-editorial\.png/);
    expect(content).not.toMatch(/og:image" content="https:\/\/raw\.githubusercontent/);
    expect(content).toMatch(/Desenvolvedor de produtos com IA/);
    expect(content).toMatch(/Job & Comissões/);
    expect(content).toMatch(/LeiaNota/);
  });
});
