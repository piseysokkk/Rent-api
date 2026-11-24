import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateBillsAndPayments1795398818254 implements MigrationInterface {
    name = 'CreateBillsAndPayments1795398818254'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."payments_method_enum" AS ENUM('CASH', 'ABA', 'KHQR')`);
        await queryRunner.query(`CREATE TABLE "payments" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "bill_id" uuid NOT NULL, "amount_cents" integer NOT NULL, "method" "public"."payments_method_enum" NOT NULL, "receipt_url" character varying, "paid_at" TIMESTAMP WITH TIME ZONE NOT NULL, "created_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_197ab7af18c93fbb0c9b28b4a59" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."bills_status_enum" AS ENUM('UNPAID', 'PARTIAL', 'PAID')`);
        await queryRunner.query(`CREATE TABLE "bills" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "tenancy_id" uuid NOT NULL, "month" date NOT NULL, "rent_cents" integer NOT NULL, "electricity_cents" integer NOT NULL DEFAULT '0', "water_cents" integer NOT NULL DEFAULT '0', "total_cents" integer NOT NULL, "due_date" date NOT NULL, "status" "public"."bills_status_enum" NOT NULL DEFAULT 'UNPAID', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_a56215dfcb525755ec832cc80b7" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE UNIQUE INDEX "IDX_52232596a25e9967f1f1faf7e3" ON "bills"  ("tenancy_id", "month") `);
        await queryRunner.query(`ALTER TABLE "payments" ADD CONSTRAINT "FK_66f88f551e1a401fd8f84eb8bc5" FOREIGN KEY ("bill_id") REFERENCES "bills"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "bills" ADD CONSTRAINT "FK_1b12c731543b761a521fa1ebc59" FOREIGN KEY ("tenancy_id") REFERENCES "tenancies"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "bills" DROP CONSTRAINT "FK_1b12c731543b761a521fa1ebc59"`);
        await queryRunner.query(`ALTER TABLE "payments" DROP CONSTRAINT "FK_66f88f551e1a401fd8f84eb8bc5"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_52232596a25e9967f1f1faf7e3"`);
        await queryRunner.query(`DROP TABLE "bills"`);
        await queryRunner.query(`DROP TYPE "public"."bills_status_enum"`);
        await queryRunner.query(`DROP TABLE "payments"`);
        await queryRunner.query(`DROP TYPE "public"."payments_method_enum"`);
    }

}
