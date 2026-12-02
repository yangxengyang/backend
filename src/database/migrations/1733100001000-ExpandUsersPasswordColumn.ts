import { MigrationInterface, QueryRunner } from 'typeorm';

export class ExpandUsersPasswordColumn1733100001000 implements MigrationInterface {
  name = 'ExpandUsersPasswordColumn1733100001000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`Users\`
      MODIFY COLUMN \`Password\` varchar(255) NOT NULL COMMENT 'ລະຫັດຜ່ານ'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`Users\`
      MODIFY COLUMN \`Password\` varchar(50) NOT NULL COMMENT 'ລະຫັດຜ່ານ'
    `);
  }
}

