import { SelectQueryBuilder } from 'typeorm';
import { FilterUserParams } from '../params/filter-user';
import UserEntity from '../../entities/user.entity';

export class FilterUserCriteria {
    static apply(qb: SelectQueryBuilder<UserEntity>, params: FilterUserParams): SelectQueryBuilder<UserEntity> {
        qb.where('user.deletedAt IS NULL');

        if (params.query) {
            qb.andWhere('user.name LIKE :query OR user.username LIKE :query OR user.email LIKE :query', { query: `%${params.query}%` });
        }
        if (typeof params.isAdmin === 'boolean') {
            qb.andWhere('user.isAdmin = :isAdmin', { isAdmin: params.isAdmin });
        }
        if (params.orderBy) {
            qb.orderBy(`user.${params.orderBy}`, params.orderDirection ?? 'DESC');
        }

        return qb;
    }
}