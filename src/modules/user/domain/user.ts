export default class User
{
    constructor(
        private readonly id: string | undefined,
        private name: string,
        private username: string,
        private email: string,
        private passwordHash: string,
        private isAdmin: boolean = false,
        private isActive: boolean = true,
        private signature?: string | null,
        private aboutMe?: string | null,
        private phone?: string | null,
        private readonly createdAt?: Date,
        private deletedAt?: Date | null,
    ) {}

    // ---- Getter ----
    getId(): string | undefined
    {
        return this.id;
    }

    getName(): string 
    {
        return this.name;
    }

    getUsername(): string 
    {
        return this.username;
    }

    getEmail(): string 
    {
        return this.email;
    }

    getPasswordHash(): string 
    {
        return this.passwordHash;
    }

    getIsAdmin(): boolean 
    {
        return this.isAdmin;
    }

    getIsActive(): boolean 
    {
        return this.isActive;
    }

    getSignature(): string | null | undefined 
    {
        return this.signature;
    }

    getAboutMe(): string | null | undefined 
    {
        return this.aboutMe;
    }

    getPhone(): string | null | undefined 
    {
        return this.phone;
    }

    getCreatedAt(): Date | undefined 
    {
        return this.createdAt;
    }

    setName(name: string): void 
    {
        this.name = name;
    }

    setUsername(username: string): void 
    {
        this.username = username;
    }

    setEmail(email: string): void 
    {
        this.email = email;
    }

    setPasswordHash(passwordHash: string): void 
    {
        this.passwordHash = passwordHash;
    }

    setIsAdmin(isAdmin: boolean): void 
    {
        this.isAdmin = isAdmin;
    }

    setIsActive(isActive: boolean): void 
    {
        this.isActive = isActive;
    }

    setSignature(signature: string | null | undefined): void 
    {
        this.signature = signature;
    }

    setAboutMe(aboutMe: string | null | undefined): void 
    {
        this.aboutMe = aboutMe;
    }

    setPhone(phone: string | null | undefined): void 
    {
        this.phone = phone;
    }

    getDeletedAt(): Date | null | undefined {
        return this.deletedAt;
    }

    setDeletedAt(deletedAt: Date | null | undefined): void {
        this.deletedAt = deletedAt;
    }
}
