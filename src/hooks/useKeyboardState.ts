// Keyboard state hook — tracks active keys and layer state
// Uses native Windows keyboard events via Tauri invoke

import { useState, useEffect, useCallback, useRef } from 'react';
import type { Layout, Layer, KeyBinding } from '../types';
import { PHYSICAL_LAYOUT } from '../data/physicalLayout';

export function useKeyboardState(initialLayout: Layout) {
  const [activeKeys, setActiveKeys] = useState<Set<string>>(new Set());
  const [baseLayerIndex, setBaseLayerIndex] = useState<number>(0);
  const [activeLayerStack, setActiveLayerStack] = useState<Map<string, number>>(new Map());
  const activeKeysRef = useRef<Set<string>>(activeKeys);

  // Update ref on every render
  useEffect(() => {
    activeKeysRef.current = activeKeys;
  }, [activeKeys]);

  // Build the Code -> KeyId map (maps browser event codes to physical key IDs)
  const codeToKeyIdMap = useCallback(() => {
    const map = new Map<string, string>();
    const fallback: Record<string, string> = {
      // Left hand
      Tab: 'L_R0_C0',
      KeyQ: 'L_R0_C1',
      KeyW: 'L_R0_C2',
      KeyE: 'L_R0_C3',
      KeyR: 'L_R0_C4',
      KeyT: 'L_R0_C5',
      KeyA: 'L_R1_C1',
      KeyS: 'L_R1_C2',
      KeyD: 'L_R1_C3',
      KeyF: 'L_R1_C4',
      KeyG: 'L_R1_C5',
      KeyZ: 'L_R2_C1',
      KeyX: 'L_R2_C2',
      KeyC: 'L_R2_C3',
      KeyV: 'L_R2_C4',
      KeyB: 'L_R2_C5',
      ShiftLeft: 'L_R2_C0',
      ControlLeft: 'L_R3_C0',
      CapsLock: 'L_R1_C0',
      // Left thumbs
      Space: 'L_T1',
      MetaLeft: 'L_T3',
      AltLeft: 'L_T2',
      // Right hand
      KeyY: 'R_R0_C0',
      KeyU: 'R_R0_C1',
      KeyI: 'R_R0_C2',
      KeyO: 'R_R0_C3',
      KeyP: 'R_R0_C4',
      BracketLeft: 'R_R0_C5',
      KeyH: 'R_R1_C0',
      KeyJ: 'R_R1_C1',
      KeyK: 'R_R1_C2',
      KeyL: 'R_R1_C3',
      Semicolon: 'R_R1_C4',
      Quote: 'R_R1_C5',
      KeyN: 'R_R2_C1',
      KeyM: 'R_R2_C2',
      Comma: 'R_R2_C3',
      Period: 'R_R2_C4',
      Slash: 'R_R2_C5',
      ShiftRight: 'R_R2_C1',
      ControlRight: 'R_R3_C4',
      AltRight: 'R_R3_C5',
      Enter: 'R_T1',
      Backspace: 'R_T2',
      Delete: 'R_T3',
      MetaRight: 'R_R3_C4',
      // Right thumbs are handled by layer mappings
    };

    // First populate from base layer bindings
    const baseLayer = initialLayout.layers[0];
    if (baseLayer) {
      for (const [keyId, binding] of Object.entries(baseLayer.bindings)) {
        if (binding.code.length > 0) {
          binding.code.forEach((c) => map.set(c, keyId));
        } else {
          const fb = fallback[keyId];
          if (fb) map.set(fb, keyId);
        }
      }
    }

    // Add remaining fallback mappings
    for (const [code, keyId] of Object.entries(fallback)) {
      if (!map.has(code)) map.set(code, keyId);
    }

    return map;
  }, [initialLayout]);

  // Resolve a layer (handle transparent keys)
  const resolveLayer = useCallback(
    (layerIndex: number): Layer => {
      const layer = initialLayout.layers[layerIndex];
      if (!layer) return initialLayout.layers[0];

      const resolvedBindings: Record<string, KeyBinding> = {};
      for (const [keyId, binding] of Object.entries(layer.bindings)) {
        if (binding.isTransparent) {
          // Resolve transparent keys
          for (let i = Math.min(layerIndex, initialLayout.layers.length - 1); i >= 0; i--) {
            const parentBinding = initialLayout.layers[i]?.bindings?.[keyId];
            if (parentBinding && !parentBinding.isTransparent) {
              resolvedBindings[keyId] = parentBinding;
              break;
            }
          }
        } else {
          resolvedBindings[keyId] = binding;
        }
      }

      return { ...layer, bindings: resolvedBindings };
    },
    [initialLayout],
  );

  // Calculate current layer index
  const currentLayerIndex = Math.max(baseLayerIndex, ...Array.from(activeLayerStack.values()), 0);

  const currentLayer = resolveLayer(currentLayerIndex);
  const codeToKey = codeToKeyIdMap();

  // Browser key event handlers (for demo/fallback)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const keyId = codeToKey.get(e.code);
      if (!keyId) return;

      setActiveKeys((prev) => {
        const next = new Set(prev);
        next.add(keyId);
        return next;
      });

      const binding = currentLayer.bindings[keyId];
      if (!binding) return;

      const action = binding.holdAction;
      if (action?.type === 'layer' && typeof action.layer === 'number') {
        if (binding.subLabel?.startsWith('MO')) {
          setActiveLayerStack((prev) => {
            const next = new Map(prev);
            next.set(keyId, action.layer!);
            return next;
          });
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const keyId = codeToKey.get(e.code);
      if (!keyId) return;

      setActiveKeys((prev) => {
        const next = new Set(prev);
        next.delete(keyId);
        return next;
      });

      setActiveLayerStack((prev) => {
        const next = new Map(prev);
        if (!activeKeysRef.current.has(keyId)) {
          next.delete(keyId);
        }
        return next;
      });
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [codeToKey, currentLayer]);

  return {
    activeKeys,
    currentLayerIndex,
    setLayerIndex: setBaseLayerIndex,
    allKeys: PHYSICAL_LAYOUT,
    isKeyPressed: (keyId: string) => activeKeysRef.current.has(keyId),
  };
}
