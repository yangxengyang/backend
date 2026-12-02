import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { bitBooleanTransformer } from '../../../common/transformers/bit-boolean.transformer.js';
import { Classroom } from '../../classroom/entities/classroom.entity.js';
import { Teacher } from '../../teacher/entities/teacher.entity.js';

@Entity({ name: 'TeacherRoom', comment: 'ຕາຕະລາງຂໍ້ມູນຄູປະຈຳຫ້ອງ' })
export class TeacherRoom {
  @PrimaryGeneratedColumn({ name: 'TCR_ID', type: 'int', comment: 'ລະຫັດຄູປະຈຳຫ້ອງ' })
  tcrId: number;

  @Column({ name: 'ClassID', type: 'int', comment: 'ລະຫັດຫ້ອງຮຽນ' })
  classId: number;

  @Column({ name: 'TCH_ID', type: 'varchar', length: 10, comment: 'ລະຫັດອາຈານ' })
  tchId: string;

  @Column({ name: 'Year', type: 'varchar', length: 20, comment: 'ສົກຮຽນ' })
  year: string;

  @Column({
    name: 'isDelete',
    type: 'bit',
    default: () => "b'0'",
    transformer: bitBooleanTransformer,
    comment: 'ສະຖານະການລົບ',
  })
  isDelete: boolean;

  @ManyToOne(() => Classroom, (classroom) => classroom.teacherRooms)
  @JoinColumn({ name: 'ClassID', referencedColumnName: 'classId' })
  classroom: Relation<Classroom>;

  @ManyToOne(() => Teacher, (teacher) => teacher.teacherRooms)
  @JoinColumn({ name: 'TCH_ID', referencedColumnName: 'tchId' })
  teacher: Relation<Teacher>;
}
