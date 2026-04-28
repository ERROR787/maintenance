export function getFlatLabel(flat) {
  return `${flat.id} - ${flat.residentName}`;
}

export function getFlatDue(flat, monthlyRate) {
  return (flat.pendingMonths ?? []).length * Number(monthlyRate || 0);
}

export function applyPaymentToFlat(flat, coveredMonths) {
  const covered = new Set(coveredMonths);

  return {
    ...flat,
    pendingMonths: (flat.pendingMonths ?? []).filter((month) => !covered.has(month)),
  };
}
