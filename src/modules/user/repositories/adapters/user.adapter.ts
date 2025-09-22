import User from '../../../../modules/user/domain/user';
import UserEntity from '../../../../modules/user/entities/user.entity';

export default class UserAdapter {
    static toEntity(domain: User): UserEntity 
    {
        const entity = new UserEntity();

        Object.assign(entity, {
            id: domain.getId(),
            name: domain.getName(),
            username: domain.getUsername(),
            email: domain.getEmail(),
            passwordHash: domain.getPasswordHash(),
            signature: domain.getSignature() ?? null,
            aboutMe: domain.getAboutMe() ?? null,
            phone: domain.getPhone() ?? null,
            isAdmin: domain.getIsAdmin(),
            isActive: domain.getIsActive(),
            createdTimestamp: domain.getCreatedAt() ?? undefined,
        });

        return entity;
    }

    static toDomain(entity: UserEntity): User 
    {
        return new User(
            entity.id,
            entity.name,
            entity.username,
            entity.email,
            entity.passwordHash,
            entity.isAdmin,
            entity.isActive,
            entity.signature ?? null,
            entity.aboutMe ?? null,
            entity.phone ?? null,
            entity.createdTimestamp,
        );
    }
}
