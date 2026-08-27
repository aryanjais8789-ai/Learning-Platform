/**
 * useKeyboardShortcut — registers a keyboard shortcut that fires a callback.
 * Automatically cleans up on unmount.
 * 
 * @param {string|string[]} keys - Key or array of keys to listen for (e.g., 'Space', ['1','2','3','4'])
 * @param {Function} callback - Function to call when key is pressed
 * @param {Object} options - { enabled: boolean, preventDefault: boolean }
 */
import { useEffect, useCallback } from 'react';

export function useKeyboardShortcut(keys, callback, options = {}) {
  const { enabled = true, preventDefault = true } = options;

  const keyList = Array.isArray(keys) ? keys : [keys];

  const handleKeyDown = useCallback(
    (event) => {
      if (!enabled) return;

      // Don't trigger when typing in inputs/textareas
      const target = event.target;
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      ) {
        return;
      }

      // Normalize key names
      const pressedKey = event.key === ' ' ? 'Space' : event.key;

      if (keyList.includes(pressedKey)) {
        if (preventDefault) event.preventDefault();
        callback(pressedKey, event);
      }
    },
    [enabled, keyList, callback, preventDefault]
  );

  useEffect(() => {
    if (!enabled) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown, enabled]);
}
