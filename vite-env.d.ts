/// <reference types="vite/client" />
declare module '@tauri-apps/api/core' {
  export function invoke<T = unknown>(command: string, args?: Record<string, unknown>): Promise<T>;
  export function emit<T = unknown>(event: string, payload?: T): Promise<void>;
  export function listen<T = unknown>(event: string, handler: (event: TauriEvent<T>) => void): Promise<() => void>;
  export interface TauriEvent<T> {
    event: string;
    payload: T;
  }
}

declare module '@tauri-apps/api/window' {
  export function getCurrentWindow(): Window;
  export interface Window {
    onWindowEvent(event: TauriWindowEvent): void;
    getPosition(): Promise<[number, number]>;
    setPosition(x: number, y: number): Promise<void>;
    getSize(): Promise<[number, number]>;
    setSize(width: number, height: number): Promise<void>;
    setOpacity(opacity: number): Promise<void>;
    setAlwaysOnTop(alwaysOnTop: boolean, duration?: number): Promise<void>;
  }
  export interface TauriWindowEvent {
    type: string;
    [key: string]: unknown;
  }
}