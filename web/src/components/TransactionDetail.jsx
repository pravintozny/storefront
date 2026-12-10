import React from 'react';

export function formatMoney(cents, currency = 'USD') {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format((cents || 0) / 100);
}

function formatDate(iso) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString('en-US', { timeZone: 'UTC', dateStyle: 'medium', timeStyle: 'short' }) + ' UTC';
}

/**
 * Displays a single transaction (order): header, line items and totals.
 * `transaction` matches the order API shape (amounts in cents).
 */
export default function TransactionDetail({ transaction }) {
  if (!transaction) return <p role="status">No transaction selected.</p>;
  const { number, customer_id, currency, placed_at, status, items = [],
    subtotal_cents, discount_cents, shipping_cents, tax_cents, total_cents } = transaction;
  const money = (c) => formatMoney(c, currency);

  return (
    <article className="txn" aria-labelledby="txn-title">
      <header className="txn__header">
        <h2 id="txn-title">Transaction {number}</h2>
        <span className={`txn__status txn__status--${status}`}>{status}</span>
      </header>
      <dl className="txn__meta">
        <dt>Customer</dt><dd>{customer_id}</dd>
        <dt>Placed</dt><dd>{formatDate(placed_at)}</dd>
        <dt>Currency</dt><dd>{currency}</dd>
      </dl>

      <table className="txn__items">
        <thead>
          <tr><th>SKU</th><th className="num">Qty</th><th className="num">Unit price</th><th className="num">Line total</th></tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id ?? i.sku}>
              <td>{i.sku}</td>
              <td className="num">{i.quantity}</td>
              <td className="num">{money(i.unit_price_cents)}</td>
              <td className="num">{money(i.line_total_cents ?? i.quantity * i.unit_price_cents)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <dl className="txn__totals">
        <dt>Subtotal</dt><dd>{money(subtotal_cents)}</dd>
        {discount_cents > 0 && (<><dt>Discount</dt><dd>-{money(discount_cents)}</dd></>)}
        <dt>Shipping</dt><dd>{money(shipping_cents)}</dd>
        <dt>Tax</dt><dd>{money(tax_cents)}</dd>
        <dt className="grand">Total</dt><dd className="grand">{money(total_cents)}</dd>
      </dl>
    </article>
  );
}
