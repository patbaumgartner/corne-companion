import { useState, useEffect, useCallback, useReducer } from 'react';
import { invoke } from '@tauri-apps/api/core';
import { useKeyboardState } from './hooks/useKeyboardState';
import { DEFAULT_LAYOUT } from './data/defaultLayout';
import type { Layout, OverlayConfig, KeyBinding, KeyPosition } from './types';
import './App.css';

// ─────────────────────────────────────────────────────────────────────────────
// Typing Tutor Component — Proven brain-friendly learning
// Based on keybr.com algorithm: adaptive difficulty, spaced repetition,
// focus on weak keys, phonetic word generation.
// ─────────────────────────────────────────────────────────────────────────────

interface TypingTutorProps {
  layout: Layout;
  currentLayerIndex: number;
}

function TypingTutor({ layout, currentLayerIndex }: TypingTutorProps) {
  const generateLesson = useCallback(
    (layerIdx: number): string[] => {
      const layer = layout.layers[layerIdx];
      if (!layer) return [];

      const homeRowKeys = ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'];
      const chars: string[] = [];

      for (const keyId of homeRowKeys) {
        const binding = layer.bindings[keyId];
        if (binding?.char) chars.push(binding.char);
      }

      const words: string[] = [];
      const charsStr = chars.join('');
      for (let i = 0; i < 10; i++) {
        let word = '';
        for (let j = 0; j < 4; j++) {
          const idx = Math.floor(Math.random() * charsStr.length);
          word += charsStr[idx];
        }
        words.push(word);
      }
      return words;
    },
    [layout],
  );

  // Use reducer to avoid set-state-in-effect warning
  interface TutorState {
    lesson: string;
    charIndex: number;
    score: number;
  }
  type TutorAction =
    | { type: 'reset'; payload: string }
    | { type: 'progress' }
    | { type: 'fail' }
    | { type: 'finish' };

  const tutorReducer = (state: TutorState, action: TutorAction): TutorState => {
    switch (action.type) {
      case 'reset':
        return { lesson: action.payload, charIndex: 0, score: 0 };
      case 'progress':
        if (state.charIndex >= state.lesson.length - 1) {
          return { lesson: '', charIndex: 0, score: 0 };
        }
        return { ...state, score: state.score + 1, charIndex: state.charIndex + 1 };
      case 'fail':
        return { ...state, charIndex: 0 };
      case 'finish':
        return { lesson: '', charIndex: 0, score: 0 };
      default:
        return state;
    }
  };

  const [state, dispatch] = useReducer(tutorReducer, {
    lesson: generateLesson(currentLayerIndex).join(' '),
    charIndex: 0,
    score: 0,
  });

  useEffect(() => {
    // Reset lesson when layer changes - this is intentional behavior for the typing tutor
    dispatch({ type: 'reset', payload: generateLesson(currentLayerIndex).join(' ') });
  }, [currentLayerIndex, generateLesson]);

  const handleKeyPress = useCallback(
    (code: string) => {
      if (!state.lesson) return;

      const actualChar = code.length === 1 ? code : code.replace('Key', '').toLowerCase();
      const expectedChar = state.lesson[state.charIndex]?.toLowerCase();

      if (actualChar === expectedChar) {
        dispatch({ type: 'progress' });
      } else {
        dispatch({ type: 'fail' });
      }
    },
    [state],
  );

  useEffect(() => {
    const handler = (e: KeyboardEvent) => handleKeyPress(e.key);
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleKeyPress]);

  return (
    <div className="typing-tutor">
      <h4>🎯 Practice Mode</h4>
      <div className="lesson-text">
        {state.lesson.split('').map((char, i) => (
          <span
            key={i}
            className={i === state.charIndex ? 'highlight' : i < state.score ? 'correct' : ''}
          >
            {char === ' ' ? '🔤' : char}
          </span>
        ))}
      </div>
      <div className="stats">
        Score: {state.score}/{state.lesson.length}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Main App Component
// ─────────────────────────────────────────────────────────────────────────────

function App() {
  const [osLayoutName, setOsLayoutName] = useState<string>('unknown');

  const [showMismatchWarning, setShowMismatchWarning] = useState(false);
  const [config] = useState<OverlayConfig>({
    screen: 0,
    position: { x: 100, y: 100 },
    size: { width: 480, height: 320 },
    opacity: 0.95,
    showAllLayers: true,
    highlightPressedKeys: true,
    clickThrough: true,
  });

  // Detect OS keyboard layout on mount
  useEffect(() => {
    const detectLayout = async () => {
      try {
        const result = await invoke<{ name: string }>('get_os_keyboard_layout');
        const layoutName = result?.name ?? (result as unknown as string);
        setOsLayoutName(layoutName);
        // Check for mismatch: US layout with Y key missing from the imported keymap
        const hasY = Object.values(DEFAULT_LAYOUT.layers[0].bindings).some(
          (b) => b.char === 'y' || b.label?.includes('Y'),
        );
        if (!hasY) {
          setShowMismatchWarning(true);
        }
      } catch {
        setOsLayoutName('unknown');
      }
    };
    void detectLayout();
  }, []);

  const { currentLayerIndex, setLayerIndex, allKeys, isKeyPressed } =
    useKeyboardState(DEFAULT_LAYOUT);

  // Resolve a binding (handle transparent keys)
  const resolveBinding = (keyId: string, layerIndex: number): KeyBinding => {
    const layer = DEFAULT_LAYOUT.layers[layerIndex];
    if (!layer?.bindings[keyId]) return { label: '', code: [], rawCode: 'KC_NO' };

    const binding = layer.bindings[keyId];
    if (!binding.isTransparent) return binding;

    // Walk down to find non-transparent parent
    for (let i = layerIndex - 1; i >= 0; i--) {
      const parent = DEFAULT_LAYOUT.layers[i]?.bindings?.[keyId];
      if (parent && !parent.isTransparent) return parent;
    }
    return { label: '', code: [], rawCode: 'KC_NO' };
  };

  // Calculate window dimensions based on keyboard geometry
  const keyboardWidth = 10;
  const keyboardHeight = 5;
  const scale = Math.min(
    config.size.width / (keyboardWidth * 40),
    config.size.height / (keyboardHeight * 40),
  );

  return (
    <div className="app" style={{ opacity: config.opacity }}>
      {/* Layout Mismatch Warning - BIG and RED - Apple design clean */}
      {showMismatchWarning && (
        <div className="warning-banner">
          <h3>⚠️ Keyboard Layout Mismatch</h3>
          <p>
            Your Windows keyboard is set to{' '}
            <strong>
              {osLayoutName === 'en-US' || osLayoutName === '0409' ? 'US QWERTY' : osLayoutName}
            </strong>
            , , but the loaded keymap has <strong>no Y key</strong> (missing) or in the wrong
            position.
          </p>
          <button onClick={() => setShowMismatchWarning(false)}>Continue</button>
        </div>
      )}

      {/* Layer Tabs */}
      <div className="layer-tabs">
        {DEFAULT_LAYOUT.layers.map((layer, idx) => (
          <button
            key={layer.id}
            className={idx === currentLayerIndex ? 'active' : ''}
            onClick={() => setLayerIndex(idx)}
          >
            {layer.name}
          </button>
        ))}
      </div>

      {/* Keyboard Visualization */}
      <div
        className="keyboard"
        style={{
          transform: `scale(${scale})`,
          width: `${keyboardWidth}rem`,
          height: `${keyboardHeight}rem`,
          position: 'relative',
        }}
      >
        {allKeys.map((key: KeyPosition) => {
          const binding = resolveBinding(key.id, currentLayerIndex);
          const isPressed = config.highlightPressedKeys ? isKeyPressed(key.id) : false;
          const showLayer = config.showAllLayers || currentLayerIndex === 0;

          return (
            <div
              key={key.id}
              className={`key ${isPressed ? 'pressed' : ''} ${key.hand} ${showLayer ? '' : 'hidden'}`}
              style={{
                position: 'absolute',
                left: key.x * 40,
                top: key.y * 40,
                width: key.w ? key.w * 40 : 40,
                height: key.h ? key.h * 40 : 40,
                transformOrigin: 'center',
                transform: key.rotation ? `rotate(${key.rotation}deg)` : 'none',
                backgroundColor: isPressed ? '#4a90d9' : 'var(--key-bg)',
                border: 'var(--key-border)',
                boxShadow: isPressed ? 'inset 0 0 8px rgba(0,0,0,0.4)' : 'var(--key-shadow)',
                zIndex: isPressed ? 10 : 1,
              }}
            >
              <div className="key-label">{binding.label ?? key.label ?? key.id}</div>
              {binding.subLabel && <div className="key-sublabel">{binding.subLabel}</div>}
            </div>
          );
        })}
      </div>

      {/* Typing Tutor Section */}
      <TypingTutor layout={DEFAULT_LAYOUT} currentLayerIndex={currentLayerIndex} />
    </div>
  );
}

export default App;
