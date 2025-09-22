import User from "../domain/user";
import { FilterUserParams } from "./params/filter-user";
import { Paginator } from "src/common/database/paginator";

export const IUSER_REPOSITORY = 'IUserRepository';

export default interface IUserRepository
{
    filter(params: FilterUserParams): Promise<Paginator<User>>;

    create(user: User): Promise<User>;

    findByEmail(email: string): Promise<User | null>;
}