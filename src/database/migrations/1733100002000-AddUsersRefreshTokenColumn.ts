import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddUsersRefreshTokenColumn1733100002000
  implements MigrationInterface
{
  name = 'AddUsersRefreshTokenColumn1733100002000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`Users\`
      ADD COLUMN \`RefreshToken\` varchar(255) NULL COMMENT 'ໂທເຄັນສຳລັບຕໍ່ອາຍຸ' AFTER \`Auth\`
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE \`Users\`
      DROP COLUMN \`RefreshToken\`
    `);
  }
}
