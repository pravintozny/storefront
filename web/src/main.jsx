import React from 'react';
import { createRoot } from 'react-dom/client';
import TransactionDetail from './components/TransactionDetail.jsx';
import './components/TransactionDetail.css';

const sample = {
  number: 'ORD-1001',
  customer_id: 'cust-42',
  currency: 'USD',
  placed_at: '2026-12-01T10:30:00Z',
  status: 'paid',
  items: [
    { sku: 'TEE-BLK-M', quantity: 2, unit_price_cents: 2500, line_total_cents: 5000 },
    { sku: 'MUG-WHT', quantity: 1, unit_price_cents: 1200, line_total_cents: 1200 },
  ],
  subtotal_cents: 6200,
  discount_cents: 500,
  shipping_cents: 700,
  tax_cents: 456,
  total_cents: 6856,
};

createRoot(document.getElementById('root')).render(<TransactionDetail transaction={sample} />);
