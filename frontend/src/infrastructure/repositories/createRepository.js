
import localStorageAdapter from "../storage/localStorageAdapter";

export function createRepository(storageKey, initialData = []) {
  function getAll() {
    let records = localStorageAdapter.getItem(storageKey);

    if (records === null) {
      localStorageAdapter.setItem(storageKey, initialData);
      records = initialData;
    }

    if (!Array.isArray(records)) {
      throw new Error(`Invalid data stored for "${storageKey}"`);
    }

    return records;
  }

  function getById(id) {
    return getAll().find((record) => record.id === id) ?? null;
  }

  function create(record) {
    const records = getAll();

    if (records.some((item) => item.id === record.id)) {
      throw new Error(`Record "${record.id}" already exists`);
    }

    const updatedRecords = [...records, record];

    localStorageAdapter.setItem(storageKey, updatedRecords);

    return record;
  }

  function update(id, updates) {
    const records = getAll();
    const existingRecord = records.find((record) => record.id === id);

    if (!existingRecord) {
      throw new Error(`Record "${id}" not found`);
    }

    const updatedRecord = { ...existingRecord, ...updates, id };

    const updatedRecords = records.map((record) =>
      record.id === id ? updatedRecord : record
    );

    localStorageAdapter.setItem(storageKey, updatedRecords);

    return updatedRecord;
  }

  function remove(id) {
    const records = getAll();
    const updatedRecords = records.filter((record) => record.id !== id);

    if (updatedRecords.length === records.length) {
      return false;
    }

    localStorageAdapter.setItem(storageKey, updatedRecords);

    return true;
  }

  return {
    getAll,
    getById,
    create,
    update,
    remove,
  };
}
