export type TodoText = string

declare module 'claude-code' {
  interface PluginState {
    'todo-pane': { text: Shaped<string> }
  }
}
