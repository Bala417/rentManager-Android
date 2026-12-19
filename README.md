[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

# Rent Manager - Offline React Native Expo App

A fully offline rent management application built with React Native, Expo, TypeScript, and SQLite. Perfect for landlords and property managers who need to track tenants, properties, and rent payments without requiring an internet connection.

## 📱 Features

- **100% Offline** - All data stored locally using Expo SQLite
- **Type-Safe** - Built entirely with TypeScript
- **Reusable Components** - Modular React Native components
- **Property Management** - Track multiple properties and units
- **Tenant Management** - Store tenant information and lease details
- **Rent Tracking** - Record rent payments and track dues
- **Payment History** - View complete payment history per tenant
- **Reports** - Generate monthly/yearly rent collection reports
- **Dark Mode Support** - Automatic theme switching

## 🛠️ Tech Stack

| Technology       | Purpose              |
| ---------------- | -------------------- |
| React Native     | Mobile framework     |
| Expo             | Development platform |
| TypeScript       | Type safety          |
| Expo SQLite      | Local database       |
| React Navigation | Screen navigation    |
| Zustand          | State management     |
| React Hook Form  | Form handling        |
| Zod              | Validation           |

## 📋 Prerequisites

- Node.js (v18 or later)
- npm
- Expo Go app (for testing on physical device)
- Android Studio / Xcode (for emulators)

## 🚀 Installation

```bash
# Clone the repository
git clone https://github.com/Bala417/rentManager-Android.git
cd renManager-Android

# Install dependencies
npm install

# Start the development server
npm run dev
```

## 📁 Project Structure

```
rent-manager/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Input.tsx
│   │   │   ├── Modal.tsx
│   │   │   ├── EmptyState.tsx
│   │   │   └── LoadingSpinner.tsx
│   │   ├── property/
│   │   │   ├── PropertyCard.tsx
│   │   │   └── PropertyForm.tsx
│   │   ├── tenant/
│   │   │   ├── TenantCard.tsx
│   │   │   └── TenantForm.tsx
│   │   └── payment/
│   │       ├── PaymentCard.tsx
│   │       └── PaymentForm.tsx
│   ├── db/
│   │   ├── database.ts      # SQLite initialization
│   │   ├── migrations.ts    # Schema migrations
│   │   └── queries/
│   │       ├── properties.ts
│   │       ├── tenants.ts
│   │       └── payments.ts
│   ├── screens/
│   │   ├── DashboardScreen.tsx
│   │   ├── PropertiesScreen.tsx
│   │   ├── PropertyDetailScreen.tsx
│   │   ├── TenantsScreen.tsx
│   │   ├── TenantDetailScreen.tsx
│   │   ├── PaymentsScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── navigation/
│   │   ├── AppNavigator.tsx
│   │   └── types.ts
│   ├── hooks/
│   │   ├── useProperties.ts
│   │   ├── useTenants.ts
│   │   └── usePayments.ts
│   ├── store/
│   │   └── useAppStore.ts
│   ├── types/
│   │   └── index.ts
│   ├── utils/
│   │   ├── formatters.ts
│   │   └── validators.ts
│   └── theme/
│       ├── colors.ts
│       └── spacing.ts
├── assets/
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

## 🗄️ Database Schema

### Properties Table

```sql
CREATE TABLE IF NOT EXISTS properties (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  type TEXT NOT NULL,
  units INTEGER DEFAULT 1,
  rent_amount REAL NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
```

### Tenants Table

```sql
CREATE TABLE IF NOT EXISTS tenants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  property_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  lease_start TEXT NOT NULL,
  lease_end TEXT NOT NULL,
  rent_amount REAL NOT NULL,
  deposit REAL DEFAULT 0,
  is_active INTEGER DEFAULT 1,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (property_id) REFERENCES properties(id) ON DELETE CASCADE
);
```

### Payments Table

```sql
CREATE TABLE IF NOT EXISTS payments (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tenant_id INTEGER NOT NULL,
  amount REAL NOT NULL,
  payment_date TEXT NOT NULL,
  period_month TEXT NOT NULL,
  period_year INTEGER NOT NULL,
  method TEXT DEFAULT 'cash',
  notes TEXT,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (tenant_id) REFERENCES tenants(id) ON DELETE CASCADE
);
```

## 🔧 Usage

### Database Initialization

```typescript
// src/db/database.ts
import * as SQLite from 'expo-sqlite';

export const db = SQLite.openDatabaseSync('rentmanager.db');

export const initDatabase = () => {
  db.execSync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS properties (...);
    CREATE TABLE IF NOT EXISTS tenants (...);
    CREATE TABLE IF NOT EXISTS payments (...);
  `);
};
```

### Example Query

```typescript
// src/db/queries/properties.ts
import { db } from '../database';
import { Property } from '../../types';

export const getAllProperties = (): Property[] => {
  return db.getAllSync<Property>('SELECT * FROM properties ORDER BY name');
};

export const createProperty = (property: Omit<Property, 'id'>): number => {
  const result = db.runSync(
    `INSERT INTO properties (name, address, type, units, rent_amount) 
     VALUES (?, ?, ?, ?, ?)`,
    [property.name, property.address, property.type, property.units, property.rent_amount]
  );
  return result.lastInsertRowId;
};
```

### Using Reusable Components

```tsx
import { Button } from '@/components/common/Button';
import { Input } from '@/components/common/Input';
import { Card } from '@/components/common/Card';

<Card>
  <Input
    label="Property Name"
    placeholder="Enter property name"
    value={name}
    onChangeText={setName}
  />
  <Button title="Save" onPress={handleSave} variant="primary" />
</Card>;
```

## 📱 Screens Overview

- **Dashboard** - Overview of properties, active tenants, monthly income, and pending payments
- **Properties** - List, add, edit, and delete properties
- **Property Detail** - View property details and associated tenants
- **Tenants** - List all tenants with search and filter
- **Tenant Detail** - View tenant info, lease status, and payment history
- **Payments** - Record new payments and view all transactions
- **Settings** - App preferences and data export

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm test -- --coverage
```

## 📦 Building for Production

```bash
# Android
npx expo build:android

# iOS
npx expo build:ios

# Or using EAS
eas build --platform all
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Expo Documentation](https://docs.expo.dev/)
- [Expo SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/)
- [React Native Reusable Components Guide](https://reactnative.dev/docs/design)

## 📞 Support

For issues and questions, please open an issue on GitHub or contact the maintainers.

---

**Made with ❤️ using React Native & Expo**
