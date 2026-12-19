// src/store/useAppStore.ts
import { create } from 'zustand';
import {
  AppState,
  CreatePropertyInput,
  UpdatePropertyInput,
  CreateTenantInput,
  UpdateTenantInput,
  CreatePaymentInput,
  UpdatePaymentInput,
} from '../types';
import * as propertyQueries from '../db/queries/properties';
import * as tenantQueries from '../db/queries/tenants';
import * as paymentQueries from '../db/queries/payments';
import { getDashboardStats } from '../db/queries/stats';

export const useAppStore = create<AppState>((set, get) => ({
  // ---- Data ----
  properties: [],
  tenants: [],
  payments: [],
  dashboardStats: null,

  // ---- UI state ----
  isDarkMode: false,
  isLoading: false,
  selectedPropertyId: null,

  // ---- Property actions ----
  loadProperties: () => {
    const properties = propertyQueries.getAllProperties();
    set({ properties });
  },
  addProperty: (input: CreatePropertyInput) => {
    propertyQueries.createProperty(input);
    get().loadProperties();
  },
  updateProperty: (input: UpdatePropertyInput) => {
    // propertyQueries.updateProperty(input);
    get().loadProperties();
  },
  deleteProperty: (id: number) => {
    // propertyQueries.deleteProperty(id);
    get().loadProperties();
  },

  // ---- Tenant actions ----
  loadTenants: () => {
    const tenants = tenantQueries.getAllTenants();
    set({ tenants });
  },
  addTenant: (input: CreateTenantInput) => {
    tenantQueries.createTenant(input);
    get().loadTenants();
  },
  updateTenant: (input: UpdateTenantInput) => {
    tenantQueries.updateTenant(input);
    get().loadTenants();
  },
  deleteTenant: (id: number) => {
    tenantQueries.deleteTenant(id);
    get().loadTenants();
  },

  // ---- Payment actions ----
  loadPayments: () => {
    const payments = paymentQueries.getAllPayments();
    set({ payments });
  },
  addPayment: (input: CreatePaymentInput) => {
    paymentQueries.createPayment(input);
    get().loadPayments();
  },
  updatePayment: (input: UpdatePaymentInput) => {
    paymentQueries.updatePayment(input);
    get().loadPayments();
  },
  deletePayment: (id: number) => {
    paymentQueries.deletePayment(id);
    get().loadPayments();
  },

  // ---- Stats ----
  loadDashboardStats: () => {
    const dashboardStats = getDashboardStats();
    set({ dashboardStats });
  },

  // ---- UI actions ----
  setSelectedPropertyId: (id: number | null) => set({ selectedPropertyId: id }),
  toggleDarkMode: () => set((state) => ({ isDarkMode: !state.isDarkMode })),
  setLoading: (loading: boolean) => set({ isLoading: loading }),
}));
