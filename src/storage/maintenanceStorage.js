const STORAGE_KEY = "maintenance-update:data:v1";

const emptyStoredData = {
  flats: [],
  paymentRecords: [],
};

export function loadMaintenanceData(seedFlats) {
  const storedData = readStoredData();

  return {
    flats: mergeFlats(seedFlats, storedData.flats),
    paymentRecords: storedData.paymentRecords,
  };
}

export function saveMaintenanceData(data) {
  writeStoredData({
    flats: normalizeFlats(data.flats),
    paymentRecords: normalizePaymentRecords(data.paymentRecords),
  });
}

function readStoredData() {
  if (!canUseLocalStorage()) return emptyStoredData;

  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);
    if (!storedValue) return emptyStoredData;

    const parsedValue = JSON.parse(storedValue);

    return {
      flats: normalizeFlats(parsedValue.flats),
      paymentRecords: normalizePaymentRecords(parsedValue.paymentRecords),
    };
  } catch {
    return emptyStoredData;
  }
}

function writeStoredData(data) {
  if (!canUseLocalStorage()) return;

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // The app can still run in memory if browser storage is unavailable.
  }
}

function mergeFlats(seedFlats, storedFlats) {
  const storedById = new Map(storedFlats.map((flat) => [flat.id, flat]));

  return seedFlats.map((seedFlat) => {
    const storedFlat = storedById.get(seedFlat.id);

    return {
      ...seedFlat,
      pendingMonths: storedFlat?.pendingMonths ?? seedFlat.pendingMonths,
    };
  });
}

function normalizeFlats(flats) {
  if (!Array.isArray(flats)) return [];

  return flats
    .filter((flat) => flat && flat.id)
    .map((flat) => ({
      id: String(flat.id),
      residentName: String(flat.residentName ?? ""),
      pendingMonths: Array.isArray(flat.pendingMonths) ? flat.pendingMonths.map(String) : [],
    }));
}

function normalizePaymentRecords(paymentRecords) {
  if (!Array.isArray(paymentRecords)) return [];

  return paymentRecords.filter(Boolean);
}

function canUseLocalStorage() {
  try {
    return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
  } catch {
    return false;
  }
}
