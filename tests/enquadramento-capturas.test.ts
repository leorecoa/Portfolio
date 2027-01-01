import { describe, expect, it } from 'vitest';

const modules = import.meta.glob(
  ['../components/sections/Hero.tsx', '../components/sections/Projects.tsx'],
  { query: '?raw', import: 'default', eager: true },
) as Record<string, string>;

describe('enquadramento das capturas de produto', () => {
  it('hero exibe a captura inteira, sem corte lateral', () => {
    const hero = modules['../components/sections/Hero.tsx'];

    expect(hero).toMatch(/aspect-\[16\/9\] w-full object-contain/);
    expect(hero).not.toMatch(/object-cover/);
  });

  it('cartões de projetos não cortam capturas de produto', () => {
    const projects = modules['../components/sections/Projects.tsx'];

    expect(projects).toMatch(/imageCaption \? 'object-contain'/);
  });
});
