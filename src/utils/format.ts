export function formatPrice(value: number): string {
    return `$${value.toFixed(2)}`;
}
export function formatDate(epochMillis: number): string {
    try {
        return new Date(epochMillis).toLocaleDateString(undefined, {
            year: "numeric",
            month: "short",
            day: "numeric",
        });
    }
    catch {
        return "";
    }
}
export function discountPercentLabel(discount: number | null | undefined): string {
    if (!discount || discount <= 0)
        return "";
    return `-${Math.round(discount)}%`;
}
