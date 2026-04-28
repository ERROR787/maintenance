import { getFlatLabel } from "./flatLedger";

export function buildPaymentReceipt({ amount, collectedBy, coveredMonths, flat, paymentMethod }) {
  return {
    amount: Number(amount || 0),
    collectedBy: collectedBy.trim(),
    coveredMonths: [...coveredMonths],
    flatId: flat.id,
    flatLabel: getFlatLabel(flat),
    paymentMethod,
    recordedAt: new Date().toISOString(),
  };
}
