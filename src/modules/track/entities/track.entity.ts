import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Classroom } from '../../classroom/entities/classroom.entity.js';
import { Student } from '../../student/entities/student.entity.js';
import { Users } from '../../users/entities/user.entity.js';

@Entity({ name: 'Track', comment: 'ຕາຕະລາງຂໍ້ມູນຕິດຕາມນັກຮຽນຂາດ' })
export class Track {
  @PrimaryGeneratedColumn({ name: 'TrackID', type: 'int', comment: 'ລະຫັດຕິດຕາມ' })
  trackId: number;

  @Column({ name: 'ST_ID', type: 'varchar', length: 10, comment: 'ລະຫັດນັກຮຽນ' })
  stId: string;

  @Column({ name: 'ClassID', type: 'int', comment: 'ລະຫັດຫ້ອງຮຽນ' })
  classId: number;

  @Column({ name: 'UserID', type: 'varchar', length: 10, comment: 'ລະຫັດຜູ້ບັນທຶກ' })
  userId: string;

  @Column({ name: 'Year', type: 'varchar', length: 20, comment: 'ສົກຮຽນ' })
  year: string;

  @Column({ name: 'Month', type: 'varchar', length: 50, comment: 'ເດືອນ' })
  month: string;

  @Column({ name: 'AbsentAmount', type: 'int', default: 0, comment: 'ຈຳນວນວັນຂາດ' })
  absentAmount: number;

  @Column({ name: 'ReasomAmount', type: 'int', default: 0, comment: 'ຈຳນວນເຫດຜົນ' })
  reasomAmount: number;

  @ManyToOne(() => Student, (student) => student.tracks)
  @JoinColumn({ name: 'ST_ID', referencedColumnName: 'stId' })
  student: Relation<Student>;

  @ManyToOne(() => Classroom, (classroom) => classroom.tracks)
  @JoinColumn({ name: 'ClassID', referencedColumnName: 'classId' })
  classroom: Relation<Classroom>;

  @ManyToOne(() => Users, (user) => user.tracks)
  @JoinColumn({ name: 'UserID', referencedColumnName: 'userId' })
  user: Relation<Users>;
}
