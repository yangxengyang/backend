import { District } from '../modules/address/entities/district.entity.js';
import { Province } from '../modules/address/entities/province.entity.js';
import { Village } from '../modules/address/entities/village.entity.js';
import { Classroom } from '../modules/classroom/entities/classroom.entity.js';
import { Parrent } from '../modules/parent/entities/parrent.entity.js';
import { StudentParrent } from '../modules/parent/entities/student-parrent.entity.js';
import { Payment } from '../modules/payment/entities/payment.entity.js';
import { Register } from '../modules/register/entities/register.entity.js';
import { Role } from '../modules/role/entities/role.entity.js';
import { UserRole } from '../modules/role/entities/user-role.entity.js';
import { SchoolFee } from '../modules/school-fee/entities/school-fee.entity.js';
import { Score } from '../modules/score/entities/score.entity.js';
import { StudentRoom } from '../modules/student-room/entities/student-room.entity.js';
import { Student } from '../modules/student/entities/student.entity.js';
import { Subjects } from '../modules/subjects/entities/subject.entity.js';
import { Teach } from '../modules/teach/entities/teach.entity.js';
import { TeacherRoom } from '../modules/teacher-room/entities/teacher-room.entity.js';
import { Teacher } from '../modules/teacher/entities/teacher.entity.js';
import { Track } from '../modules/track/entities/track.entity.js';
import { Users } from '../modules/users/entities/user.entity.js';

export const ENTITIES = [
  Province,
  District,
  Village,
  Parrent,
  StudentParrent,
  Student,
  Teacher,
  Role,
  UserRole,
  Users,
  Classroom,
  Subjects,
  SchoolFee,
  Teach,
  TeacherRoom,
  Register,
  Payment,
  StudentRoom,
  Score,
  Track,
];
