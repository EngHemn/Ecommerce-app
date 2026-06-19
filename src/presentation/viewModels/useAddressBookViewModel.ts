import { useEffect, useState } from "react";
import { Keyboard, Platform } from "react-native";
import { useAddressStore } from "../store/index";
import { validateAddressFields } from "../../domain/usecases/address.usecase";
import type { Address } from "../../domain/models/address";
const EMPTY_ADDRESS: Address = {
    id: "",
    label: "",
    fullName: "",
    phoneNumber: "",
    email: "",
    city: "",
    neighborhood: "",
    street: "",
    building: "",
    isDefault: false,
};
export type AddressBookViewState = {
    readonly addresses: Address[];
    readonly draft: Address;
    readonly errors: Record<string, string | undefined>;
    readonly editing: Address | null;
    readonly isOpen: boolean;
    readonly keyboardVisible: boolean;
    readonly keyboardHeight: number;
};
export type AddressBookViewModelActions = {
    readonly openAdd: () => void;
    readonly openEdit: (address: Address) => void;
    readonly closeModal: () => void;
    readonly updateDraft: (patch: Partial<Address>) => void;
    readonly saveAddress: () => void;
    readonly deleteAddress: (address: Address) => void;
    readonly setDefault: (id: string) => void;
};
export function useAddressBookViewModel(): {
    state: AddressBookViewState;
    actions: AddressBookViewModelActions;
} {
    const addresses = useAddressStore((s) => s.addresses);
    const addAddress = useAddressStore((s) => s.addAddress);
    const updateAddress = useAddressStore((s) => s.updateAddress);
    const deleteAddress = useAddressStore((s) => s.deleteAddress);
    const setDefaultAddress = useAddressStore((s) => s.setDefaultAddress);
    const [editing, setEditing] = useState<Address | null>(null);
    const [draft, setDraft] = useState<Address>(EMPTY_ADDRESS);
    const [errors, setErrors] = useState<Record<string, string | undefined>>({});
    const [isOpen, setIsOpen] = useState(false);
    const [keyboardVisible, setKeyboardVisible] = useState(false);
    const [keyboardHeight, setKeyboardHeight] = useState(0);
    useEffect(() => {
        const showEvent = Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow";
        const hideEvent = Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide";
        const showSub = Keyboard.addListener(showEvent, (e) => {
            setKeyboardVisible(true);
            setKeyboardHeight(e.endCoordinates.height);
        });
        const hideSub = Keyboard.addListener(hideEvent, () => {
            setKeyboardVisible(false);
            setKeyboardHeight(0);
        });
        return () => {
            showSub.remove();
            hideSub.remove();
        };
    }, []);
    const openAdd = (): void => {
        setEditing(null);
        setDraft(EMPTY_ADDRESS);
        setErrors({});
        setIsOpen(true);
    };
    const openEdit = (address: Address): void => {
        setEditing(address);
        setDraft(address);
        setErrors({});
        setIsOpen(true);
    };
    const closeModal = (): void => setIsOpen(false);
    const updateDraft = (patch: Partial<Address>): void => setDraft((d) => ({ ...d, ...patch }));
    const saveAddress = (): void => {
        const validation = validateAddressFields(draft);
        const hasErrors = Object.values(validation).some(Boolean);
        if (hasErrors) {
            setErrors(validation);
            return;
        }
        if (editing)
            updateAddress(draft);
        else
            addAddress(draft);
        setIsOpen(false);
    };
    return {
        state: { addresses, draft, errors, editing, isOpen, keyboardVisible, keyboardHeight },
        actions: {
            openAdd,
            openEdit,
            closeModal,
            updateDraft,
            saveAddress,
            deleteAddress,
            setDefault: setDefaultAddress,
        },
    };
}
