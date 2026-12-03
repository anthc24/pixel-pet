export type Mood =
  | 'idle' | 'sleep' | 'think' | 'read' | 'type' | 'write' | 'ask'
  | 'wave' | 'walk' | 'jump' | 'dance' | 'happy' | 'sad' | 'error'

export type Deco = 'wordmark' | 'estrella' | 'habitat' | 'estado' | 'escribe' | 'ninguno'

export type Gesture = { mood: Mood; id: number }

declare module 'claude-code' {
  interface PluginState {
    'pixel-pet': { base: Mood; gesture: Gesture | null; lastActive: number; deco: Deco; bonsai: number; layout: string }
  }
}
