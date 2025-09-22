import { FilterUserCommand } from "../../commands/filter-user.command";
import { DEFAULT_LIMIT, DEFAULT_ORDER, DEFAULT_PAGE, DEFAULT_SORT_FIELD } from "src/common/constants/query.constant";

export class FilterUserParams 
{
    query?: string;
    isAdmin?: boolean;
    page: number = 1;
    limit: number = 20;
    orderBy: string = DEFAULT_SORT_FIELD;
    orderDirection?: "ASC" | "DESC" | undefined;

    constructor(params: Partial<FilterUserParams> = {}) 
    {
        Object.assign(this, {
            page: DEFAULT_PAGE,
            limit: DEFAULT_LIMIT,
            orderBy: DEFAULT_SORT_FIELD,
            orderDirection: DEFAULT_ORDER,
            ...params,
        });
    }

    static createFromCommand(command: FilterUserCommand): FilterUserParams 
    {
        return new FilterUserParams({
            query: command.query,
            isAdmin: command.isAdmin ?? undefined,
            page: command.page,
            limit: command.limit,
            orderBy: command.orderBy ?? DEFAULT_SORT_FIELD,
            orderDirection: command.orderDirection ?? DEFAULT_ORDER,
        });
    }
}