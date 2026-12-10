export function parseGithubUrl(raw: string) {
  try {
    const u = new URL(raw.trim());
    if (!u.hostname.endsWith('github.com')) throw new Error('No es una URL de github.com');
    const segs = u.pathname.replace(/^\/|\/$/g, '').split('/');
    if (segs.length < 2) throw new Error('Se requiere al menos owner/repo');
    const [owner, repoRaw, kind, branch, ...rest] = segs;
    const repo = repoRaw.replace(/\.git$/, '');
    const filePath = rest.join('/');
    return {
      owner, repo, branch: branch || 'main', filePath,
      cloneHttps: `https://github.com/${owner}/${repo}.git`,
      cloneSsh: `git@github.com:${owner}/${repo}.git`,
      zipUrl: `https://github.com/${owner}/${repo}/archive/refs/heads/${branch || 'main'}.zip`,
      rawUrl: kind === 'blob' && filePath ? `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${filePath}` : '',
      error: null as string | null,
    };
  } catch (e) {
    return { owner: '', repo: '', branch: '', filePath: '', cloneHttps: '', cloneSsh: '', zipUrl: '', rawUrl: '', error: e instanceof Error ? e.message : 'URL inválida' };
  }
}