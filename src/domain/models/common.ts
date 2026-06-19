export type AppError = {
    type: "Generic";
    userMessage: string;
} | {
    type: "NoInternet";
    userMessage: string;
} | {
    type: "CouldNotVerifyFavorite";
    userMessage: string;
};
export const AppErrors = {
    generic(message = "Something went wrong"): AppError {
        return { type: "Generic", userMessage: message };
    },
    noInternet(): AppError {
        return { type: "NoInternet", userMessage: "No internet connection" };
    },
    couldNotVerifyFavorite(): AppError {
        return {
            type: "CouldNotVerifyFavorite",
            userMessage: "Could not verify favorite",
        };
    },
};
export function toAppError(error: unknown): AppError {
    if (error && typeof error === "object" && "type" in error) {
        return error as AppError;
    }
    const message = error instanceof Error ? error.message : "Something went wrong";
    return AppErrors.generic(message);
}
