export class Meta 
{
    private total: number;
    private perPage: number;
    private currentPage: number;
    private lastPage: number;

    constructor(total: number = 0, perPage: number = 0, currentPage: number = 1) 
    {
        this.total = total;
        this.perPage = perPage;
        this.currentPage = currentPage;
        this.lastPage = perPage === 0 ? 0 : Math.max(Math.ceil(total / perPage), 1);
    }

    getTotal(): number 
    {
        return this.total;
    }

    getPerPage(): number 
    {
        return this.perPage;
    }

    getCurrentPage(): number 
    {
        return this.currentPage;
    }

    getLastPage(): number 
    {
        return this.lastPage;
    }
}