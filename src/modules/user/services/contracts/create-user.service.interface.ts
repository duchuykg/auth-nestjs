import { UserDto } from "../../dtos/user.dto";
import { CreateUserCommand } from "../../commands/create-user.command";

export const ICREATE_USER_SERVICE = 'ICreateUserService';

export default interface ICreateUserService 
{
    create(command: CreateUserCommand): Promise<UserDto>;
}
