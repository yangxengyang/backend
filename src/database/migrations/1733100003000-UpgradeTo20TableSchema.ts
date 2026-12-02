import { MigrationInterface, QueryRunner } from 'typeorm';

export class UpgradeTo20TableSchema1733100003000 implements MigrationInterface {
  name = 'UpgradeTo20TableSchema1733100003000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1. Create Role table
    await queryRunner.query(`
      CREATE TABLE \`Role\` (
        \`RoleID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດສິດ',
        \`RoleName\` varchar(50) NOT NULL COMMENT 'ຊື່ສິດ',
        \`Description\` varchar(255) NULL COMMENT 'ລາຍລະອຽດສິດ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`RoleID\`),
        UNIQUE KEY \`UQ_Role_RoleName\` (\`RoleName\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນສິດຜູ້ໃຊ້'
    `);

    // 2. Create UserRole junction table (Users <-> Role)
    await queryRunner.query(`
      CREATE TABLE \`UserRole\` (
        \`UserRoleID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດກຳນົດສິດຜູ້ໃຊ້',
        \`UserID\` varchar(10) NOT NULL COMMENT 'ລະຫັດຜູ້ໃຊ້',
        \`RoleID\` int NOT NULL COMMENT 'ລະຫັດສິດ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`UserRoleID\`),
        UNIQUE KEY \`UQ_UserRole_User_Role\` (\`UserID\`, \`RoleID\`),
        CONSTRAINT \`FK_UserRole_Users\` FOREIGN KEY (\`UserID\`) REFERENCES \`Users\` (\`UserID\`),
        CONSTRAINT \`FK_UserRole_Role\` FOREIGN KEY (\`RoleID\`) REFERENCES \`Role\` (\`RoleID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງກຳນົດສິດໃຫ້ຜູ້ໃຊ້'
    `);

    // 3. Seed default roles and migrate any existing Users.Auth values into Role + UserRole
    await queryRunner.query(`
      INSERT IGNORE INTO \`Role\` (\`RoleName\`, \`Description\`)
      VALUES
        ('Admin', 'ຜູ້ດູແລລະບົບ'),
        ('Teacher', 'ອາຈານສອນ'),
        ('Staff', 'ພະນັກງານວິຊາການ / ການເງິນ')
    `);

    await queryRunner.query(`
      INSERT IGNORE INTO \`Role\` (\`RoleName\`)
      SELECT DISTINCT \`Auth\` FROM \`Users\` WHERE \`Auth\` IS NOT NULL AND \`Auth\` <> ''
    `);

    await queryRunner.query(`
      INSERT IGNORE INTO \`UserRole\` (\`UserID\`, \`RoleID\`)
      SELECT u.\`UserID\`, r.\`RoleID\`
      FROM \`Users\` u
      INNER JOIN \`Role\` r ON r.\`RoleName\` = u.\`Auth\`
    `);

    // 4. Drop legacy Users.Auth column & enforce 1:0..1 between Teacher and Users
    await queryRunner.query(`
      ALTER TABLE \`Users\`
      DROP COLUMN \`Auth\`,
      ADD UNIQUE KEY \`UQ_Users_TCH_ID\` (\`TCH_ID\`)
    `);

    // 5. Create StudentParrent junction table (Student <-> Parrent)
    await queryRunner.query(`
      CREATE TABLE \`StudentParrent\` (
        \`StudentParrentID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຄວາມສຳພັນນັກຮຽນ-ຜູ້ປົກຄອງ',
        \`ST_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດນັກຮຽນ',
        \`ParrentID\` int NOT NULL COMMENT 'ລະຫັດຜູ້ປົກຄອງ',
        \`Relationship\` varchar(20) NULL COMMENT 'ສາຍສຳພັນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`StudentParrentID\`),
        UNIQUE KEY \`UQ_StudentParrent_Student_Parrent\` (\`ST_ID\`, \`ParrentID\`),
        CONSTRAINT \`FK_StudentParrent_Student\` FOREIGN KEY (\`ST_ID\`) REFERENCES \`Student\` (\`ST_ID\`),
        CONSTRAINT \`FK_StudentParrent_Parrent\` FOREIGN KEY (\`ParrentID\`) REFERENCES \`Parrent\` (\`ParrentID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງເຊື່ອມໂຍງນັກຮຽນ ແລະ ຜູ້ປົກຄອງ'
    `);

    // Migrate any existing Student.ParrentID links into StudentParrent before dropping column
    await queryRunner.query(`
      INSERT IGNORE INTO \`StudentParrent\` (\`ST_ID\`, \`ParrentID\`)
      SELECT \`ST_ID\`, \`ParrentID\` FROM \`Student\` WHERE \`ParrentID\` IS NOT NULL
    `);

    await queryRunner.query(`
      ALTER TABLE \`Student\`
      DROP FOREIGN KEY \`FK_Student_Parrent\`,
      DROP COLUMN \`ParrentID\`
    `);

    // 6. Add UserID FK to Track (Users --records--> Track)
    await queryRunner.query(`
      ALTER TABLE \`Track\`
      ADD COLUMN \`UserID\` varchar(10) NOT NULL COMMENT 'ລະຫັດຜູ້ບັນທຶກ' AFTER \`ClassID\`,
      ADD CONSTRAINT \`FK_Track_Users\` FOREIGN KEY (\`UserID\`) REFERENCES \`Users\` (\`UserID\`)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    // 6. Revert Track.UserID
    await queryRunner.query(`
      ALTER TABLE \`Track\`
      DROP FOREIGN KEY \`FK_Track_Users\`,
      DROP COLUMN \`UserID\`
    `);

    // 5. Revert Student.ParrentID and drop StudentParrent
    await queryRunner.query(`
      ALTER TABLE \`Student\`
      ADD COLUMN \`ParrentID\` int NOT NULL COMMENT 'ລະຫັດຜູ້ປົກຄອງ' AFTER \`ST_ID\`,
      ADD CONSTRAINT \`FK_Student_Parrent\` FOREIGN KEY (\`ParrentID\`) REFERENCES \`Parrent\` (\`ParrentID\`)
    `);

    await queryRunner.query(`DROP TABLE IF EXISTS \`StudentParrent\``);

    // 4. Restore Users.Auth and drop UNIQUE on TCH_ID
    await queryRunner.query(`
      ALTER TABLE \`Users\`
      DROP INDEX \`UQ_Users_TCH_ID\`,
      ADD COLUMN \`Auth\` varchar(20) NOT NULL DEFAULT 'User' COMMENT 'ສິດເຂົ້າໃຊ້ງານ' AFTER \`Password\`
    `);

    await queryRunner.query(`
      UPDATE \`Users\` u
      LEFT JOIN (
        SELECT ur.\`UserID\`, MIN(r.\`RoleName\`) AS \`RoleName\`
        FROM \`UserRole\` ur
        INNER JOIN \`Role\` r ON r.\`RoleID\` = ur.\`RoleID\`
        WHERE ur.\`isDelete\` = b'0'
        GROUP BY ur.\`UserID\`
      ) roles ON roles.\`UserID\` = u.\`UserID\`
      SET u.\`Auth\` = COALESCE(roles.\`RoleName\`, 'User')
    `);

    // 1-2. Drop UserRole and Role
    await queryRunner.query(`DROP TABLE IF EXISTS \`UserRole\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Role\``);
  }
}
