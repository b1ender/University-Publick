import { open, save } from '@tauri-apps/plugin-dialog';
import { readTextFile, writeTextFile } from '@tauri-apps/plugin-fs';

const JSON_FILTERS = [{ name: 'JSON', extensions: ['json'] }];

if (typeof window !== 'undefined' && (window.__TAURI_INTERNALS__ || window.__TAURI__)) {
  if (!window.__TAURI__) {
    window.__TAURI__ = {};
  }

  window.__PYRAMID_TAURI__ = {
    async saveJson(defaultName, jsonStr) {
      const filePath = await save({
        title: 'Сохранить резервную копию прогресса',
        defaultPath: defaultName || 'codex5d-progress.json',
        filters: JSON_FILTERS,
      });
      if (!filePath) return false;
      await writeTextFile(filePath, typeof jsonStr === 'string' ? jsonStr : JSON.stringify(jsonStr));
      return true;
    },

    async openJson() {
      const selected = await open({
        title: 'Импортировать резервную копию прогресса',
        multiple: false,
        directory: false,
        filters: JSON_FILTERS,
      });
      const filePath = Array.isArray(selected) ? selected[0] : selected;
      if (!filePath) return null;
      return await readTextFile(filePath);
    },
  };
}
