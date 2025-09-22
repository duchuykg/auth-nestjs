import User from "../domain/user";
import { Injectable } from '@nestjs/common';
import Entity from "../entities/user.entity";
import { DataSource, Repository } from 'typeorm';
import UserAdapter from "./adapters/user.adapter";
import { FindOptionsWhere, IsNull } from 'typeorm';
import { InjectDataSource } from '@nestjs/typeorm';
import { FilterUserParams } from './params/filter-user';
import { Paginator } from 'src/common/database/paginator';
import IUserRepository from './user.repository.interface';
import { normalizePagination } from 'src/common/utils/paginater';
import { FilterUserCriteria } from "./criteria/filter-user.criteria";

@Injectable()
export class UserRepository implements IUserRepository
{
    private readonly repository: Repository<Entity>;

    constructor(
        @InjectDataSource() private readonly dataSource: DataSource,
    ) {
        this.repository = this.dataSource.getRepository(Entity);
    }

    public async filter(params: FilterUserParams): Promise<Paginator<User>>
    {
        const { page, limit, skip } = normalizePagination(params.page, params.limit);

        const query = this.repository.createQueryBuilder('user');
        FilterUserCriteria.apply(query, params);

        const [users, total] = await query.skip(skip).take(limit).getManyAndCount();

        // const where = FilterUserCriteria.build(params);

        // const [users, total] = await this.repository.findAndCount({ 
        //     skip, 
        //     take, 
        //     where
        // });

        return new Paginator<User>(
            users.map(user => UserAdapter.toDomain(user)), 
            total, 
            limit,
            page
        );
    }

    public async create(user: User): Promise<User>
    {
        const saved = await this.repository.save(
            UserAdapter.toEntity(user)
        );

        return UserAdapter.toDomain(saved);
    }

    public async findByEmail(email: string): Promise<User | null>
    {
        const user = await this.repository.findOne({
            where: { email, deletedAt: IsNull() },
        });
        
        return user ? UserAdapter.toDomain(user) : null;
    }
}