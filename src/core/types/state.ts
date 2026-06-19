export type AsyncState<T> = {
    readonly data: T | null;
    readonly loading: boolean;
    readonly error: string | null;
};
export type ViewState<T> = AsyncState<T> & {
    readonly isRefetching: boolean;
};
export type UiState = {
    readonly loading: boolean;
    readonly error: string | null;
};
export type ScreenState<T> = ViewState<T> & {
    readonly isEmpty: boolean;
};
export function idle<T>(): AsyncState<T> {
    return { data: null, loading: false, error: null };
}
export function loading<T>(): AsyncState<T> {
    return { data: null, loading: true, error: null };
}
export function success<T>(data: T): AsyncState<T> {
    return { data, loading: false, error: null };
}
export function failure<T>(message: string): AsyncState<T> {
    return { data: null, loading: false, error: message };
}
export function fromQuery<T>(data: T | undefined, isLoading: boolean, isError: boolean, errorMessage = "Something went wrong"): AsyncState<T> {
    if (isLoading)
        return loading<T>();
    if (isError)
        return failure<T>(errorMessage);
    if (data !== undefined)
        return success(data);
    return idle<T>();
}
export function fromKindResult<T>(result: {
    kind: string;
    [key: string]: unknown;
} | undefined, isLoading: boolean, isError: boolean): AsyncState<T> {
    if (isLoading)
        return loading<T>();
    if (isError)
        return failure<T>("Something went wrong");
    if (!result)
        return idle<T>();
    if (result.kind === "Error")
        return failure<T>((result.message as string) ?? "Error");
    if (result.kind === "Success")
        return success(result.data as T);
    if (result.kind === "Offline") {
        const cached = result.cachedData as T | null;
        return cached !== null ? success(cached) : idle<T>();
    }
    return idle<T>();
}
