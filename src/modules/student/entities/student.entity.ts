import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Village } from '../../address/entities/village.entity.js';
import { StudentParrent } from '../../parent/entities/student-parrent.entity.js';
import { Register } from '../../register/entities/register.entity.js';
import { Score } from '../../score/entities/score.entity.js';
import { StudentRoom } from '../../student-room/entities/student-room.entity.js';
import { Track } from '../../track/entities/track.entity.js';

@Entity({ name: 'Student', comment: 'ຕາຕະລາງຂໍ້ມູນນັກຮຽນ' })
export class Student {
  @PrimaryColumn({ name: 'ST_ID', type: 'varchar', length: 10, comment: 'ລະຫັດນັກຮຽນ' })
  stId: string;

  @Column({ name: 'ST_Gender', type: 'varchar', length: 5, comment: 'ເພດ' })
  stGender: string;

  @Column({ name: 'ST_Name', type: 'varchar', length: 50, comment: 'ຊື່ນັກຮຽນ' })
  stName: string;

  @Column({ name: 'ST_Surname', type: 'varchar', length: 50, comment: 'ນາມສະກຸນ' })
  stSurname: string;

  @Column({ name: 'ST_Picture', type: 'longblob', comment: 'ຮູບ' })
  stPicture: Buffer;

  @Column({ name: 'ST_DOB', type: 'date', comment: 'ວັນເດືອນປີເກີດ' })
  stDob: string;

  @Column({ name: 'ST_Tel', type: 'varchar', length: 20, comment: 'ເບີໂທລະສັບ' })
  stTel: string;

  @Column({ name: 'ST_Email', type: 'varchar', length: 50, nullable: true, comment: 'ອີເມວ' })
  stEmail: string | null;

  @Column({ name: 'ST_Ethnic', type: 'varchar', length: 50, comment: 'ຊົນເຜົ່າ' })
  stEthnic: string;

  @Column({ name: 'ST_Religion', type: 'varchar', length: 50, comment: 'ສາສະໜາ' })
  stReligion: string;

  @Column({ name: 'BirthVillageID', type: 'int', comment: 'ລະຫັດບ້ານເກີດ' })
  birthVillageId: number;

  @Column({ name: 'CurrentVillageID', type: 'int', comment: 'ລະຫັດບ້ານຢູ່ປະຈຸບັນ' })
  currentVillageId: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Village, (village) => village.birthStudents)
  @JoinColumn({ name: 'BirthVillageID', referencedColumnName: 'villageId' })
  birthVillage: Relation<Village>;

  @ManyToOne(() => Village, (village) => village.currentStudents)
  @JoinColumn({ name: 'CurrentVillageID', referencedColumnName: 'villageId' })
  currentVillage: Relation<Village>;

  @OneToMany(() => StudentParrent, (studentParrent) => studentParrent.student)
  studentParrents: Relation<StudentParrent[]>;

  @OneToMany(() => Register, (register) => register.student)
  registers: Relation<Register[]>;

  @OneToMany(() => StudentRoom, (studentRoom) => studentRoom.student)
  studentRooms: Relation<StudentRoom[]>;

  @OneToMany(() => Score, (score) => score.student)
  scores: Relation<Score[]>;

  @OneToMany(() => Track, (track) => track.student)
  tracks: Relation<Track[]>;
}
