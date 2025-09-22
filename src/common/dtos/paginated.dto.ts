// src/common/pagination/paginated.dto.ts
import { Meta } from '../database/meta';

export class PaginatedDto<T> 
{
    private meta: Meta;
    private items: T[] = [];

    constructor(items: T[], meta: Meta) 
    {
        this.setMeta(meta);
        this.setItems(items);
    }

    private setMeta(meta: Meta) 
    {
        this.meta = meta;
    }

    private setItems(items: T[]) 
    {
        this.items = items;
    }
}
