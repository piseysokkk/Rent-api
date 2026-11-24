import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateTenancies1795015625983 implements MigrationInterface {
    name = 'CreateTenancies1795015625983'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "tenancies" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "room_id" uuid NOT NULL, "tenant_id" uuid NOT NULL, "start_date" date NOT NULL, "end_date" date, "rent_cents" integer NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_1bc09e717213c5806a4d855c38a" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_da4375fd2e712998a25af8c6d0" ON "tenancies"  ("room_id") WHERE "end_date" IS NULL`);
        await queryRunner.query(`ALTER TABLE "tenancies" ADD CONSTRAINT "FK_84979be2f7f496f1ecd87066450" FOREIGN KEY ("room_id") REFERENCES "rooms"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "tenancies" ADD CONSTRAINT "FK_cbf50f08621b6228cdb9284edac" FOREIGN KEY ("tenant_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "tenancies" DROP CONSTRAINT "FK_cbf50f08621b6228cdb9284edac"`);
        await queryRunner.query(`ALTER TABLE "tenancies" DROP CONSTRAINT "FK_84979be2f7f496f1ecd87066450"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_da4375fd2e712998a25af8c6d0"`);
        await queryRunner.query(`DROP TABLE "tenancies"`);
    }

}
