export function validatePaymentDraft({ amount, collectedBy, coveredMonths, flat, paymentMethod }) {
  if (!flat) {
    return { valid: false, field: "flatId", message: "Please select a flat." };
  }

  if (!amount || Number(amount) <= 0) {
    return { valid: false, field: "amount", message: "Please select a valid amount." };
  }

  if (!coveredMonths.length) {
    return { valid: false, field: "amount", message: "Please select an amount to generate covered months." };
  }

  if (!paymentMethod) {
    return { valid: false, field: "paymentMethod", message: "Please select a payment method." };
  }

  if (!collectedBy.trim()) {
    return { valid: false, field: "collectedBy", message: "Please enter collector name." };
  }

  return { valid: true };
}
