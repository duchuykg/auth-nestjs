import User from "../domain/user";

export class AuthDto 
{
    public id: string = '';
    public name: string = '';
    public username: string = '';
    public email: string = '';
    public passwordHash: string = '';

    constructor(
        id: string = '',
        name: string = '',
        username: string = '',
        email: string = '',
        passwordHash: string = ''
    ) {
        this.id = id;
        this.name = name;
        this.username = username;
        this.email = email;
        this.passwordHash = passwordHash;
    }

    public static create(user: User): AuthDto 
    {
        return new AuthDto(
            user.getId(),
            user.getName(),
            user.getUsername(),
            user.getEmail(),
            user.getPasswordHash()
        );
    }
}
