import { describe, expect, it } from 'vitest';
import { parseVialLayout, VIAL_MATRIX_MAP, resolveBinding } from '../src/data/vialParser';
import type { Layer } from '../src/types';
import { DEFAULT_LAYOUT } from '../src/data/defaultLayout';

describe('VIAL_MATRIX_MAP', () => {
  it('covers all 46 physical keys', () => {
    const matrixIds = VIAL_MATRIX_MAP.flat().filter((id): id is string => id !== null && id !== undefined);
    expect(matrixIds).toHaveLength(46);
    expect(new Set(matrixIds).size).toBe(46);
  });

  it('maps to correct key position IDs', () => {
    expect(VIAL_MATRIX_MAP[0][0]).toBe('L_R0_C0');
    expect(VIAL_MATRIX_MAP[0][6]).toBe('R_R0_C0');
    expect(VIAL_MATRIX_MAP[3][3]).toBe('L_T1');
    expect(VIAL_MATRIX_MAP[3][6]).toBe('R_T1');
  });
});

describe('parseVialLayout', () => {
  it('parses a simple 1-layer layout', () => {
    // 4 rows x 12 cols, matching VIAL_MATRIX_MAP dimensions
    const layout: [string[][]] = [[
      ['KC_Q', 'KC_W', 'KC_E', 'KC_R', 'KC_T', 'KC_Y',
       'KC_U', 'KC_I', 'KC_O', 'KC_P', 'KC_A', 'KC_S'],
      ['KC_D', 'KC_F', 'KC_G', 'KC_H', 'KC_J', 'KC_K',
       'KC_L', 'KC_Z', 'KC_X', 'KC_C', 'KC_V', 'KC_B'],
      ['KC_LSFT', 'KC_TAB', -1, 'KC_ESC', 'KC_SPC', 'KC_TRNS',
       'KC_TRNS', 'KC_BSPC', 'KC_DEL', 'KC_QUOTE', 'KC_COMM', 'KC_DOT'],
      ['KC_LCTL', 'KC_TAB', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS',
       'KC_ENT', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_RALT'],
    ]];

    const layers = parseVialLayout(layout as any);
    expect(layers).toHaveLength(1);
    expect(layers[0].id).toBe('layer-0');
    // Matrix [0][0] -> L_R0_C0 -> KC_Q
    expect(layers[0].bindings['L_R0_C0']?.label).toBe('Q');
    // Matrix [0][1] -> L_R0_C1 -> KC_W
    expect(layers[0].bindings['L_R0_C1']?.label).toBe('W');
    // Check that thumb keys are defined
    expect(layers[0].bindings['R_T1']).toBeDefined();
  });

  it('handles MO(layer) momentary keys', () => {
    const layout: [string[][]] = [[
      ['KC_ESC', 'KC_Q', 'KC_W', 'KC_E', 'KC_R', 'KC_T', 'MO(1)', 'KC_Z', 'KC_U', 'KC_I', 'KC_O', 'KC_P'],
      ['KC_TAB', 'KC_A', 'KC_S', 'KC_D', 'KC_F', 'KC_G', 'KC_H', 'KC_J', 'KC_K', 'KC_L', 'KC_QUOTE', 'KC_BSPC'],
      ['KC_LSFT', 'KC_Z', 'KC_X', 'KC_C', 'KC_V', 'KC_B', -1, 'KC_N', 'KC_M', 'KC_COMM', 'KC_DOT', 'KC_SLSH'],
      ['KC_LCTL', 'KC_TAB', -1, 'KC_ESC', 'KC_TRNS', 'KC_TRNS', 'KC_ENT', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_RALT'],
    ]];

    const layers = parseVialLayout(layout as any);
    // MO(1) is at position [0][6] which maps to R_R0_C0
    expect(layers[0].bindings['R_R0_C0']?.label).toBe('MO(1)');
    expect(layers[0].bindings['R_R0_C0']?.rawCode).toBe('MO(1)');
  });
});

describe('resolveBinding', () => {
  it('returns binding directly on non-transparent layer', () => {
    const layers: Layer[] = [
      {
        id: 'layer-0',
        name: 'Base',
        bindings: {
          L_R0_C0: { label: 'A', char: 'a', code: ['KeyA'], rawCode: 'KC_A' },
          L_R0_C1: { label: 'B', char: 'b', code: ['KeyB'], rawCode: 'KC_B', isTransparent: true },
        },
      },
      {
        id: 'layer-1',
        name: 'Sym',
        bindings: {
          L_R0_C1: { label: 'X', char: 'x', code: ['KeyX'], rawCode: 'KC_X' },
        },
      },
    ];

    const result = resolveBinding(layers, 0, 'L_R0_C0');
    expect(result.label).toBe('A');
    expect(result.char).toBe('a');
  });
});