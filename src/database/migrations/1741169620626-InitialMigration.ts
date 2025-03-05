import { MigrationInterface, QueryRunner } from "typeorm";

export class InitialMigration1741169620626 implements MigrationInterface {
    name = 'InitialMigration1741169620626'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "mobileNumber" DROP NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "user" ALTER COLUMN "mobileNumber" SET NOT NULL`);
    }

}
