// src/types/index.ts

// ============================================================
// Core Entity Types (mirror the SQLite schema)
// ============================================================

/**
 * Property — a building / unit being rented out.
 * Mirrors the `properties` table.
 */
export interface Property {
  id: number;
  name: string;
  address: string;
  /** e.g. 'apartment' | 'house' | 'shop' | 'office' */
  type: PropertyType;
  units: number;
  rent_amount: number;
  created_at: string;
  updated_at: string;
}

export type PropertyType = 'apartment' | 'house' | 'shop' | 'office' | 'other';

/**
 * Tenant — a person renting a property.
 * Mirrors the `tenants` table.
 */
export interface Tenant {
  id: number;
  property_id: number;
  name: string;
  phone: string;
  email: string | null;
  lease_start: string; // ISO date string (YYYY-MM-DD)
  lease_end: string; // ISO date string (YYYY-MM-DD)
  rent_amount: number;
  deposit: number;
  is_active: number; // 1 = active, 0 = inactive (SQLite has no boolean)
  created_at: string;
  updated_at: string;
}

/**
 * Payment — a rent payment record.
 * Mirrors the `payments` table.
 */
export interface Payment {
  id: number;
  tenant_id: number;
  amount: number;
  payment_date: string; // ISO date string
  period_month: string; // '01'..'12'
  period_year: number;
  method: PaymentMethod;
  notes: string | null;
  created_at: string;
}

export type PaymentMethod = 'cash' | 'bank' | 'mobile' | 'card' | 'other';

// ============================================================
// Input / DTO Types (for creating & updating — no id / timestamps)
// ============================================================

export type CreatePropertyInput = Omit<Property, 'id' | 'created_at' | 'updated_at'>;
export type UpdatePropertyInput = Property;

export type CreateTenantInput = Omit<Tenant, 'id' | 'created_at' | 'updated_at'>;
export type UpdateTenantInput = Tenant;

export type CreatePaymentInput = Omit<Payment, 'id' | 'created_at'>;
export type UpdatePaymentInput = Payment;

// ============================================================
// Joined / View Types (results of SQL JOINs)
// ============================================================

/** Property with its tenants attached — used in PropertyDetailScreen. */
export interface PropertyWithTenants extends Property {
  tenants: Tenant[];
}

/** Payment joined with the tenant's name — used in PaymentsScreen. */
export interface PaymentWithTenant extends Payment {
  tenant_name: string;
  property_name: string;
}

/** Tenant with its property name — used in TenantsScreen. */
export interface TenantWithProperty extends Tenant {
  property_name: string;
}

/** Dashboard summary statistics. */
export interface DashboardStats {
  total_properties: number;
  total_units: number;
  active_tenants: number;
  monthly_income: number;
  pending_payments: number;
  total_collected_this_year: number;
}

// ============================================================
// Form Types (React Hook Form + Zod)
// ============================================================

export interface PropertyFormData {
  name: string;
  address: string;
  type: PropertyType;
  units: string; // kept as string for TextInput, parsed on submit
  rent_amount: string; // kept as string for TextInput
}

export interface TenantFormData {
  property_id: string;
  name: string;
  phone: string;
  email: string;
  lease_start: string;
  lease_end: string;
  rent_amount: string;
  deposit: string;
  is_active: boolean;
}

export interface PaymentFormData {
  tenant_id: string;
  amount: string;
  payment_date: string;
  period_month: string;
  period_year: string;
  method: PaymentMethod;
  notes: string;
}

// ============================================================
// Navigation Types (Expo Router)
// ============================================================

/** Route params for dynamic routes. */
export interface PropertyDetailParams {
  id: string; // Expo Router passes params as strings
}

export interface TenantDetailParams {
  id: string;
}

// ============================================================
// Filter / Query Types
// ============================================================

export interface PaymentFilter {
  tenant_id?: number;
  period_month?: string;
  period_year?: number;
  method?: PaymentMethod;
  date_from?: string;
  date_to?: string;
}

export interface TenantFilter {
  property_id?: number;
  is_active?: boolean;
  search?: string;
}

export type SortOrder = 'asc' | 'desc';

// ============================================================
// Store Types (Zustand)
// ============================================================

export interface AppState {
  // Data
  properties: Property[];
  tenants: Tenant[];
  payments: Payment[];
  dashboardStats: DashboardStats | null;

  // UI state
  isDarkMode: boolean;
  isLoading: boolean;
  selectedPropertyId: number | null;

  // Property actions
  loadProperties: () => void;
  addProperty: (input: CreatePropertyInput) => void;
  updateProperty: (input: UpdatePropertyInput) => void;
  deleteProperty: (id: number) => void;

  // Tenant actions
  loadTenants: () => void;
  addTenant: (input: CreateTenantInput) => void;
  updateTenant: (input: UpdateTenantInput) => void;
  deleteTenant: (id: number) => void;

  // Payment actions
  loadPayments: () => void;
  addPayment: (input: CreatePaymentInput) => void;
  updatePayment: (input: UpdatePaymentInput) => void;
  deletePayment: (id: number) => void;

  // Stats
  loadDashboardStats: () => void;

  // UI actions
  setSelectedPropertyId: (id: number | null) => void;
  toggleDarkMode: () => void;
  setLoading: (loading: boolean) => void;
}

// ============================================================
// Reusable Component Prop Types
// ============================================================

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export interface InputProps {
  label?: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: string;
  keyboardType?: 'default' | 'numeric' | 'email-address' | 'phone-pad';
  secureTextEntry?: boolean;
  multiline?: boolean;
  editable?: boolean;
  required?: boolean;
}

export interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: object;
}

export interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface ModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

export interface LoadingSpinnerProps {
  size?: 'small' | 'large';
  color?: string;
  fullScreen?: boolean;
}

// ============================================================
// Database Migration Type
// ============================================================

export interface Migration {
  version: number;
  up: (db: any) => void;
}

// ============================================================
// Utility Types
// ============================================================

/** Generic result from a SQLite run() — lastInsertRowId & changes. */
export interface RunResult {
  lastInsertRowId: number;
  changes: number;
}

/** API-like response wrapper for query functions. */
export interface QueryResult<T> {
  data: T | null;
  error: string | null;
  success: boolean;
}

export interface QueryListResult<T> {
  data: T[];
  error: string | null;
  success: boolean;
}
