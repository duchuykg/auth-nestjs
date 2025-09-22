import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity({ name: 'users' })
export default class UserEntity
{
    @PrimaryGeneratedColumn('uuid')
    public id: string;

    @Column({ name: 'name', type: 'varchar', length: 100 })
    public name: string;

    @Column({ name: 'username', type: 'varchar', length: 100, unique: true })
    public username: string;

    @Column({ name: 'email', type: 'varchar', length: 150, unique: true })
    public email: string;

    @Column({ name: 'password_hash', type: 'varchar', length: 255 })
    public passwordHash: string;

    @Column({ name: 'signature', type: 'varchar', length: 255, nullable: true })
    public signature: string;

    @Column({ name: 'about_me', type: 'text', nullable: true })
    public aboutMe: string;

    @Column({ name: 'phone', type: 'varchar', length: 20, nullable: true })
    public phone: string;

    @Column({ name: 'is_admin', type: 'boolean', default: false })
    public isAdmin: boolean;

    @Column({ name: 'is_active', type: 'boolean', default: true })
    public isActive: boolean;

    @CreateDateColumn({ name: 'created_timestamp' })
    public createdTimestamp: Date;

    @Column({ name: 'deleted_at', type: 'timestamp', nullable: true })
    public deletedAt: Date | null;
}