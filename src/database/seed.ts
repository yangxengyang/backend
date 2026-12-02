import 'dotenv/config';
import * as argon2 from 'argon2';
import { District } from '../modules/address/entities/district.entity.js';
import { Province } from '../modules/address/entities/province.entity.js';
import { Village } from '../modules/address/entities/village.entity.js';
import { Role } from '../modules/role/entities/role.entity.js';
import { UserRole } from '../modules/role/entities/user-role.entity.js';
import { Teacher } from '../modules/teacher/entities/teacher.entity.js';
import { Users } from '../modules/users/entities/user.entity.js';
import AppDataSource from './data-source.js';

async function seed() {
  await AppDataSource.initialize();

  try {
    const provinceRepo = AppDataSource.getRepository(Province);
    const districtRepo = AppDataSource.getRepository(District);
    const villageRepo = AppDataSource.getRepository(Village);
    const teacherRepo = AppDataSource.getRepository(Teacher);
    const roleRepo = AppDataSource.getRepository(Role);
    const userRepo = AppDataSource.getRepository(Users);
    const userRoleRepo = AppDataSource.getRepository(UserRole);

    const defaultRoles = [
      { roleName: 'Admin', description: 'ຜູ້ດູແລລະບົບ' },
      { roleName: 'Teacher', description: 'ອາຈານສອນ' },
      { roleName: 'Staff', description: 'ພະນັກງານວິຊາການ / ການເງິນ' },
    ];

    for (const r of defaultRoles) {
      const existing = await roleRepo.findOne({
        where: { roleName: r.roleName },
      });
      if (!existing) {
        await roleRepo.save(
          roleRepo.create({
            roleName: r.roleName,
            description: r.description,
            isDelete: false,
          }),
        );
      }
    }

    const adminRole = await roleRepo.findOneByOrFail({ roleName: 'Admin' });

    let province = await provinceRepo.findOne({
      where: { provinceName: 'ນະຄອນຫຼວງວຽງຈັນ' },
    });
    if (!province) {
      province = await provinceRepo.save(
        provinceRepo.create({
          provinceName: 'ນະຄອນຫຼວງວຽງຈັນ',
          isDelete: false,
        }),
      );
    }

    let district = await districtRepo.findOne({
      where: { districtName: 'ຈັນທະບູລີ', provinceId: province.provinceId },
    });
    if (!district) {
      district = await districtRepo.save(
        districtRepo.create({
          districtName: 'ຈັນທະບູລີ',
          provinceId: province.provinceId,
          isDelete: false,
        }),
      );
    }

    let village = await villageRepo.findOne({
      where: { villageName: 'ສີຫອມ', districtId: district.districtId },
    });
    if (!village) {
      village = await villageRepo.save(
        villageRepo.create({
          villageName: 'ສີຫອມ',
          districtId: district.districtId,
          isDelete: false,
        }),
      );
    }

    let teacher = await teacherRepo.findOne({ where: { tchId: 'TCH001' } });
    if (!teacher) {
      teacher = await teacherRepo.save(
        teacherRepo.create({
          tchId: 'TCH001',
          tchGender: 'ຊາຍ',
          tchName: 'ສົມຊາຍ',
          tchSurname: 'ແກ້ວມະນີ',
          tchPicture: Buffer.alloc(0),
          tchDob: '1990-01-01',
          tchTel: '02055550001',
          tchEmail: 'admin@somsamai.school',
          tchEthnic: 'ລາວ',
          tchReligion: 'ພຸດ',
          degree: 'ປະລິນຍາຕີ',
          major: 'ວິທະຍາສາດຄອມພິວເຕີ',
          villageId: village.villageId,
          isDelete: false,
        }),
      );
    }

    let adminUser = await userRepo.findOne({ where: { userName: 'admin' } });
    if (!adminUser) {
      const hashedPassword = await argon2.hash('admin123');
      adminUser = await userRepo.save(
        userRepo.create({
          userId: 'USR001',
          tchId: teacher.tchId,
          userName: 'admin',
          password: hashedPassword,
          refreshToken: null,
          isDelete: false,
        }),
      );
      console.log('Seeded default admin user: admin / admin123');
    } else {
      console.log('Admin user already exists: admin');
    }

    const existingUserRole = await userRoleRepo.findOne({
      where: { userId: adminUser.userId, roleId: adminRole.roleId },
    });
    if (!existingUserRole) {
      await userRoleRepo.save(
        userRoleRepo.create({
          userId: adminUser.userId,
          roleId: adminRole.roleId,
          isDelete: false,
        }),
      );
    }
  } finally {
    await AppDataSource.destroy();
  }
}

await seed();
