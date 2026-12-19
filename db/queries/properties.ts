// src/db/queries/properties.ts
import { Property, CreatePropertyInput, RunResult } from '../../types';
import { db } from '../database';

export const getAllProperties = (): Property[] =>
  db.getAllSync<Property>('SELECT * FROM properties ORDER BY name');

export const createProperty = (input: CreatePropertyInput): RunResult =>
  db.runSync(
    `INSERT INTO properties (name, address, type, units, rent_amount)
     VALUES (?, ?, ?, ?, ?)`,
    [input.name, input.address, input.type, input.units, input.rent_amount]
  );
