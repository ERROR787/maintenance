# Maintenance Update App

This is the maintainable React/Vite version of the maintenance payment form. The older standalone HTML files in the parent folder are still available as reference snapshots.

## Project Structure

- `src/data` keeps editable flat/resident seed data.
- `src/constants` keeps payment settings such as monthly rate and payment methods.
- `src/domain` keeps pure business rules: dues, month coverage, validation, receipts, and payment options.
- `src/hooks` coordinates app state and domain functions.
- `src/storage` keeps browser persistence isolated behind a small storage API.
- `src/components` contains focused UI components.
- `src/styles` contains design tokens, layout, components, and responsive CSS.

## Common Changes

- Add or edit flats: update `src/data/flats.js`.
- Change monthly maintenance: update `MONTHLY_MAINTENANCE_RATE` in `src/constants/paymentConfig.js`.
- Add payment methods: update `PAYMENT_METHODS` in `src/constants/paymentConfig.js`.
- Change month coverage rules: edit `src/domain/monthCoverage.js`.
- Change validation messages: edit `src/domain/paymentValidation.js`.
- Replace local storage with backend later: update `src/storage/maintenanceStorage.js`.

## Scripts

```bash
npm run dev
npm run build
npm run lint
```
