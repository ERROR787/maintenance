import { useMemo, useState } from "react";
import { MAX_PAYMENT_MONTHS, MONTHLY_MAINTENANCE_RATE, PAYMENT_METHODS } from "../constants/paymentConfig";
import { initialFlats } from "../data/flats";
import { applyPaymentToFlat } from "../domain/flatLedger";
import { calculateCoveredMonths, getCoverageBreakdown } from "../domain/monthCoverage";
import { buildAmountOptions } from "../domain/paymentOptions";
import { buildPaymentReceipt } from "../domain/paymentReceipt";
import { validatePaymentDraft } from "../domain/paymentValidation";
import { loadMaintenanceData, saveMaintenanceData } from "../storage/maintenanceStorage";

const emptyForm = {
  amount: "",
  collectedBy: "",
  flatId: "",
  paymentMethod: "",
};

export function useMaintenancePayment() {
  const [maintenanceData, setMaintenanceData] = useState(() => loadMaintenanceData(initialFlats));
  const [form, setForm] = useState(emptyForm);
  const [formError, setFormError] = useState(null);
  const [confirmationReceipt, setConfirmationReceipt] = useState(null);
  const [statusPopup, setStatusPopup] = useState(null);
  const { flats } = maintenanceData;

  const selectedFlat = useMemo(
    () => flats.find((flat) => flat.id === form.flatId) ?? null,
    [flats, form.flatId],
  );

  const amountOptions = useMemo(
    () => buildAmountOptions(MONTHLY_MAINTENANCE_RATE, MAX_PAYMENT_MONTHS),
    [],
  );

  const coveredMonths = useMemo(
    () =>
      selectedFlat
        ? calculateCoveredMonths({
            amount: form.amount,
            monthlyRate: MONTHLY_MAINTENANCE_RATE,
            pendingMonths: selectedFlat.pendingMonths,
          })
        : [],
    [form.amount, selectedFlat],
  );

  const coverageBreakdown = useMemo(
    () => getCoverageBreakdown(coveredMonths, selectedFlat?.pendingMonths ?? []),
    [coveredMonths, selectedFlat],
  );

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
    setFormError(null);
  };

  const selectFlat = (flatId) => {
    setForm((current) => ({ ...current, amount: "", flatId }));
    setFormError(null);
  };

  const requestConfirmation = () => {
    const validation = validatePaymentDraft({
      amount: form.amount,
      collectedBy: form.collectedBy,
      coveredMonths,
      flat: selectedFlat,
      paymentMethod: form.paymentMethod,
    });

    if (!validation.valid) {
      setFormError(validation);
      return;
    }

    setConfirmationReceipt(
      buildPaymentReceipt({
        amount: form.amount,
        collectedBy: form.collectedBy,
        coveredMonths,
        flat: selectedFlat,
        paymentMethod: form.paymentMethod,
      }),
    );
  };

  const cancelPaymentUpdate = () => {
    setConfirmationReceipt(null);
    setStatusPopup({
      type: "cancelled",
      title: "Cancelled",
      message: "Payment update cancelled. No changes were recorded.",
    });
  };

  const confirmPayment = () => {
    if (!confirmationReceipt) return;

    const nextData = {
      flats: flats.map((flat) =>
        flat.id === confirmationReceipt.flatId
          ? applyPaymentToFlat(flat, confirmationReceipt.coveredMonths)
          : flat,
      ),
      paymentRecords: [...maintenanceData.paymentRecords, confirmationReceipt],
    };

    saveMaintenanceData(nextData);
    setMaintenanceData(nextData);

    setConfirmationReceipt(null);
    setForm(emptyForm);
    setFormError(null);
    setStatusPopup({
      type: "success",
      title: "Updated",
      message: "Maintenance payment updated successfully.",
    });
  };

  const closeStatusPopup = () => {
    setStatusPopup(null);
  };

  return {
    amountOptions,
    cancelPaymentUpdate,
    closeStatusPopup,
    confirmPayment,
    confirmationReceipt,
    coverageBreakdown,
    coveredMonths,
    flats,
    form,
    formError,
    monthlyRate: MONTHLY_MAINTENANCE_RATE,
    paymentMethods: PAYMENT_METHODS,
    requestConfirmation,
    selectFlat,
    selectedFlat,
    statusPopup,
    updateField,
  };
}
