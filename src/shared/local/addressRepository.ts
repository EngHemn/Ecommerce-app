import AsyncStorage from "@react-native-async-storage/async-storage";
import { getDatabase } from "./database";
import type { Address } from "../models/address";
const LEGACY_STORAGE_KEY = "@techhiem/addresses";
type AddressRow = {
    id: string;
    label: string;
    full_name: string;
    phone_number: string;
    email: string;
    city: string;
    neighborhood: string;
    street: string;
    building: string;
    is_default: number;
};
function rowToAddress(row: AddressRow): Address {
    return {
        id: row.id,
        label: row.label,
        fullName: row.full_name,
        phoneNumber: row.phone_number,
        email: row.email,
        city: row.city,
        neighborhood: row.neighborhood,
        street: row.street,
        building: row.building,
        isDefault: row.is_default === 1,
    };
}
function uuid(): string {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === "x" ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}
async function readLegacyAddresses(): Promise<Address[]> {
    try {
        const raw = await AsyncStorage.getItem(LEGACY_STORAGE_KEY);
        if (!raw)
            return [];
        const parsed = JSON.parse(raw) as {
            state?: {
                addresses?: Address[];
            };
        };
        return parsed.state?.addresses ?? [];
    }
    catch {
        return [];
    }
}
async function migrateLegacyAddressesIfNeeded(): Promise<void> {
    const db = await getDatabase();
    const count = await db.getFirstAsync<{
        count: number;
    }>("SELECT COUNT(*) AS count FROM addresses");
    if ((count?.count ?? 0) > 0)
        return;
    const legacy = await readLegacyAddresses();
    if (legacy.length === 0)
        return;
    await db.withTransactionAsync(async () => {
        for (const address of legacy) {
            const id = address.id && address.id.length > 0 ? address.id : uuid();
            await db.runAsync(`INSERT INTO addresses (
          id, label, full_name, phone_number, email, city, neighborhood, street, building, is_default
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, id, address.label, address.fullName, address.phoneNumber, address.email, address.city, address.neighborhood, address.street, address.building, address.isDefault ? 1 : 0);
        }
    });
    await AsyncStorage.removeItem(LEGACY_STORAGE_KEY);
}
export async function getAllAddresses(): Promise<Address[]> {
    await migrateLegacyAddressesIfNeeded();
    const db = await getDatabase();
    const rows = await db.getAllAsync<AddressRow>("SELECT * FROM addresses ORDER BY is_default DESC, label ASC");
    return rows.map(rowToAddress);
}
export async function addAddress(address: Address): Promise<void> {
    const db = await getDatabase();
    const id = address.id && address.id.length > 0 ? address.id : uuid();
    await db.withTransactionAsync(async () => {
        const count = await db.getFirstAsync<{
            count: number;
        }>("SELECT COUNT(*) AS count FROM addresses");
        const shouldBeDefault = address.isDefault || (count?.count ?? 0) === 0;
        if (shouldBeDefault) {
            await db.runAsync("UPDATE addresses SET is_default = 0");
        }
        await db.runAsync(`INSERT INTO addresses (
        id, label, full_name, phone_number, email, city, neighborhood, street, building, is_default
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`, id, address.label, address.fullName, address.phoneNumber, address.email, address.city, address.neighborhood, address.street, address.building, shouldBeDefault ? 1 : 0);
    });
}
export async function updateAddress(address: Address): Promise<void> {
    const db = await getDatabase();
    await db.withTransactionAsync(async () => {
        if (address.isDefault) {
            await db.runAsync("UPDATE addresses SET is_default = 0");
        }
        await db.runAsync(`UPDATE addresses SET
        label = ?,
        full_name = ?,
        phone_number = ?,
        email = ?,
        city = ?,
        neighborhood = ?,
        street = ?,
        building = ?,
        is_default = ?
      WHERE id = ?`, address.label, address.fullName, address.phoneNumber, address.email, address.city, address.neighborhood, address.street, address.building, address.isDefault ? 1 : 0, address.id);
    });
}
export async function deleteAddress(addressId: string): Promise<void> {
    const db = await getDatabase();
    await db.runAsync("DELETE FROM addresses WHERE id = ?", addressId);
}
export async function setDefaultAddress(addressId: string): Promise<void> {
    const db = await getDatabase();
    await db.withTransactionAsync(async () => {
        await db.runAsync("UPDATE addresses SET is_default = 0");
        await db.runAsync("UPDATE addresses SET is_default = 1 WHERE id = ?", addressId);
    });
}
