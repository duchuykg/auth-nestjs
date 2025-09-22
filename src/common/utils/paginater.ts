import { DEFAULT_LIMIT, DEFAULT_PAGE, MAX_LIMIT } from "../constants/query.constant";

export function normalizePagination(page?: number, limit?: number)
{
    const normalizedPage = Math.max(1, Number(page ?? DEFAULT_PAGE));
    const limitRaw = Number(limit ?? DEFAULT_LIMIT);
    const normalizedLimit = Math.max(1, Math.min(MAX_LIMIT, limitRaw));
    const skip = (normalizedPage - 1) * normalizedLimit;
    const take = normalizedLimit;

    return { page: normalizedPage, limit: normalizedLimit, skip, take };
}
