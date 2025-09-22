import { TokenDto } from "../dtos/token.dto";
import { SignTokenCommand } from "../../commands/sign-token.command";

export const ITOKEN_MANAGER = 'ITokenManager';

export default interface ITokenManager
{
    signAccessToken(command: SignTokenCommand): TokenDto;
}