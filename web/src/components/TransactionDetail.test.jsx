import React from 'react';
import { render, screen } from '@testing-library/react';
import TransactionDetail, { formatMoney } from './TransactionDetail.jsx';

const txn = {
  number: 'ORD-1', customer_id: 'c1', currency: 'USD', placed_at: '2026-12-01T10:30:00Z', status: 'paid',
  items: [{ sku: 'A', quantity: 2, unit_price_cents: 1000, line_total_cents: 2000 }],
  subtotal_cents: 2000, discount_cents: 100, shipping_cents: 500, tax_cents: 150, total_cents: 2550,
};

test('formats cents', () => expect(formatMoney(1234, 'USD')).toBe('$12.34'));

test('renders details and totals', () => {
  render(<TransactionDetail transaction={txn} />);
  expect(screen.getByText('Transaction ORD-1')).toBeInTheDocument();
  expect(screen.getByText('paid')).toBeInTheDocument();
  expect(screen.getByText('$25.50')).toBeInTheDocument();
  expect(screen.getByText('-$1.00')).toBeInTheDocument();
});

test('empty state', () => {
  render(<TransactionDetail />);
  expect(screen.getByRole('status')).toHaveTextContent('No transaction selected');
});
