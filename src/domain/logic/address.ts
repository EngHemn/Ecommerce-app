import type { Address } from "../models/address";
export function validateAddressFields(address: Address): Record<string, string | undefined> {
    const errors: Record<string, string | undefined> = {};
    if (!address.label.trim())
        errors.label = "Label is required";
    if (!address.fullName.trim())
        errors.fullName = "Full name is required";
    if (!address.phoneNumber.trim())
        errors.phoneNumber = "Phone number is required";
    if (!address.email.trim())
        errors.email = "Email is required";
    if (!address.city.trim())
        errors.city = "City is required";
    if (!address.neighborhood.trim())
        errors.neighborhood = "Neighborhood is required";
    if (!address.street.trim())
        errors.street = "Street is required";
    if (!address.building.trim())
        errors.building = "Building is required";
    return errors;
}
