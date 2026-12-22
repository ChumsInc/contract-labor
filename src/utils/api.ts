import type {ErrorResponse} from "chums-types";

export function isErrorResponse<T = unknown>(arg: T|ErrorResponse|null): arg is ErrorResponse {
    return (arg as ErrorResponse)?.error !== undefined;
}
