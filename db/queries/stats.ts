// src/db/queries/stats.ts
import { DashboardStats } from '../../types';
import { db } from '../database';

/**
 * Aggregate statistics for the Dashboard screen.
 */
export const getDashboardStats = (): DashboardStats => {
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');

  // --- Properties ---
  const total_properties =
    db.getFirstSync<{ count: number }>('SELECT COUNT(*) as count FROM properties')?.count ?? 0;

  const total_units =
    db.getFirstSync<{ total: number }>('SELECT COALESCE(SUM(units), 0) as total FROM properties')
      ?.total ?? 0;

  // --- Tenants ---
  const active_tenants =
    db.getFirstSync<{ count: number }>('SELECT COUNT(*) as count FROM tenants WHERE is_active = 1')
      ?.count ?? 0;

  // --- Monthly income (current month) ---
  const monthly_income =
    db.getFirstSync<{ total: number }>(
      `SELECT COALESCE(SUM(amount), 0) as total
       FROM payments
       WHERE period_month = ? AND period_year = ?`,
      [currentMonth, currentYear]
    )?.total ?? 0;

  // --- Total collected this year ---
  const total_collected_this_year =
    db.getFirstSync<{ total: number }>(
      `SELECT COALESCE(SUM(amount), 0) as total
       FROM payments
       WHERE period_year = ?`,
      [currentYear]
    )?.total ?? 0;

  // --- Pending payments ---
  // Active tenants whose total paid for the current month < their rent_amount
  const pending_payments =
    db.getFirstSync<{ count: number }>(
      `SELECT COUNT(*) as count
       FROM tenants t
       WHERE t.is_active = 1
         AND (
           SELECT COALESCE(SUM(p.amount), 0)
           FROM payments p
           WHERE p.tenant_id = t.id
             AND p.period_month = ?
             AND p.period_year = ?
         ) < t.rent_amount`,
      [currentMonth, currentYear]
    )?.count ?? 0;

  return {
    total_properties,
    total_units,
    active_tenants,
    monthly_income,
    pending_payments,
    total_collected_this_year,
  };
};

/**
 * Per-month income breakdown for the current year (for charts).
 */
export const getMonthlyIncomeForYear = (year: number): { month: string; total: number }[] => {
  return db.getAllSync<{ month: string; total: number }>(
    `SELECT period_month AS month, COALESCE(SUM(amount), 0) as total
     FROM payments
     WHERE period_year = ?
     GROUP BY period_month
     ORDER BY period_month ASC`,
    [year]
  );
};

/**
 * Top-paying tenants (all-time), limited to N results.
 */
export const getTopTenantsByTotalPaid = (
  limit = 5
): { tenant_id: number; tenant_name: string; total: number }[] => {
  return db.getAllSync<{
    tenant_id: number;
    tenant_name: string;
    total: number;
  }>(
    `SELECT p.tenant_id AS tenant_id,
            t.name AS tenant_name,
            COALESCE(SUM(p.amount), 0) AS total
     FROM payments p
     LEFT JOIN tenants t ON t.id = p.tenant_id
     GROUP BY p.tenant_id
     ORDER BY total DESC
     LIMIT ?`,
    [limit]
  );
};

/**
 * Income by property (current year).
 */
export const getIncomeByProperty = (
  year: number
): { property_id: number; property_name: string; total: number }[] => {
  return db.getAllSync<{
    property_id: number;
    property_name: string;
    total: number;
  }>(
    `SELECT p.id AS property_id,
            p.name AS property_name,
            COALESCE(SUM(pay.amount), 0) AS total
     FROM properties p
     LEFT JOIN tenants t ON t.property_id = p.id
     LEFT JOIN payments pay ON pay.tenant_id = t.id AND pay.period_year = ?
     GROUP BY p.id
     ORDER BY total DESC`,
    [year]
  );
};
