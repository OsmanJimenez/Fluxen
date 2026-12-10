export const GITIGNORE_TEMPLATES: Record<string, string> = {
  node: '# Node\nnode_modules/\ndist/\n.env\n.env.local\nnpm-debug.log*\n',
  angular: '# Angular\n.angular/cache\ndist/\nout-tsc/\n',
  python: '# Python\n__pycache__/\n*.py[cod]\n.venv/\nvenv/\n.pytest_cache/\n',
  go: '# Go\n*.exe\n*.test\n*.out\nvendor/\n',
  rust: '# Rust\ntarget/\n**/*.rs.bk\n',
  ide: '# IDEs & OS\n.vscode/\n.idea/\n.DS_Store\nThumbs.db\n',
};
export function combineGitignores(selected: string[]): string {
  return selected.map((k) => GITIGNORE_TEMPLATES[k]).filter(Boolean).join('\n');
}