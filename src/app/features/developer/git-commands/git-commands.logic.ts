export const GIT_RECIPES = [
  { task: 'Deshacer último commit (mantener cambios en staging)', cmd: 'git reset --soft HEAD~1' },
  { task: 'Modificar mensaje del último commit', cmd: 'git commit --amend -m "nuevo mensaje"' },
  { task: 'Guardar cambios temporales (stash con untracked)', cmd: 'git stash push -u -m "wip"' },
  { task: 'Ver historial gráfico compacto', cmd: 'git log --oneline --graph --decorate -n 20' },
  { task: 'Traer un commit puntual (cherry-pick)', cmd: 'git cherry-pick <hash>' },
  { task: 'Rebase interactivo últimos 3 commits', cmd: 'git rebase -i HEAD~3' },
  { task: 'Recuperar rama o commit borrado (reflog)', cmd: 'git reflog' },
  { task: 'Limpiar ramas locales ya fusionadas', cmd: 'git branch --merged | grep -v "\*" | xargs git branch -d' },
] as const;
export function filterGitRecipes(q: string) {
  const s = q.trim().toLowerCase();
  return s ? GIT_RECIPES.filter((r) => r.task.toLowerCase().includes(s) || r.cmd.toLowerCase().includes(s)) : [...GIT_RECIPES];
}