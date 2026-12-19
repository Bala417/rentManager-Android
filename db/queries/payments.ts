// src/db/queries/payments.ts
import {
  Payment,
  PaymentWithTenant,
  CreatePaymentInput,
  UpdatePaymentInput,
  PaymentFilter,
  RunResult,
} from '../../types';
import { db } from '../database';

/**
 * Get all payments with tenant & property names attached.
 */
export const getAllPayments = (filter?: PaymentFilter): PaymentWithTenant[] => {
  let sql = `
    SELECT
      pay.*,
      t.name AS tenant_name,
      p.name AS property_name
    FROM payments pay
    LEFT JOIN tenants t ON t.id = pay.tenant_id
    LEFT JOIN properties p ON p.id = t.property_id
    WHERE 1 = 1
  `;
  const params: any[] = [];

  if (filter?.tenant_id !== undefined) {
    sql += ' AND pay.tenant_id = ?';
    params.push(filter.tenant_id);
  }

  if (filter?.period_month !== undefined) {
    sql += ' AND pay.period_month = ?';
    params.push(filter.period_month);
  }

  if (filter?.period_year !== undefined) {
    sql += ' AND pay.period_year = ?';
    params.push(filter.period_year);
  }

  if (filter?.method !== undefined) {
    sql += ' AND pay.method = ?';
    params.push(filter.method);
  }

  if (filter?.date_from) {
    sql += ' AND pay.payment_date >= ?';
    params.push(filter.date_from);
  }

  if (filter?.date_to) {
    sql += ' AND pay.payment_date <= ?';
    params.push(filter.date_to);
  }

  sql += ' ORDER BY pay.payment_date DESC, pay.id DESC';

  return db.getAllSync<PaymentWithTenant>(sql, params);
};

/**
 * Get a single payment by id.
 */
export const getPaymentById = (id: number): Payment | null => {
  return db.getFirstSync<Payment>('SELECT * FROM payments WHERE id = ?', [id]) ?? null;
};

/**
 * Get all payments for a specific tenant.
 */
export const getPaymentsByTenant = (tenantId: number): Payment[] => {
  return db.getAllSync<Payment>(
    `SELECT * FROM payments
     WHERE tenant_id = ?
     ORDER BY payment_date DESC, id DESC`,
    [tenantId]
  );
};

/**
 * Get payments for a specific month/year (e.g. all payments in March 2025).
 */
export const getPaymentsByPeriod = (month: string, year: number): PaymentWithTenant[] => {
  return db.getAllSync<PaymentWithTenant>(
    `SELECT pay.*, t.name AS tenant_name, p.name AS property_name
     FROM payments pay
     LEFT JOIN tenants t ON t.id = pay.tenant_id
     LEFT JOIN properties p ON p.id = t.property_id
     WHERE pay.period_month = ? AND pay.period_year = ?
     ORDER BY pay.payment_date DESC`,
    [month, year]
  );
};

/**
 * Insert a new payment.
 */
export const createPayment = (input: CreatePaymentInput): RunResult => {
  return db.runSync(
    `INSERT INTO payments
       (tenant_id, amount, payment_date, period_month, period_year, method, notes)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [
      input.tenant_id,
      input.amount,
      input.payment_date,
      input.period_month,
      input.period_year,
      input.method,
      input.notes,
    ]
  );
};

/**
 * Update an existing payment.
 */
export const updatePayment = (input: UpdatePaymentInput): RunResult => {
  return db.runSync(
    `UPDATE payments
     SET tenant_id = ?, amount = ?, payment_date = ?,
         period_month = ?, period_year = ?, method = ?, notes = ?
     WHERE id = ?`,
    [
      input.tenant_id,
      input.amount,
      input.payment_date,
      input.period_month,
      input.period_year,
      input.method,
      input.notes,
      input.id,
    ]
  );
};

/**
 * Delete a payment.
 */
export const deletePayment = (id: number): RunResult => {
  return db.runSync('DELETE FROM payments WHERE id = ?', [id]);
};

/**
 * Total amount paid by a tenant in a given month/year.
 */
export const getTenantPaidAmountForPeriod = (
  tenantId: number,
  month: string,
  year: number
): number => {
  return (
    db.getFirstSync<{ total: number }>(
      `SELECT COALESCE(SUM(amount), 0) as total
       FROM payments
       WHERE tenant_id = ? AND period_month = ? AND period_year = ?`,
      [tenantId, month, year]
    )?.total ?? 0
  );
};
