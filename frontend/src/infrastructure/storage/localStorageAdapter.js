
const localStorageAdapter = {
  getItem(key) {
    try {
      const item = localStorage.getItem(key);

      if (item === null) {
        return null;
      }

      return JSON.parse(item);
    } catch (error) {
      throw new Error(`Failed to retrieve "${key}" from storage: ${error.message}`, { cause: error });
    }
  },

  setItem(key, value) {
    try {
      const serializedValue = JSON.stringify(value);
      localStorage.setItem(key, serializedValue);
    } catch (error) {
      throw new Error(`Failed to save "${key}" to storage: ${error.message}`, { cause: error });
    }
  },

  removeItem(key) {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      throw new Error(`Failed to remove "${key}" from storage`, { cause: error });
    }
  },

  clear() {
    try {
      localStorage.clear();
    } catch (error) {
      throw new Error('Failed to clear storage',{ cause: error });
    }
  },
};

export default localStorageAdapter;
