import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateRooms1795014522298 implements MigrationInterface {
    name = 'CreateRooms1795014522298'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "rooms" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "name" character varying NOT NULL, "monthly_rent_cents" integer NOT NULL, "landlord_id" uuid NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_0368a2d7c215f2d0458a54933f2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_11343404c9c6dcae5b317379f1" ON "rooms"  ("landlord_id", "name") `);
        await queryRunner.query(`ALTER TABLE "rooms" ADD CONSTRAINT "FK_b784fc2a098c4fc40a8837e5891" FOREIGN KEY ("landlord_id") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "rooms" DROP CONSTRAINT "FK_b784fc2a098c4fc40a8837e5891"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_11343404c9c6dcae5b317379f1"`);
        await queryRunner.query(`DROP TABLE "rooms"`);
    }

}
