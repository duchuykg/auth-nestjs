import { AuthDto } from "../../dtos/auth.dto";
import { UserDto } from "../../dtos/user.dto";
import { PaginatedDto } from "src/common/dtos/paginated.dto";
import { FilterUserCommand } from "../../commands/filter-user.command";

export const IGET_USER_SERVICE = 'IGetUserService';

export default interface IGetUserService
{
    getAll(command: FilterUserCommand): Promise<PaginatedDto<UserDto>>;

    findByEmail(email: string): Promise<AuthDto | null>;
}
