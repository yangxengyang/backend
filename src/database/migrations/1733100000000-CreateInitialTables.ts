import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateInitialTables1733100000000 implements MigrationInterface {
  name = 'CreateInitialTables1733100000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE \`Province\` (
        \`ProvinceID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດແຂວງ',
        \`ProvinceName\` varchar(100) NOT NULL COMMENT 'ຊື່ແຂວງ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`ProvinceID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນແຂວງ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`District\` (
        \`DistrictID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດເມືອງ',
        \`DistrictName\` varchar(100) NOT NULL COMMENT 'ຊື່ເມືອງ',
        \`ProvinceID\` int NOT NULL COMMENT 'ລະຫັດແຂວງ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`DistrictID\`),
        CONSTRAINT \`FK_District_Province\` FOREIGN KEY (\`ProvinceID\`) REFERENCES \`Province\` (\`ProvinceID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນເມືອງ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Village\` (
        \`VillageID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດບ້ານ',
        \`VillageName\` varchar(100) NOT NULL COMMENT 'ຊື່ບ້ານ',
        \`DistrictID\` int NOT NULL COMMENT 'ລະຫັດເມືອງ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`VillageID\`),
        CONSTRAINT \`FK_Village_District\` FOREIGN KEY (\`DistrictID\`) REFERENCES \`District\` (\`DistrictID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນບ້ານ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Parrent\` (
        \`ParrentID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຜູ້ປົກຄອງ',
        \`Name\` varchar(50) NOT NULL COMMENT 'ຊື່ຜູ້ປົກຄອງ',
        \`Gender\` varchar(50) NOT NULL COMMENT 'ເພດ',
        \`Surname\` varchar(50) NOT NULL COMMENT 'ນາມສະກຸນ',
        \`Relationship\` varchar(20) NOT NULL COMMENT 'ສາຍສຳພັນ',
        \`Tel\` varchar(20) NOT NULL COMMENT 'ເບີຕິດຕໍ່',
        \`Email\` varchar(50) NULL COMMENT 'ອີເມວ',
        \`VillageID\` int NOT NULL COMMENT 'ລະຫັດບ້ານ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`ParrentID\`),
        CONSTRAINT \`FK_Parrent_Village\` FOREIGN KEY (\`VillageID\`) REFERENCES \`Village\` (\`VillageID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຜູ້ປົກຄອງ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Student\` (
        \`ST_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດນັກຮຽນ',
        \`ParrentID\` int NOT NULL COMMENT 'ລະຫັດຜູ້ປົກຄອງ',
        \`ST_Gender\` varchar(5) NOT NULL COMMENT 'ເພດ',
        \`ST_Name\` varchar(50) NOT NULL COMMENT 'ຊື່ນັກຮຽນ',
        \`ST_Surname\` varchar(50) NOT NULL COMMENT 'ນາມສະກຸນ',
        \`ST_Picture\` longblob NOT NULL COMMENT 'ຮູບ',
        \`ST_DOB\` date NOT NULL COMMENT 'ວັນເດືອນປີເກີດ',
        \`ST_Tel\` varchar(20) NOT NULL COMMENT 'ເບີໂທລະສັບ',
        \`ST_Email\` varchar(50) NULL COMMENT 'ອີເມວ',
        \`ST_Ethnic\` varchar(50) NOT NULL COMMENT 'ຊົນເຜົ່າ',
        \`ST_Religion\` varchar(50) NOT NULL COMMENT 'ສາສະໜາ',
        \`BirthVillageID\` int NOT NULL COMMENT 'ລະຫັດບ້ານເກີດ',
        \`CurrentVillageID\` int NOT NULL COMMENT 'ລະຫັດບ້ານຢູ່ປະຈຸບັນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`ST_ID\`),
        CONSTRAINT \`FK_Student_Parrent\` FOREIGN KEY (\`ParrentID\`) REFERENCES \`Parrent\` (\`ParrentID\`),
        CONSTRAINT \`FK_Student_BirthVillage\` FOREIGN KEY (\`BirthVillageID\`) REFERENCES \`Village\` (\`VillageID\`),
        CONSTRAINT \`FK_Student_CurrentVillage\` FOREIGN KEY (\`CurrentVillageID\`) REFERENCES \`Village\` (\`VillageID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນນັກຮຽນ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Teacher\` (
        \`TCH_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດອາຈານ',
        \`TCH_Gender\` varchar(5) NOT NULL COMMENT 'ເພດ',
        \`TCH_Name\` varchar(50) NOT NULL COMMENT 'ຊື່ອາຈານ',
        \`TCH_Surname\` varchar(50) NOT NULL COMMENT 'ນາມສະກຸນ',
        \`TCH_Picture\` longblob NOT NULL COMMENT 'ຮູບ',
        \`TCH_DOB\` date NOT NULL COMMENT 'ວັນເດືອນປີເກີດ',
        \`TCH_Tel\` varchar(20) NOT NULL COMMENT 'ເບີໂທລະສັບ',
        \`TCH_Email\` varchar(50) NOT NULL COMMENT 'ອີເມວ',
        \`TCH_Ethnic\` varchar(50) NOT NULL COMMENT 'ຊົນເຜົ່າ',
        \`TCH_Religion\` varchar(50) NOT NULL COMMENT 'ສາສະໜາ',
        \`Degree\` varchar(20) NOT NULL COMMENT 'ວຸດການສຶກສາ',
        \`Major\` varchar(50) NOT NULL COMMENT 'ສາຂາວິຊາ',
        \`VillageID\` int NOT NULL COMMENT 'ລະຫັດບ້ານ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`TCH_ID\`),
        CONSTRAINT \`FK_Teacher_Village\` FOREIGN KEY (\`VillageID\`) REFERENCES \`Village\` (\`VillageID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນອາຈານ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Users\` (
        \`UserID\` varchar(10) NOT NULL COMMENT 'ລະຫັດຜູ້ໃຊ້',
        \`TCH_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດອາຈານ',
        \`UserName\` varchar(50) NOT NULL COMMENT 'ຊື່ຜູ້ໃຊ້',
        \`Password\` varchar(50) NOT NULL COMMENT 'ລະຫັດຜ່ານ',
        \`Auth\` varchar(20) NOT NULL COMMENT 'ສິດເຂົ້າໃຊ້ງານ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`UserID\`),
        UNIQUE KEY \`UQ_Users_UserName\` (\`UserName\`),
        CONSTRAINT \`FK_Users_Teacher\` FOREIGN KEY (\`TCH_ID\`) REFERENCES \`Teacher\` (\`TCH_ID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຜູ້ໃຊ້ລະບົບ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Classroom\` (
        \`ClassID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຫ້ອງຮຽນ',
        \`ClassName\` varchar(20) NOT NULL COMMENT 'ຊື່ຫ້ອງຮຽນ',
        \`Contain\` int NOT NULL COMMENT 'ບັນຈຸ',
        \`Level\` varchar(10) NOT NULL COMMENT 'ຊັ້ນຮຽນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`ClassID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຫ້ອງຮຽນ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Subjects\` (
        \`SubjectID\` varchar(10) NOT NULL COMMENT 'ລະຫັດວິຊາ',
        \`SubjectName\` varchar(50) NOT NULL COMMENT 'ຊື່ວິຊາ',
        \`Level\` varchar(10) NOT NULL COMMENT 'ຊັ້ນຮຽນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`SubjectID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນວິຊາ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`SchoolFee\` (
        \`FeeID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຄ່າຮຽນ',
        \`Level\` varchar(10) NOT NULL COMMENT 'ຊັ້ນຮຽນ',
        \`Cost\` int NOT NULL COMMENT 'ຄ່າຮຽນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`FeeID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຄ່າຮຽນ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Teach\` (
        \`TeachID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດການສອນ',
        \`SubjectID\` varchar(10) NOT NULL COMMENT 'ລະຫັດວິຊາ',
        \`TCH_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດອາຈານ',
        \`ClassID\` int NOT NULL COMMENT 'ລະຫັດຫ້ອງຮຽນ',
        \`Year\` varchar(20) NOT NULL COMMENT 'ປີ / ສົກຮຽນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`TeachID\`),
        CONSTRAINT \`FK_Teach_Subjects\` FOREIGN KEY (\`SubjectID\`) REFERENCES \`Subjects\` (\`SubjectID\`),
        CONSTRAINT \`FK_Teach_Teacher\` FOREIGN KEY (\`TCH_ID\`) REFERENCES \`Teacher\` (\`TCH_ID\`),
        CONSTRAINT \`FK_Teach_Classroom\` FOREIGN KEY (\`ClassID\`) REFERENCES \`Classroom\` (\`ClassID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຄູປະຈຳວິຊາ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`TeacherRoom\` (
        \`TCR_ID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຄູປະຈຳຫ້ອງ',
        \`ClassID\` int NOT NULL COMMENT 'ລະຫັດຫ້ອງຮຽນ',
        \`TCH_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດອາຈານ',
        \`Year\` varchar(20) NOT NULL COMMENT 'ສົກຮຽນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`TCR_ID\`),
        CONSTRAINT \`FK_TeacherRoom_Classroom\` FOREIGN KEY (\`ClassID\`) REFERENCES \`Classroom\` (\`ClassID\`),
        CONSTRAINT \`FK_TeacherRoom_Teacher\` FOREIGN KEY (\`TCH_ID\`) REFERENCES \`Teacher\` (\`TCH_ID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຄູປະຈຳຫ້ອງ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Register\` (
        \`Register_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດລົງທະບຽນ',
        \`ST_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດນັກຮຽນ',
        \`UserID\` varchar(10) NOT NULL COMMENT 'ລະຫັດຜູ້ໃຊ້',
        \`FeeID\` int NOT NULL COMMENT 'ລະຫັດຄ່າຮຽນ',
        \`Year\` varchar(20) NOT NULL COMMENT 'ປີຮຽນ',
        \`Level\` varchar(10) NOT NULL COMMENT 'ຊັ້ນຮຽນ',
        \`RegisterDate\` date NOT NULL COMMENT 'ວັນທີລົງທະບຽນ',
        \`TotalCost\` int NOT NULL COMMENT 'ຄ່າຮຽນທັງໝົດ',
        \`isPaid\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະຈ່າຍ',
        \`Paid\` int NOT NULL DEFAULT 0 COMMENT 'ຈ່າຍແລ້ວ',
        \`Owe\` int NOT NULL DEFAULT 0 COMMENT 'ຄ້າງຈ່າຍ',
        \`isOwe\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະຄ້າງຈ່າຍ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`Register_ID\`),
        CONSTRAINT \`FK_Register_Student\` FOREIGN KEY (\`ST_ID\`) REFERENCES \`Student\` (\`ST_ID\`),
        CONSTRAINT \`FK_Register_Users\` FOREIGN KEY (\`UserID\`) REFERENCES \`Users\` (\`UserID\`),
        CONSTRAINT \`FK_Register_SchoolFee\` FOREIGN KEY (\`FeeID\`) REFERENCES \`SchoolFee\` (\`FeeID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນລົງທະບຽນ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Payment\` (
        \`PaymentID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຊຳລະຄ່າຮຽນ',
        \`RegisterID\` varchar(10) NOT NULL COMMENT 'ລະຫັດລົງທະບຽນ',
        \`UserID\` varchar(10) NOT NULL COMMENT 'ລະຫັດຜູ້ໃຊ້ລະບົບ',
        \`PaymentDate\` date NOT NULL COMMENT 'ວັນທີຊຳລະຄ່າຮຽນ',
        \`TotalCost\` int NOT NULL COMMENT 'ຄ່າຮຽນທັງໝົດ',
        \`OldOwe\` int NOT NULL COMMENT 'ຄ່າຮຽນທີ່ຈ່າຍແລ້ວ',
        \`Pay\` int NOT NULL COMMENT 'ຄ່າຮຽນທີ່ຄ້າງຈ່າຍ',
        \`Status\` varchar(50) NOT NULL COMMENT 'ສະຖານະ',
        PRIMARY KEY (\`PaymentID\`),
        CONSTRAINT \`FK_Payment_Register\` FOREIGN KEY (\`RegisterID\`) REFERENCES \`Register\` (\`Register_ID\`),
        CONSTRAINT \`FK_Payment_Users\` FOREIGN KEY (\`UserID\`) REFERENCES \`Users\` (\`UserID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຊຳລະຄ່າຮຽນ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`StudentRoom\` (
        \`STR_ID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຈັດຫ້ອງຮຽນ',
        \`ClassID\` int NOT NULL COMMENT 'ລະຫັດຫ້ອງຮຽນ',
        \`ST_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດນັກຮຽນ',
        \`Status\` varchar(30) NOT NULL COMMENT 'ສະຖານະການຮຽນ',
        \`RegisterID\` varchar(10) NOT NULL COMMENT 'ລະຫັດລົງທະບຽນ',
        \`Year\` varchar(20) NOT NULL COMMENT 'ສົກຮຽນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`STR_ID\`),
        CONSTRAINT \`FK_StudentRoom_Classroom\` FOREIGN KEY (\`ClassID\`) REFERENCES \`Classroom\` (\`ClassID\`),
        CONSTRAINT \`FK_StudentRoom_Student\` FOREIGN KEY (\`ST_ID\`) REFERENCES \`Student\` (\`ST_ID\`),
        CONSTRAINT \`FK_StudentRoom_Register\` FOREIGN KEY (\`RegisterID\`) REFERENCES \`Register\` (\`Register_ID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນນັກຮຽນປະຈຳຫ້ອງ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Score\` (
        \`ScoreID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຄະແນນ',
        \`ST_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດນັກຮຽນ',
        \`ClassID\` int NOT NULL COMMENT 'ລະຫັດຫ້ອງຮຽນ',
        \`SubjectID\` varchar(10) NOT NULL COMMENT 'ລະຫັດວິຊາ',
        \`Year\` varchar(20) NOT NULL COMMENT 'ປີຮຽນ',
        \`Month\` varchar(20) NOT NULL COMMENT 'ເດືອນ/ພາກຮຽນ',
        \`Score\` float NOT NULL COMMENT 'ຄະແນນ',
        \`isDelete\` bit(1) NOT NULL DEFAULT b'0' COMMENT 'ສະຖານະການລົບ',
        PRIMARY KEY (\`ScoreID\`),
        CONSTRAINT \`FK_Score_Student\` FOREIGN KEY (\`ST_ID\`) REFERENCES \`Student\` (\`ST_ID\`),
        CONSTRAINT \`FK_Score_Classroom\` FOREIGN KEY (\`ClassID\`) REFERENCES \`Classroom\` (\`ClassID\`),
        CONSTRAINT \`FK_Score_Subjects\` FOREIGN KEY (\`SubjectID\`) REFERENCES \`Subjects\` (\`SubjectID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຄະແນນ'
    `);

    await queryRunner.query(`
      CREATE TABLE \`Track\` (
        \`TrackID\` int NOT NULL AUTO_INCREMENT COMMENT 'ລະຫັດຕິດຕາມ',
        \`ST_ID\` varchar(10) NOT NULL COMMENT 'ລະຫັດນັກຮຽນ',
        \`ClassID\` int NOT NULL COMMENT 'ລະຫັດຫ້ອງຮຽນ',
        \`Year\` varchar(20) NOT NULL COMMENT 'ສົກຮຽນ',
        \`Month\` varchar(50) NOT NULL COMMENT 'ເດືອນ',
        \`AbsentAmount\` int NOT NULL DEFAULT 0 COMMENT 'ຈຳນວນວັນຂາດ',
        \`ReasomAmount\` int NOT NULL DEFAULT 0 COMMENT 'ຈຳນວນເຫດຜົນ',
        PRIMARY KEY (\`TrackID\`),
        CONSTRAINT \`FK_Track_Student\` FOREIGN KEY (\`ST_ID\`) REFERENCES \`Student\` (\`ST_ID\`),
        CONSTRAINT \`FK_Track_Classroom\` FOREIGN KEY (\`ClassID\`) REFERENCES \`Classroom\` (\`ClassID\`)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ຕາຕະລາງຂໍ້ມູນຕິດຕາມນັກຮຽນຂາດ'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS \`Track\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Score\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`StudentRoom\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Payment\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Register\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`TeacherRoom\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Teach\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`SchoolFee\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Subjects\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Classroom\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Users\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Teacher\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Student\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Parrent\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Village\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`District\``);
    await queryRunner.query(`DROP TABLE IF EXISTS \`Province\``);
  }
}
