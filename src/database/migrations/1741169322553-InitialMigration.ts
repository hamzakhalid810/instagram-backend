import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1741169322553 implements MigrationInterface {
    name = 'InitialMigration1741169322553'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "lastName" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "lastName" SET NOT NULL`);
    }

}
