// src/db/queries/tenants.ts
import {
  Tenant,
  TenantWithProperty,
  CreateTenantInput,
  UpdateTenantInput,
  TenantFilter,
  RunResult,
} from '../../types';
import { db } from '../database';

/**
 * Get all tenants (optionally filtered).
 */
export const getAllTenants = (filter?: TenantFilter): TenantWithProperty[] => {
  let sql = `
    SELECT t.*, p.name AS property_name
    FROM tenants t
    LEFT JOIN properties p ON p.id = t.property_id
    WHERE 1 = 1
  `;
  const params: any[] = [];

  if (filter?.property_id !== undefined) {
    sql += ' AND t.property_id = ?';
    params.push(filter.property_id);
  }

  if (filter?.is_active !== undefined) {
    sql += ' AND t.is_active = ?';
    params.push(filter.is_active ? 1 : 0);
  }

  if (filter?.search) {
    sql += ' AND (t.name LIKE ? OR t.phone LIKE ? OR t.email LIKE ?)';
    const term = `%${filter.search}%`;
    params.push(term, term, term);
  }

  sql += ' ORDER BY t.name ASC';

  return db.getAllSync<TenantWithProperty>(sql, params);
};

/**
 * Get a single tenant by id.
 */
export const getTenantById = (id: number): Tenant | null => {
  return db.getFirstSync<Tenant>('SELECT * FROM tenants WHERE id = ?', [id]) ?? null;
};

/**
 * Get all tenants belonging to a specific property.
 */
export const getTenantsByProperty = (propertyId: number): Tenant[] => {
  return db.getAllSync<Tenant>('SELECT * FROM tenants WHERE property_id = ? ORDER BY name ASC', [
    propertyId,
  ]);
};

/**
 * Get only active tenants (used for payment forms).
 */
export const getActiveTenants = (): TenantWithProperty[] => {
  return db.getAllSync<TenantWithProperty>(
    `SELECT t.*, p.name AS property_name
     FROM tenants t
     LEFT JOIN properties p ON p.id = t.property_id
     WHERE t.is_active = 1
     ORDER BY t.name ASC`
  );
};

/**
 * Insert a new tenant.
 */
export const createTenant = (input: CreateTenantInput): RunResult => {
  return db.runSync(
    `INSERT INTO tenants
       (property_id, name, phone, email, lease_start, lease_end,
        rent_amount, deposit, is_active)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.property_id,
      input.name,
      input.phone,
      input.email,
      input.lease_start,
      input.lease_end,
      input.rent_amount,
      input.deposit,
      input.is_active,
    ]
  );
};

/**
 * Update an existing tenant.
 */
export const updateTenant = (input: UpdateTenantInput): RunResult => {
  return db.runSync(
    `UPDATE tenants
     SET property_id = ?, name = ?, phone = ?, email = ?,
         lease_start = ?, lease_end = ?, rent_amount = ?,
         deposit = ?, is_active = ?, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [
      input.property_id,
      input.name,
      input.phone,
      input.email,
      input.lease_start,
      input.lease_end,
      input.rent_amount,
      input.deposit,
      input.is_active,
      input.id,
    ]
  );
};

/**
 * Soft-delete (deactivate) a tenant.
 */
export const deactivateTenant = (id: number): RunResult => {
  return db.runSync(
    `UPDATE tenants
     SET is_active = 0, updated_at = CURRENT_TIMESTAMP
     WHERE id = ?`,
    [id]
  );
};

/**
 * Hard-delete a tenant (cascades to payments via FK).
 */
export const deleteTenant = (id: number): RunResult => {
  return db.runSync('DELETE FROM tenants WHERE id = ?', [id]);
};

/**
 * Count active tenants per property (used in property list).
 */
export const getTenantCountByProperty = (propertyId: number): number => {
  return (
    db.getFirstSync<{ count: number }>(
      'SELECT COUNT(*) as count FROM tenants WHERE property_id = ? AND is_active = 1',
      [propertyId]
    )?.count ?? 0
  );
};
