import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  OneToOne,
  PrimaryColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Village } from '../../address/entities/village.entity.js';
import { Teach } from '../../teach/entities/teach.entity.js';
import { TeacherRoom } from '../../teacher-room/entities/teacher-room.entity.js';
import { Users } from '../../users/entities/user.entity.js';

@Entity({ name: 'Teacher', comment: 'ຕາຕະລາງຂໍ້ມູນອາຈານ' })
export class Teacher {
  @PrimaryColumn({ name: 'TCH_ID', type: 'varchar', length: 10, comment: 'ລະຫັດອາຈານ' })
  tchId: string;

  @Column({ name: 'TCH_Gender', type: 'varchar', length: 5, comment: 'ເພດ' })
  tchGender: string;

  @Column({ name: 'TCH_Name', type: 'varchar', length: 50, comment: 'ຊື່ອາຈານ' })
  tchName: string;

  @Column({ name: 'TCH_Surname', type: 'varchar', length: 50, comment: 'ນາມສະກຸນ' })
  tchSurname: string;

  @Column({ name: 'TCH_Picture', type: 'longblob', comment: 'ຮູບ' })
  tchPicture: Buffer;

  @Column({ name: 'TCH_DOB', type: 'date', comment: 'ວັນເດືອນປີເກີດ' })
  tchDob: string;

  @Column({ name: 'TCH_Tel', type: 'varchar', length: 20, comment: 'ເບີໂທລະສັບ' })
  tchTel: string;

  @Column({ name: 'TCH_Email', type: 'varchar', length: 50, comment: 'ອີເມວ' })
  tchEmail: string;

  @Column({ name: 'TCH_Ethnic', type: 'varchar', length: 50, comment: 'ຊົນເຜົ່າ' })
  tchEthnic: string;

  @Column({ name: 'TCH_Religion', type: 'varchar', length: 50, comment: 'ສາສະໜາ' })
  tchReligion: string;

  @Column({ name: 'Degree', type: 'varchar', length: 20, comment: 'ວຸດການສຶກສາ' })
  degree: string;

  @Column({ name: 'Major', type: 'varchar', length: 50, comment: 'ສາຂາວິຊາ' })
  major: string;

  @Column({ name: 'VillageID', type: 'int', comment: 'ລະຫັດບ້ານ' })
  villageId: number;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Village, (village) => village.teachers)
  @JoinColumn({ name: 'VillageID', referencedColumnName: 'villageId' })
  village: Relation<Village>;

  @OneToOne(() => Users, (user) => user.teacher)
  user: Relation<Users | null>;

  @OneToMany(() => Teach, (teach) => teach.teacher)
  teaches: Relation<Teach[]>;

  @OneToMany(() => TeacherRoom, (teacherRoom) => teacherRoom.teacher)
  teacherRooms: Relation<TeacherRoom[]>;
}
