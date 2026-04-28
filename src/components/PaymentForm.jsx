import { getFlatLabel } from "../domain/flatLedger";
import { FlatInfoCard } from "./FlatInfoCard";
import { MonthCoverage } from "./MonthCoverage";
import { SelectField, TextField } from "./FormField";

export function PaymentForm({
  amountOptions,
  coverageBreakdown,
  coveredMonths,
  error,
  flats,
  form,
  monthlyRate,
  paymentMethods,
  pendingMonths,
  selectedFlat,
  onFieldChange,
  onFlatChange,
  onSubmit,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="payment-form" onSubmit={handleSubmit}>
      <SelectField
        id="flatId"
        label="Select Flat"
        required
        value={form.flatId}
        onChange={(event) => onFlatChange(event.target.value)}
      >
        <option value="">Choose a flat...</option>
        {flats.map((flat) => (
          <option key={flat.id} value={flat.id}>
            {getFlatLabel(flat)}
          </option>
        ))}
      </SelectField>

      <FlatInfoCard flat={selectedFlat} monthlyRate={monthlyRate} />

      <SelectField
        id="amount"
        label="Amount"
        required
        value={form.amount}
        disabled={!selectedFlat}
        onChange={(event) => onFieldChange("amount", event.target.value)}
      >
        <option value="">Select amount...</option>
        {amountOptions.map((option) => (
          <option key={option.amount} value={option.amount}>
            {option.label}
          </option>
        ))}
      </SelectField>

      <MonthCoverage breakdown={coverageBreakdown} coveredMonths={coveredMonths} pendingMonths={pendingMonths} />

      <SelectField
        id="paymentMethod"
        label="Payment Method"
        required
        value={form.paymentMethod}
        onChange={(event) => onFieldChange("paymentMethod", event.target.value)}
      >
        <option value="">Choose payment method...</option>
        {paymentMethods.map((method) => (
          <option key={method} value={method}>
            {method}
          </option>
        ))}
      </SelectField>

      <TextField
        id="collectedBy"
        label="Collected By"
        required
        type="text"
        placeholder="Enter collector name"
        value={form.collectedBy}
        onChange={(event) => onFieldChange("collectedBy", event.target.value)}
      />

      {error ? (
        <p className="form-error" role="alert">
          {error.message}
        </p>
      ) : null}

      <button className="submit-button" type="submit">
        Mark as Paid
      </button>
    </form>
  );
}
