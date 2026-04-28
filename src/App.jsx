import { PaymentForm } from "./components/PaymentForm";
import { ConfirmationModal } from "./components/ConfirmationModal";
import { StatusPopup } from "./components/StatusPopup";
import { useMaintenancePayment } from "./hooks/useMaintenancePayment";

export default function App() {
  const payment = useMaintenancePayment();

  return (
    <main className="page-shell">
      <section className="payment-tool" aria-labelledby="page-title">
        <header className="payment-tool__header">
          <p className="eyebrow">Society collection desk</p>
          <h1 id="page-title">Maintenance Update</h1>
        </header>

        <PaymentForm
          amountOptions={payment.amountOptions}
          coverageBreakdown={payment.coverageBreakdown}
          coveredMonths={payment.coveredMonths}
          error={payment.formError}
          flats={payment.flats}
          form={payment.form}
          monthlyRate={payment.monthlyRate}
          paymentMethods={payment.paymentMethods}
          pendingMonths={payment.selectedFlat?.pendingMonths ?? []}
          selectedFlat={payment.selectedFlat}
          onFieldChange={payment.updateField}
          onFlatChange={payment.selectFlat}
          onSubmit={payment.requestConfirmation}
        />
      </section>

      <ConfirmationModal
        receipt={payment.confirmationReceipt}
        onCancel={payment.cancelPaymentUpdate}
        onConfirm={payment.confirmPayment}
      />

      <StatusPopup status={payment.statusPopup} onClose={payment.closeStatusPopup} />
    </main>
  );
}
