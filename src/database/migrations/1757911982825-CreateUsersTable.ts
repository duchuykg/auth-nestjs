import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUsersTable1757911982825 implements MigrationInterface {
    name = 'CreateUsersTable1757911982825'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            CREATE TABLE "users" (
                "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
                "name" character varying(100) NOT NULL,
                "username" character varying(100) NOT NULL,
                "email" character varying(150) NOT NULL,
                "password_hash" character varying(255) NOT NULL,
                "signature" character varying(255),
                "about_me" text,
                "phone" character varying(20),
                "is_admin" boolean NOT NULL DEFAULT false,
                "is_active" boolean NOT NULL DEFAULT true,
                "created_timestamp" TIMESTAMP NOT NULL DEFAULT now(),
                "deleted_at" TIMESTAMP,
                CONSTRAINT "UQ_fe0bb3f6520ee0469504521e710" UNIQUE ("username"),
                CONSTRAINT "UQ_97672ac88f789774dd47f7c8be3" UNIQUE ("email"),
                CONSTRAINT "PK_a3ffb1c0c8416b9fc6f907b7433" PRIMARY KEY ("id")
            )
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`
            DROP TABLE "users"
        `);
    }
}