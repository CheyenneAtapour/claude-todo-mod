# todo-pane

A Claude Code mod that keeps a to-do list in a pane beside the chat. The pane shows the markdown file `~/.claude/todo.md` and re-reads it every two seconds, so items disappear from the pane as soon as you (or Claude) delete their lines from the file.

- `# Title` lines are shown as the pane's heading, `## Section` lines as section headings, and `- item` lines as bullets.
- The pane opens on its own when the terminal is wide enough; type `/todo` to open it otherwise.
- Drag the pane's edge to resize it.

A handy workflow: ask Claude to write the outstanding items of a task to `~/.claude/todo.md` and to delete each line as it's done.

## Install

At the prompt of a terminal session:

```
/plugin install todo-pane --marketplace CheyenneAtapour/claude-todo-mod
```

From a shell:

```
claude plugin install todo-pane --marketplace CheyenneAtapour/claude-todo-mod
```

Answer `y` to add the marketplace, then pick a scope.

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `CheyenneAtapour/claude-todo-mod`, then Add plugin.
