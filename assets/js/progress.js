(function (window) {
  const STORAGE_KEY = "cyberlab_progress_v1";

  function readStorage() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (err) {
      console.warn("localStorage недоступний:", err);
      return {};
    }
  }

  function writeStorage(data) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn("Не вдалося зберегти прогрес:", err);
    }
  }

  const CyberProgress = {
    getAll() {
      return readStorage();
    },

    get(toolId) {
      const data = readStorage();
      return data[toolId] || null;
    },

    isDone(toolId) {
      const entry = this.get(toolId);
      return Boolean(entry && entry.completed);
    },

    markDone(toolId, meta = {}) {
      const data = readStorage();
      data[toolId] = {
        completed: true,
        updatedAt: new Date().toISOString(),
        ...meta
      };
      writeStorage(data);
    },

    reset() {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch (err) {
        console.warn("Не вдалося очистити прогрес:", err);
      }
    },

    getStats(totalTools) {
      const data = readStorage();
      const completed = Object.values(data).filter((item) => item && item.completed).length;
      const percent = totalTools > 0 ? Math.round((completed / totalTools) * 100) : 0;
      return { completed, total: totalTools, percent };
    }
  };

  window.CyberProgress = CyberProgress;
})(window);