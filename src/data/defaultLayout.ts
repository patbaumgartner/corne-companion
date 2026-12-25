// Default Miryoku 46-layer layout (miryoku46_windows)
// Used when importing a layout fails or as a reference

import type { Layer, KeyBinding, Layout } from '../types';
import { VIAL_MATRIX_MAP, LAYER_NAMES } from './vialParser';

// ─── Simple keycode lookup ─────────────────────────────────────────────────
const KEYCODES: Record<string, { label: string; char?: string; eventCode?: string }> = {
  A: { label: 'A', char: 'a', eventCode: 'KeyA' }, B: { label: 'B', char: 'b', eventCode: 'KeyB' },
  C: { label: 'C', char: 'c', eventCode: 'KeyC' }, D: { label: 'D', char: 'd', eventCode: 'KeyD' },
  E: { label: 'E', char: 'e', eventCode: 'KeyE' }, F: { label: 'F', char: 'f', eventCode: 'KeyF' },
  G: { label: 'G', char: 'g', eventCode: 'KeyG' }, H: { label: 'H', char: 'h', eventCode: 'KeyH' },
  I: { label: 'I', char: 'i', eventCode: 'KeyI' }, J: { label: 'J', char: 'j', eventCode: 'KeyJ' },
  K: { label: 'K', char: 'k', eventCode: 'KeyK' }, L: { label: 'L', char: 'l', eventCode: 'KeyL' },
  M: { label: 'M', char: 'm', eventCode: 'KeyM' }, N: { label: 'N', char: 'n', eventCode: 'KeyN' },
  O: { label: 'O', char: 'o', eventCode: 'KeyO' }, P: { label: 'P', char: 'p', eventCode: 'KeyP' },
  Q: { label: 'Q', char: 'q', eventCode: 'KeyQ' }, R: { label: 'R', char: 'r', eventCode: 'KeyR' },
  S: { label: 'S', char: 's', eventCode: 'KeyS' }, T: { label: 'T', char: 't', eventCode: 'KeyT' },
  U: { label: 'U', char: 'u', eventCode: 'KeyU' }, V: { label: 'V', char: 'v', eventCode: 'KeyV' },
  W: { label: 'W', char: 'w', eventCode: 'KeyW' }, X: { label: 'X', char: 'x', eventCode: 'KeyX' },
  Y: { label: 'Y', char: 'y', eventCode: 'KeyY' }, Z: { label: 'Z', char: 'z', eventCode: 'KeyZ' },
  '0': { label: '0', char: '0', eventCode: 'Digit0' },
  '1': { label: '1', char: '1', eventCode: 'Digit1' },
  '2': { label: '2', char: '2', eventCode: 'Digit2' },
  '3': { label: '3', char: '3', eventCode: 'Digit3' },
  '4': { label: '4', char: '4', eventCode: 'Digit4' },
  '5': { label: '5', char: '5', eventCode: 'Digit5' },
  '6': { label: '6', char: '6', eventCode: 'Digit6' },
  '7': { label: '7', char: '7', eventCode: 'Digit7' },
  '8': { label: '8', char: '8', eventCode: 'Digit8' },
  '9': { label: '9', char: '9', eventCode: 'Digit9' },
  '!': { label: '!', char: '!' }, '@': { label: '@', char: '@' },
  '#': { label: '#', char: '#' }, $: { label: '$', char: '$' },
  '%': { label: '%', char: '%' }, '^': { label: '^', char: '^' },
  '&': { label: '&', char: '&' }, '*': { label: '*', char: '*' },
  '(': { label: '(', char: '(' }, ')': { label: ')', char: ')' },
  '-': { label: '-', char: '-', eventCode: 'Minus' },
  _: { label: '_', char: '_' },
  '=': { label: '=', char: '=', eventCode: 'Equal' },
  '+': { label: '+', char: '+' },
  '[': { label: '[', char: '[', eventCode: 'BracketLeft' },
  ']': { label: ']', char: ']', eventCode: 'BracketRight' },
  '\\': { label: '\\', char: '\\', eventCode: 'Backslash' },
  ';': { label: ';', char: ';', eventCode: 'Semicolon' },
  ':': { label: ':', char: ':' },
  "'": { label: "'", char: "'", eventCode: 'Quote' },
  '"': { label: '"', char: '"' },
  ',': { label: ',', char: ',', eventCode: 'Comma' },
  '<': { label: '<', char: '<' },
  '.': { label: '.', char: '.', eventCode: 'Period' },
  '>': { label: '>', char: '>' },
  '/': { label: '/', char: '/', eventCode: 'Slash' },
  '?': { label: '?', char: '?' },
  '`': { label: '`', char: '`', eventCode: 'Backquote' },
  '~': { label: '~', char: '~' },
  '{': { label: '{', char: '{' },
  '}': { label: '}', char: '}' },
  '|': { label: '|', char: '|' },
  LSFT: { label: 'LSft' }, RSFT: { label: 'RSft' },
  LCTL: { label: 'LCtl' }, RCTL: { label: 'RCtl' },
  LALT: { label: 'LAlt' }, RALT: { label: 'RAlt' },
  LGUI: { label: 'LGui' }, RGUI: { label: 'RGui' },
  UP: { label: '↑' }, DOWN: { label: '↓' }, LEFT: { label: '←' }, RIGHT: { label: '→' },
  HOME: { label: 'Home' }, END: { label: 'End' },
  PGUP: { label: 'PgUp' }, PGDN: { label: 'PgDn' },
  ENTER: { label: 'Enter', char: '\n' },
  TAB: { label: 'Tab', char: '\t' },
  ESC: { label: 'Esc' },
  SPC: { label: 'Space', char: ' ' },
  BSPC: { label: 'Bksp' }, BS: { label: 'Bksp' },
  DEL: { label: 'Del' },
  MPLY: { label: '⏯' }, MPRV: { label: '⏮' }, MNXT: { label: '⏭' },
  VOLU: { label: 'Vol+' }, VOLD: { label: 'Vol-' }, MUTE: { label: 'Mute' },
  MS_UP: { label: 'M↑' }, MS_DOWN: { label: 'M↓' },
  MS_LEFT: { label: 'M←' }, MS_RIGHT: { label: 'M→' },
  WH_U: { label: 'Scr↑' }, WH_D: { label: 'Scr↓' },
  WH_L: { label: 'Scr←' }, WH_R: { label: 'Scr→' },
  BTN1: { label: 'MsL' }, BTN2: { label: 'MsR' }, BTN3: { label: 'MsM' },
};

// ─── Helper to create a layer from keycode strings ───────────────────────────
function makeLayer(id: number, bindings: (string | number)[][]): Layer {
  const result: Record<string, import('../types').KeyBinding> = {};
  for (let r = 0; r < bindings.length; r++) {
    for (let c = 0; c < bindings[r].length; c++) {
      const keyId = VIAL_MATRIX_MAP[r]?.[c];
      if (keyId === null || keyId === undefined) continue;
      const kc = bindings[r][c];
      const kcStr = String(kc).replace('KC_', '');
      const kcInfo = KEYCODES[kcStr];
      result[keyId] = {
        label: kcInfo?.label ?? kcStr,
        code: [],
        rawCode: String(kc),
        char: kcInfo?.char,
      };
    }
  }
  return { id: `layer-${id}`, name: LAYER_NAMES[id] ?? `Layer ${id}`, bindings: result };
}

// ─── Layer definitions as keycode strings ────────────────────────────────────
const LAYER_0: (string | number)[][] = [
  ['KC_ESC', 'KC_Q', 'KC_W', 'KC_E', 'KC_R', 'KC_T', 'MO(6)', 'KC_Z', 'KC_U', 'KC_I', 'KC_O', 'KC_P'],
  ['KC_TAB', 'LGUI_T(KC_A)', 'LALT_T(KC_S)', 'LCTL_T(KC_D)', 'LSFT_T(KC_F)', 'KC_G', 'MO(7)', 'RSFT_T(KC_H)', 'RCTL_T(KC_J)', 'RALT_T(KC_K)', 'RGUI_T(KC_L)', 'KC_QUOTE'],
  ['KC_LSFT', 'KC_Z', 'KC_X', 'KC_C', 'KC_V', 'KC_B', -1, 'KC_N', 'KC_M', 'KC_COMM', 'KC_DOT', 'KC_SLSH'],
  ['KC_LCTL', 'KC_TAB', -1, 'KC_ESC', 'LT1(KC_SPC)', 'LT2(KC_TAB)', 'LT3(KC_ENT)', 'LT4(KC_BSPC)', 'LT5(KC_DELG)', 'KC_APP', 'KC_RGUI', 'KC_RALT'],
];

const LAYER_1: (string | number)[][] = [
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_HOME', 'KC_PGUP', 'KC_PGDN', 'KC_END'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_LEFT', 'KC_DOWN', 'KC_UP', 'KC_RGHT', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
];

const LAYER_2: (string | number)[][] = [
  ['KC_TRNS', 'KC_EXLM', 'KC_AT', 'KC_HASH', 'KC_DLR', 'KC_PERC', 'KC_TRNS', 'KC_CIRC', 'KC_AMPR', 'KC_ASTR', 'KC_LPRN', 'KC_RPRN'],
  ['KC_TRNS', 'KC_UNDS', 'KC_PLUS', 'KC_LCBR', 'KC_RCBR', 'KC_TRNS', 'KC_TRNS', 'KC_COLN', 'KC_DQUO', 'KC_LT', 'KC_GT', 'KC_QUES'],
  ['KC_TRNS', 'KC_MINS', 'KC_EQL', 'KC_LBRC', 'KC_RBRC', 'KC_TRNS', -1, 'KC_COMM', 'KC_DOT', 'KC_SLSH', 'KC_GRV', 'KC_TILD'],
  ['KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
];

const LAYER_3: (string | number)[][] = [
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_7', 'KC_8', 'KC_9', 'KC_MINS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_4', 'KC_5', 'KC_6', 'KC_PLUS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', -1, 'KC_1', 'KC_2', 'KC_3', 'KC_QUES', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_0', 'KC_DOT', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
];

const LAYER_4: (string | number)[][] = [
  ['KC_MPLY', 'KC_VOLU', 'KC_BRIU', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_F7', 'KC_F8', 'KC_F9', 'KC_F10', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_F4', 'KC_F5', 'KC_F6', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', -1, 'KC_F1', 'KC_F2', 'KC_F3', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
];

const LAYER_5: (string | number)[][] = [
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_MPLY', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_MS_UP', 'KC_TRNS', 'KC_TRNS', 'KC_RGHT', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_BTN3', 'KC_TRNS', 'KC_TRNS', -1, 'KC_MS_LEFT', 'KC_MS_DOWN', 'KC_MS_RIGHT', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
];

const LAYER_6: (string | number)[][] = [
  ['KC_ESC', 'KC_Q', 'KC_W', 'KC_E', 'KC_R', 'KC_T', 'MO(6)', 'KC_Z', 'KC_U', 'KC_I', 'KC_O', 'KC_P'],
  ['KC_TAB', 'KC_A', 'KC_S', 'KC_D', 'KC_F', 'KC_G', 'MO(7)', 'KC_H', 'KC_J', 'KC_K', 'KC_L', 'KC_QUOTE'],
  ['KC_LSFT', 'KC_Z', 'KC_X', 'KC_C', 'KC_V', 'KC_B', -1, 'KC_N', 'KC_M', 'KC_COMM', 'KC_DOT', 'KC_SLSH'],
  ['KC_LCTL', 'KC_TAB', -1, 'KC_ESC', 'KC_TRNS', 'KC_TAB', 'KC_ENT', 'KC_BSPC', 'KC_DEL', 'KC_APP', 'KC_RGUI', 'KC_RALT'],
];

const LAYER_7: (string | number)[][] = [
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_HOME', 'KC_TRNS', 'KC_END', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
  ['KC_TRNS', 'KC_TRNS', -1, 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS', 'KC_TRNS'],
];

// ─── Build Layers Object ─────────────────────────────────────────────────────
export const DEFAULT_LAYOUT: Layout = {
  id: 'miryoku46',
  name: 'Miryoku 46',
  description: 'Miryoku layout for Corne 40% keyboard (8 layers)',
  layers: [
    makeLayer(0, LAYER_0),
    makeLayer(1, LAYER_1),
    makeLayer(2, LAYER_2),
    makeLayer(3, LAYER_3),
    makeLayer(4, LAYER_4),
    makeLayer(5, LAYER_5),
    makeLayer(6, LAYER_6),
    makeLayer(7, LAYER_7),
  ],
  baseLayer: 0,
};