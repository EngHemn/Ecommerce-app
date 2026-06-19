import { create } from "zustand";
import type { Address } from "../models/address";
import * as addressRepo from "../local/addressRepository";
interface AddressState {
    addresses: Address[];
    hydrated: boolean;
    loadAddresses: () => Promise<void>;
    addAddress: (address: Address) => void;
    updateAddress: (address: Address) => void;
    deleteAddress: (address: Address) => void;
    setDefaultAddress: (addressId: string) => void;
    defaultAddress: () => Address | undefined;
}
async function refreshAddresses(set: (partial: Partial<AddressState>) => void): Promise<void> {
    const addresses = await addressRepo.getAllAddresses();
    set({ addresses });
}
export const useAddressStore = create<AddressState>()((set, get) => ({
    addresses: [],
    hydrated: false,
    loadAddresses: async () => {
        const addresses = await addressRepo.getAllAddresses();
        set({ addresses, hydrated: true });
    },
    addAddress: (address) => {
        void (async () => {
            await addressRepo.addAddress(address);
            await refreshAddresses(set);
        })();
    },
    updateAddress: (address) => {
        void (async () => {
            await addressRepo.updateAddress(address);
            await refreshAddresses(set);
        })();
    },
    deleteAddress: (address) => {
        void (async () => {
            await addressRepo.deleteAddress(address.id);
            await refreshAddresses(set);
        })();
    },
    setDefaultAddress: (addressId) => {
        void (async () => {
            await addressRepo.setDefaultAddress(addressId);
            await refreshAddresses(set);
        })();
    },
    defaultAddress: () => get().addresses.find((a) => a.isDefault),
}));
