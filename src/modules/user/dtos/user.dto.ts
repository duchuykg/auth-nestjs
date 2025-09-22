import User from "../domain/user";

export class UserDto 
{
    public id: string = '';
    public name: string = '';
    public username: string = '';
    public email: string = '';
    public signature?: string | null;
    public aboutMe?: string | null;
    public phone?: string | null;
    public isAdmin: boolean = false;
    public isActive: boolean = true;
    public createdAt: Date;

    constructor(
        id: string = '',
        name: string = '',
        username: string = '',
        email: string = '',
        signature?: string | null,
        aboutMe?: string | null,
        phone?: string | null,
        isAdmin: boolean = false,
        isActive: boolean = true,
        createdAt: Date = new Date()
    ) {
        this.id = id;
        this.name = name;
        this.username = username;
        this.email = email;
        this.signature = signature;
        this.aboutMe = aboutMe;
        this.phone = phone;
        this.isAdmin = isAdmin;
        this.isActive = isActive;
        this.createdAt = createdAt;
    }

    public static create(user: User): UserDto 
    {
        return new UserDto(
            user.getId(),
            user.getName(),
            user.getUsername(),
            user.getEmail(),
            user.getSignature(),
            user.getAboutMe(),
            user.getPhone(),
            user.getIsAdmin(),
            user.getIsActive(),
            user.getCreatedAt()!
        );
    }
}
