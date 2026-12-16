import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const PANE = 'claude-todo'
const text = atom({ plugin: 'todo-pane', key: 'text' } as const, '', { shape: 'text-1' })

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({ name: 'todo', description: 'Show the to-do pane (~/.claude/todo.md)' })
    const file = `${(await $.env.get('HOME')) ?? ''}/.claude/todo.md`
    const load = async () => {
      const t = await $.fs.read(file).catch(() => `(create ${file} to fill this pane)`)
      const s = typeof t === 'string' ? t : ''
      if (s !== (await read($, text))) await update($, text, () => s)
    }
    await load()
    $.clock.every(2000, () => void load())
    void $.ui.open({ id: PANE, title: 'To-do', backgroundColor: '#1e1e2e' })
    return next(e)
  })

  on('command.run', { command: 'todo' }, async $ => {
    await $.ui.open({ id: PANE, title: 'To-do', backgroundColor: '#1e1e2e' })
    return { text: 'To-do pane opened.' }
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Text } = $.ui.resolve(e)
    const lines = (await read($, text)).replace(/\s+$/, '').split('\n')
    const items = lines.filter(l => /^\s*[-*]\s/.test(l)).length
    return (
      <Box flexDirection="column" backgroundColor="#1e1e2e" paddingX={1} flexGrow={1} minHeight={e.viewport?.rows}>
        {lines.map((l, i) => (
          <Box key={String(i)} flexShrink={0} minHeight={1}>
            {l.trim() === '' ? <Text> </Text>
            : l.startsWith('# ') ? <Text bold color="#f5f5f5">{l.slice(2)}</Text>
            : l.startsWith('## ') ? <Text bold color="#89dceb">{l.slice(3)}</Text>
            : <Text wrap="wrap" color="#e6e6e6">{l.replace(/^\s*[-*]\s/, '• ')}</Text>}
          </Box>
        ))}
        <Box flexShrink={0}><Text color="#a6adc8">{items} open</Text></Box>
      </Box>
    )
  })
}
