import { TokenDto } from "../dtos/token.dto";
import { LoginCommand } from "../../commands/login.command";
import { RegisterCommand } from "../../commands/register.command";

export const IAUTH_SERVICE = 'IAuthService';

export default interface IAuthService 
{
    register(command: RegisterCommand);

    login(command: LoginCommand): Promise<TokenDto>;
}
