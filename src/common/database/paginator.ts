import { Meta } from './meta';

export class Paginator<T> 
{
    private items: T[] = [];
    private meta: Meta;

    constructor(items: T[], total: number, perPage: number, currentPage: number = 1) 
    {
        this.items = items ?? [];
        this.meta = new Meta(total, perPage, currentPage);
    }

    getItems(): T[] 
    {
        return this.items;
    }

    setItems(items: T[]) 
    {
        this.items = items ?? [];
    }

    getMeta(): Meta 
    {
        return this.meta;
    }

    setMeta(meta: Meta) 
    {
        this.meta = meta;
    }

    hasItems(): boolean 
    {
        return Array.isArray(this.items) && this.items.length > 0;
    }
}
