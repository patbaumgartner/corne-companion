// Corne Companion — Windows-only overlay keyboard visualizer
// Portions subject to MIT license (same as main repo)

#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use std::sync::{Arc, Mutex};

use tauri::Manager;

#[tauri::command]
fn ping() -> String {
    "pong".to_string()
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_autostart::init())
        .plugin(tauri_plugin_store::init())
        .plugin(tauri_plugin_global_shortcut::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_notification::init())
        .invoke_handler(tauri::generate_handler![ping, get_os_keyboard_layout, set_opacity])
        .setup(|app| {
            // Initialize the window config at startup
            let window = app
                .get_window("main")
                .and_then(|w| {
                    // Set overlay properties on the main window
                    // - transparent background
                    // - always on top
                    // - click-through mode
                    // - no decorations
                    #[cfg(windows)]
                    {
                        use windows_sys::Win32::UI::WindowsAndMessaging::{
                            SetWindowLongW, GetWindowLongW, GWL_EXSTYLE, WS_EX_TRANSPARENT,
                            WS_EX_LAYERED, LWA_ALPHA, SetLayeredWindowAttributes,
                        };
                        use windows_sys::Win32::Foundation::HWND;
                        use std::mem::zeroed;

                        let hwnd: HWND = w.hwnd().as_raw() as HWND;
                        if hwnd != 0 {
                            // Get current extended style
                            let style = unsafe { GetWindowLongW(hwnd, GWL_EXSTYLE) };
                            // Add layered and transparent styles
                            let new_style = style
                                | WS_EX_LAYERED
                                | WS_EX_TRANSPARENT
                                | 0x00000020u32; // WS_EX_NOACTIVATE (don't steal focus)
                            unsafe { SetWindowLongW(hwnd, GWL_EXSTYLE, new_style) };
                            // Set alpha to 230 (translucent, not fully opaque)
                            unsafe { SetLayeredWindowAttributes(hwnd, 0, 230, LWA_ALPHA) };
                        }
                    }
                    Some(w)
                });
            Some(())
        })
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}

// ─────────────────────────────────────────────────────────────────────────────
// OS Keyboard Layout Detection (Windows API)
// ─────────────────────────────────────────────────────────────────────────────

#[cfg(windows)]
mod os_keyboard {
    use super::*;
    use windows_sys::Win32::UI::Input::KeyboardAndMouse::{
        GetKeyboardLayout, GetKeyboardLayoutNameW,
    };
    use windows_sys::Win32::Foundation::PWSTR;
    use std::ffi::UnicodeString;

    #[tauri::command]
    pub fn get_os_keyboard_layout() -> Result<String, String> {
        unsafe {
            let _layout = GetKeyboardLayout(0);
            // Layout is HKL format like 0x04090409 (en-US) or 0x04070407 (de-DE)
            // Return a simple identifier string
            let mut name_buf: [u16; 9] = [0; 9];
            let result = GetKeyboardLayoutNameW(PWSTR(name_buf.as_mut_ptr()));
            if result != 0 {
                Ok(String::from_utf16(&name_buf).unwrap_or_else(|_| "unknown".to_string()))
            } else {
                Err("Failed to get keyboard layout name".to_string())
            }
        }
    }

    #[tauri::command]
    pub fn detect_keyboard_mismatch(
        imported_layout_name: &str,
        current_os_layout: &str,
    ) -> bool {
        // Simple heuristic: US Qwerty has Y on the left side
        // German QWERTZ has Z/Y swapped
        // Layout names like "00000409" or "en-US" or "0409" or "DE" or "00000407"
        let os_lower = current_os_layout.to_lowercase();
        let imported_lower = imported_layout_name.to_lowercase();

        // If imported is "us" or "qwerty" and OS is "de" or "0407" or "00000407"
        let is_us = imported_lower == "us"
            || imported_lower == "qwerty"
            || imported_lower.contains("0409")
            || imported_lower.contains("en-us");

        let is_de = os_lower == "de"
            || os_lower == "0407"
            || os_lower == "00000407"
            || os_lower.contains("de-")
            || os_lower.contains("german");

        is_us && is_de
    }
}

#[cfg(windows)]
pub use os_keyboard::*;

#[cfg(not(windows))]
mod os_keyboard {
    use super::*;

    #[tauri::command]
    pub fn get_os_keyboard_layout() -> Result<String, String> {
        Err("Keyboard layout detection only available on Windows".to_string())
    }
}

#[tauri::command]
pub fn set_opacity(window: tauri::Window, opacity: f64) -> Result<(), String> {
    window
        .set_decorations(false)
        .map_err(|e| e.to_string())?;
    window
        .set_transparent(true)
        .map_err(|e| e.to_string())?;
    window
        .set_window_opacity(opacity)
        .map_err(|e| e.to_string())?;
    Ok(())
}