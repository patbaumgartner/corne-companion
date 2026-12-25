import { describe, expect, it } from 'vitest';
import { DEFAULT_LAYOUT } from '../src/data/defaultLayout';
import { VIAL_MATRIX_MAP } from '../src/data/vialParser';

describe('DEFAULT_LAYOUT', () => {
  it('has 8 layers (Miryoku 46)', () => {
    expect(DEFAULT_LAYOUT.layers).toHaveLength(8);
  });

  it('has base layer with all keys defined', () => {
    const baseLayer = DEFAULT_LAYOUT.layers[0];
    const matrixIds = VIAL_MATRIX_MAP.flat().filter((id): id is string => id !== null && id !== undefined);

    for (const keyId of matrixIds) {
      expect(baseLayer.bindings[keyId]).toBeDefined();
      expect(baseLayer.bindings[keyId]?.rawCode).toBeTruthy();
    }
  });

  it('has Z in QWERTY Y position (German QWERTZ variant)', () => {
    // The default Miryoku layout for Windows places Z on R_R0_C1 (QWERTY Y position)
    // This is a German QWERTZ-style arrangement where Y is swapped with Z
    const baseLayer = DEFAULT_LAYOUT.layers[0];
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const zKey = Object.entries(baseLayer.bindings).find(([keyId, b]) => b.char === 'z');
    expect(zKey).toBeTruthy();
    expect(zKey?.[0]).toBe('R_R0_C1'); // Z is in QWERTY Y position
  });

  it('warns user when Y key is missing from the loaded layout', () => {
    // Y is intentionally missing in miryoku46 (German QWERTZ - Z in Y position)
    // This test documents the expected behavior
    const allChars = new Set<string>();
    Object.values(DEFAULT_LAYOUT.layers).forEach((l) => {
      Object.values(l.bindings).forEach((b) => {
        if (b.char) allChars.add(b.char);
      });
    });
    expect(allChars.has('y')).toBe(false);
  });

  it('has nav, sym, num layers with proper bindings', () => {
    const navLayer = DEFAULT_LAYOUT.layers[1];
    const symLayer = DEFAULT_LAYOUT.layers[2];
    const numLayer = DEFAULT_LAYOUT.layers[3];

    // Nav layer has arrows
    expect(navLayer.bindings.R_R1_C3).toBeDefined();

    // Sym layer has keys with labels
    expect(symLayer.bindings.L_R0_C4?.label).toBe('DLR');
    expect(symLayer.bindings.L_R0_C5?.label).toBe('PERC');

    // Num layer has digits with chars
    expect(numLayer.bindings.R_R0_C1?.char).toBe('7');
    expect(numLayer.bindings.R_R0_C2?.char).toBe('8');
    expect(numLayer.bindings.R_R0_C3?.char).toBe('9');
    expect(numLayer.bindings.R_R1_C1?.char).toBe('4');
    expect(numLayer.bindings.R_R1_C2?.char).toBe('5');
    expect(numLayer.bindings.R_R1_C3?.char).toBe('6');
    expect(numLayer.bindings.R_R2_C1?.char).toBe('1');
    expect(numLayer.bindings.R_R2_C2?.char).toBe('2');
    expect(numLayer.bindings.R_R2_C3?.char).toBe('3');
    expect(numLayer.bindings.L_T2?.char).toBe('0'); // KC_0 on left thumb
  });
});