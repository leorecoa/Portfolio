import { describe, expect, it } from 'vitest';

const modules = import.meta.glob(
  ['../vercel.json', '../.gitignore', '../.github/workflows/ci.yml'],
  { query: '?raw', import: 'default', eager: true },
) as Record<string, string>;

const vercel = JSON.parse(modules['../vercel.json']);
const headers = Object.fromEntries(
  vercel.headers[0].headers.map((h: { key: string; value: string }) => [h.key, h.value]),
);
const gitignore = modules['../.gitignore'];
const workflow = modules['../.github/workflows/ci.yml'];

describe('endurecimento de segurança', () => {
  it('define política de conteúdo sem liberar script de terceiros', () => {
    const csp = headers['Content-Security-Policy'];
    expect(csp).toContain("default-src 'self'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("frame-ancestors 'none'");
    expect(csp).toContain("object-src 'none'");
    expect(csp).toContain('https://fonts.googleapis.com');
    expect(csp).toContain('https://fonts.gstatic.com');
    expect(csp).toContain('https://api.github.com');
  });

  it('define cabeçalhos de proteção do navegador', () => {
    expect(headers['X-Content-Type-Options']).toBe('nosniff');
    expect(headers['X-Frame-Options']).toBe('DENY');
    expect(headers['Referrer-Policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['Permissions-Policy']).toContain('camera=()');
  });

  it('mantém arquivos de ambiente fora do repositório', () => {
    expect(gitignore).toMatch(/^\.env$/m);
    expect(gitignore).toMatch(/^\.env\.\*$/m);
  });

  it('limita a integração contínua a leitura com ações fixadas', () => {
    expect(workflow).toContain('permissions:\n  contents: read');
    expect(workflow).toMatch(/actions\/checkout@[0-9a-f]{40}/);
    expect(workflow).toMatch(/actions\/setup-node@[0-9a-f]{40}/);
  });
});
