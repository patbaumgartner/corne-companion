// Type definitions for Corne Companion overlay
// Re-exports from w-corne-visualizer with additions

export interface KeyPosition {
  id: string;
  x: number;
  y: number;
  w?: number;
  h?: number;
  rotation?: number;
  hand: 'left' | 'right';
  label?: string;
}

export interface HoldAction {
  type: 'layer' | 'modifier';
  layer?: number;
  modifier?: string;
}

export interface KeyBinding {
  label: string;
  subLabel?: string;
  char?: string;
  code: string[];
  holdAction?: HoldAction;
  isTransparent?: boolean;
  rawCode: string;
}

export interface Layer {
  id: string;
  name: string;
  bindings: Record<string, KeyBinding>;
}

export interface Layout {
  id: string;
  name: string;
  description: string;
  layers: Layer[];
  baseLayer: number;
  activeLayer?: number;
}

export interface CharLayerMapping {
  char: string;
  layerIndex: number;
  keyId: string;
  layerName: string;
}

// ─────────────────────────────────────────────────────────────────────────────
// UI State
// ─────────────────────────────────────────────────────────────────────────────

export interface OverlayConfig {
  screen: number; // 0-indexed screen index
  position: { x: number; y: number };
  size: { width: number; height: number };
  opacity: number;
  showAllLayers: boolean;
  highlightPressedKeys: boolean;
  clickThrough: boolean;
}

export interface AppState {
  layout: Layout | null;
  currentLayerIndex: number;
  activeKeys: Set<string>;
  osKeyboardLayout: string;
  layoutMismatchWarning: boolean;
  config: OverlayConfig;
  trainerProgress: {
    currentLesson: string;
    score: number;
    keysLearned: Set<string>;
  } | null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Tauri API Events
// ─────────────────────────────────────────────────────────────────────────────

export interface KeypressEvent {
  code: string;
  layerIndex: number;
  keyLabel: string;
}

export interface LayoutChangeEvent {
  layerIndex: number;
  layerName: string;
}
